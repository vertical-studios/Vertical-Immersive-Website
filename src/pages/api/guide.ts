// Receives the parent guide form (GuideForm block). One request does two jobs:
//   1. Smartlead: pauses this email address in the CIY campaigns, so the cold sequence stops.
//   2. HighLevel: posts the lead to an inbound webhook, which starts the follow-up workflow.
// Secrets live in Vercel env vars, never in this repo:
//   HL_GUIDE_WEBHOOK_URL    HighLevel workflow trigger "Inbound Webhook" URL (required)
//   SMARTLEAD_API_KEY       Smartlead > Settings > API key
//   SMARTLEAD_CAMPAIGN_IDS  comma-separated campaign IDs this form may pause people in
import type { APIRoute } from "astro";

export const prerender = false;

const ROLES = ["Parent or guardian", "Student", "Youth leader or pastor", "Other"];
const SCHOOL_TYPES = ["Public", "Private or Christian", "Homeschool", "Charter or online", "Other"];
const PRIORITIES = ["faith", "career", "cost", "program"];
const env = (k: string) => (process.env[k] || "").trim();
const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
const text = (v: unknown, max = 120) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");

async function call(url: string, init: RequestInit = {}) {
  const res = await fetch(url, { ...init, signal: AbortSignal.timeout(5000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res;
}

// "stopped", "not_found" or "failed". HighLevel receives this value, so a
// failure can alert the team instead of leaving someone in two sequences.
async function stopSmartlead(email: string) {
  const key = env("SMARTLEAD_API_KEY");
  const ids = env("SMARTLEAD_CAMPAIGN_IDS").split(",").map((s) => s.trim()).filter((s) => /^\d+$/.test(s));
  if (!key || !ids.length) return "failed";
  const api = "https://server.smartlead.ai/api/v1";
  const auth = `api_key=${encodeURIComponent(key)}`;
  try {
    const lead: any = await (await call(`${api}/leads/?${auth}&email=${encodeURIComponent(email)}`)).json();
    if (!lead?.id) return "not_found";
    const inCampaigns = (lead.lead_campaign_data || []).map((c: any) => String(c.campaign_id));
    const targets = ids.filter((id) => inCampaigns.includes(id));
    if (!targets.length) return "not_found";
    await Promise.all(targets.map((id) => call(`${api}/campaigns/${id}/leads/${lead.id}/pause?${auth}`, { method: "POST" })));
    return "stopped";
  } catch (e) {
    // The message only ever holds a status code: never log the URL (it carries the key) or the email.
    console.error("guide: Smartlead stop failed", e instanceof Error ? e.name : "error");
    return "failed";
  }
}

export const POST: APIRoute = async ({ request, url }) => {
  const origin = request.headers.get("origin");
  if (!origin || new URL(origin).host !== (request.headers.get("host") || url.host)) return json(403, { error: "origin" });
  if (!(request.headers.get("content-type") || "").includes("application/json")) return json(415, { error: "type" });

  let b: any;
  try {
    const raw = await request.text();
    if (raw.length > 5000) return json(413, { error: "size" });
    b = JSON.parse(raw);
  } catch {
    return json(400, { error: "json" });
  }
  if (!b || typeof b !== "object") return json(400, { error: "json" });
  // Hidden field that people never see. Bots that fill it get a quiet yes.
  if (text(b.website)) return json(200, { ok: true });

  const name = text(b.name, 80);
  const email = text(b.email, 160).toLowerCase();
  const phone = text(b.phone, 30);
  const lead = {
    role: text(b.role, 40),
    school_type: text(b.school_type, 40),
    school_name: text(b.school_name),
    grad_year: text(b.grad_year, 4),
    priority: text(b.priority, 20),
  };
  const bad: string[] = [];
  if (!name) bad.push("name");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) bad.push("email");
  if (phone && phone.replace(/\D/g, "").length < 10) bad.push("phone");
  if (!ROLES.includes(lead.role)) bad.push("role");
  if (!SCHOOL_TYPES.includes(lead.school_type)) bad.push("school_type");
  if (!lead.school_name) bad.push("school_name");
  if (!/^20\d\d$/.test(lead.grad_year)) bad.push("grad_year");
  if (!PRIORITIES.includes(lead.priority)) bad.push("priority");
  if (bad.length) return json(422, { error: "fields", fields: bad });

  const hook = env("HL_GUIDE_WEBHOOK_URL");
  if (!hook) {
    console.error("guide: HL_GUIDE_WEBHOOK_URL is not set");
    return json(503, { error: "unavailable" });
  }

  const smartlead = await stopSmartlead(email);
  const [first_name, ...rest] = name.split(" ");
  const canText = b.sms_consent === true && !!phone;
  try {
    await call(hook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        full_name: name,
        first_name,
        last_name: rest.join(" "),
        email,
        // The follow-up drip texts any contact that has a phone number, so the
        // number only fills the contact's phone field when they agreed to texts.
        // phone_given goes in the contact's note either way.
        phone: canText ? phone : "",
        phone_given: phone,
        sms_consent: canText ? "yes" : "no",
        // Matches the options in HighLevel's "I'm a.." field, which the drip branches on.
        contact_type: lead.role === "Parent or guardian" ? "Parent" : lead.role === "Student" ? "Student" : "",
        ...lead,
        form: "Parent Guide",
        source: "CIY 2026",
        smartlead_status: smartlead,
        utm_source: text(b.utm_source, 60),
        utm_medium: text(b.utm_medium, 60),
        utm_campaign: text(b.utm_campaign, 60),
        utm_content: text(b.utm_content, 60),
      }),
    });
  } catch (e) {
    console.error("guide: HighLevel hand-off failed", e instanceof Error ? e.name : "error");
    return json(502, { error: "unavailable" });
  }
  return json(200, { ok: true });
};
