import { defineConfig, type Template } from "tinacms";
import { settingsFields, TITLE_CASE } from "./family-settings";

// How an image sits in its frame. Fill crops it to the frame's shape (the default), Whole shows all of it
// (graphics, logos, flyers, group photos) and Headshot keeps the face in view.
const FIT_OPTIONS = [
  { value: "fill", label: "Fill the frame (crops the edges)" },
  { value: "whole", label: "Show the whole image (graphics, logos, flyers, group photos)" },
  { value: "face", label: "Headshot (keeps the face in frame)" },
];

// ---------------------------------------------------------------------------
// BLOCK LIBRARY
// Apprentices build pages by stacking these approved sections. They edit the
// words, images and links inside each block, but cannot break the layout.
// To add a new block: add a template here, add a matching component in
// src/components/blocks/, and register it in src/components/BlockRenderer.astro
//
// All blocks share one GraphQL union, so a field name must have the same type
// in every block (Tina's build fails otherwise). Where a block needs a
// different type under the same JSON key, give it a unique `name` and keep
// the key with `nameOverride` (e.g. rich-text "richBody" saved as "body").
// ---------------------------------------------------------------------------

const button = {
  type: "object" as const,
  name: "buttons",
  label: "Buttons",
  list: true,
  ui: { itemProps: (i: any) => ({ label: i?.label || "Button" }) },
  fields: [
    { type: "string" as const, name: "label", label: "Label", required: true, description: TITLE_CASE },
    { type: "string" as const, name: "href", label: "Link (e.g. /tour)", required: true },
    {
      type: "string" as const,
      name: "style",
      label: "Style",
      options: ["primary", "secondary"],
    },
  ],
};

const hero: Template = {
  name: "hero",
  label: "Hero (big top banner)",
  ui: { defaultItem: { headline: "New headline", buttons: [] } },
  fields: [
    { type: "string", name: "eyebrow", label: "Small line above headline", description: TITLE_CASE },
    { type: "string", name: "headline", label: "Headline", required: true },
    { type: "string", name: "body", label: "Intro text", ui: { component: "textarea" } },
    { type: "image", name: "image", label: "Photo" },
    {
      type: "string",
      name: "layout",
      label: "Layout",
      description: "Without a photo, the hero always uses Mountain.",
      options: [
        { value: "split", label: "Split (text beside the photo)" },
        { value: "photo", label: "Photo on top (wide photo, text below)" },
        { value: "mountain", label: "Mountain (black, no photo)" },
        { value: "cutout", label: "Cutouts (home page artwork on white)" },
      ],
    },
    {
      type: "string",
      name: "focus",
      label: "Keep in view",
      description: "Which part of the photo to keep when it is cropped. Check that no faces are cut off.",
      options: ["top", "center", "bottom"],
    },
    button,
  ],
};

const comparison: Template = {
  name: "comparison",
  label: "Comparison (two columns)",
  fields: [
    { type: "string", name: "heading", label: "Heading" },
    { type: "string", name: "leftTitle", label: "Left column title" },
    { type: "string", name: "leftNote", label: "Left column note (e.g. 4+ years)" },
    { type: "string", name: "leftItems", label: "Left items", list: true },
    { type: "string", name: "rightTitle", label: "Right column title (highlighted)" },
    { type: "string", name: "rightNote", label: "Right column note" },
    { type: "string", name: "rightItems", label: "Right items", list: true },
  ],
};

const imageText: Template = {
  name: "imageText",
  label: "Image + Text",
  fields: [
    { type: "string", name: "heading", label: "Heading" },
    { type: "rich-text", name: "richBody", nameOverride: "body", label: "Body" },
    { type: "string", name: "bullets", label: "Bullet points", list: true },
    { type: "image", name: "image", label: "Image" },
    { type: "string", name: "imageAlt", label: "Image description (for SEO + screen readers)" },
    { type: "string", name: "imageFit", label: "How the image fits", options: FIT_OPTIONS },
    {
      type: "string",
      name: "imageSide",
      label: "Image side",
      options: ["left", "right"],
    },
    button,
  ],
};

const people: Template = {
  name: "people",
  label: "People grid (students, staff)",
  fields: [
    { type: "string", name: "heading", label: "Heading" },
    { type: "string", name: "body", label: "Intro text", ui: { component: "textarea" } },
    {
      type: "object",
      name: "items",
      label: "People",
      list: true,
      ui: { itemProps: (i: any) => ({ label: i?.name || i?.caption || "Person" }) },
      fields: [
        { type: "string", name: "name", label: "Name" },
        { type: "string", name: "caption", label: "Path / role" },
        { type: "image", name: "photo", label: "Photo" },
      ],
    },
    button,
  ],
};

const steps: Template = {
  name: "steps",
  label: "Numbered steps",
  fields: [
    { type: "string", name: "heading", label: "Heading" },
    { type: "string", name: "stepItems", nameOverride: "items", label: "Steps (in order)", description: "Write each one as a short title, a period, then the detail. Example: Tour. Spend 45 minutes with our staff.", list: true },
    { type: "string", name: "badges", label: "Badge names (optional)", description: "One short word per step, in the same order, to show the steps as hanging name badges. Example: Visitor, Applicant, Climber.", list: true },
    button,
  ],
};

const stats: Template = {
  name: "stats",
  label: "Stats row",
  fields: [
    {
      type: "object",
      name: "items",
      label: "Stats",
      list: true,
      ui: { itemProps: (i: any) => ({ label: `${i?.value || ""} ${i?.label || ""}` }) },
      fields: [
        { type: "string", name: "value", label: "Big number (e.g. 11:1)" },
        { type: "string", name: "label", label: "Label" },
      ],
    },
  ],
};

const testimonials: Template = {
  name: "testimonials",
  label: "Testimonials",
  fields: [
    { type: "string", name: "heading", label: "Heading" },
    {
      type: "object",
      name: "items",
      label: "Quotes",
      list: true,
      ui: { itemProps: (i: any) => ({ label: i?.name || "Quote" }) },
      fields: [
        { type: "string", name: "quote", label: "Quote", ui: { component: "textarea" } },
        { type: "string", name: "name", label: "Name" },
      ],
    },
  ],
};

const richText: Template = {
  name: "richText",
  label: "Text section",
  fields: [
    { type: "string", name: "heading", label: "Heading" },
    { type: "rich-text", name: "richBody", nameOverride: "body", label: "Body" },
    {
      type: "string",
      name: "tone",
      label: "Background",
      options: ["light", "dark", "yellow"],
    },
    button,
  ],
};

const ctaBanner: Template = {
  name: "ctaBanner",
  label: "Call-to-action banner",
  fields: [
    { type: "string", name: "heading", label: "Heading" },
    { type: "string", name: "body", label: "Text", ui: { component: "textarea" } },
    { type: "image", name: "image", label: "Photo", description: "Only shown when Layout is Photo." },
    {
      type: "string",
      name: "layout",
      label: "Layout",
      options: [
        { value: "mountain", label: "Yellow mountain (default)" },
        { value: "photo", label: "Photo" },
      ],
    },
    button,
  ],
};

const embed: Template = {
  name: "embed",
  label: "HighLevel form or calendar",
  fields: [
    { type: "string", name: "heading", label: "Heading" },
    { type: "string", name: "body", label: "Text above", ui: { component: "textarea" } },
    {
      type: "string",
      name: "kind",
      label: "Type",
      options: ["booking", "form"],
      required: true,
    },
    {
      type: "string",
      name: "widgetId",
      label: "HighLevel widget ID",
      description: "The ID at the end of the HighLevel embed URL, e.g. oMh0oPLztEdg5tYpfSK8",
      required: true,
    },
    { type: "number", name: "height", label: "Height in px (default 800)" },
    {
      type: "string",
      name: "anchor",
      label: "Jump link name (optional)",
      description: "e.g. rsvp. Then a button linking to #rsvp scrolls straight here.",
    },
  ],
};

const guideForm: Template = {
  name: "guideForm",
  label: "Parent guide form",
  fields: [
    { type: "string", name: "heading", label: "Page headline" },
    { type: "string", name: "body", label: "Intro text", ui: { component: "textarea" } },
    { type: "string", name: "points", label: "What is inside", list: true },
    { type: "string", name: "formHeading", label: "Form heading", required: true },
    { type: "string", name: "formNote", label: "Text above the form", ui: { component: "textarea" } },
    { type: "string", name: "pdf", label: "Guide PDF path", required: true },
  ],
};

const verse: Template = {
  name: "verse",
  label: "Scripture / pull quote",
  fields: [
    { type: "string", name: "text", label: "Text", ui: { component: "textarea" } },
    { type: "string", name: "reference", label: "Reference" },
  ],
};

const faq: Template = {
  name: "faq",
  label: "FAQ (questions and answers)",
  ui: { defaultItem: { heading: "Frequently asked questions", items: [] } },
  fields: [
    { type: "string", name: "heading", label: "Heading" },
    { type: "string", name: "body", label: "Intro text", ui: { component: "textarea" } },
    {
      type: "object",
      name: "items",
      label: "Questions",
      list: true,
      ui: { itemProps: (i: any) => ({ label: i?.question || "Question" }) },
      fields: [
        { type: "string", name: "question", label: "Question", required: true },
        {
          type: "string",
          name: "answer",
          label: "Answer (markdown allowed, e.g. [link text](/tuition))",
          ui: { component: "textarea" },
          required: true,
        },
      ],
    },
    {
      type: "string",
      name: "anchor",
      label: "Jump link name (optional)",
      description: "e.g. cost. Then a link to /faq#cost scrolls straight here.",
    },
    button,
  ],
};

const cards: Template = {
  name: "cards",
  label: "Cards (2 to 4 side by side)",
  fields: [
    { type: "string", name: "heading", label: "Heading" },
    { type: "string", name: "body", label: "Intro text", ui: { component: "textarea" } },
    {
      type: "object",
      name: "items",
      label: "Cards",
      list: true,
      ui: { itemProps: (i: any) => ({ label: i?.title || "Card" }) },
      fields: [
        { type: "string", name: "eyebrow", label: "Small label above title" },
        { type: "string", name: "title", label: "Title", required: true },
        { type: "string", name: "body", label: "Text (markdown allowed)", ui: { component: "textarea" } },
        { type: "string", name: "linkLabel", label: "Link label", description: TITLE_CASE },
        { type: "string", name: "linkHref", label: "Link (e.g. /tuition)" },
      ],
    },
    {
      type: "string",
      name: "tone",
      label: "Style",
      options: [
        { value: "light", label: "Columns on white" },
        { value: "sand", label: "Green slab with rows" },
        { value: "dark", label: "Columns on black" },
        { value: "yellow", label: "Columns on yellow" },
      ],
    },
    {
      type: "string",
      name: "layout",
      label: "Layout",
      options: [
        { value: "standard", label: "Standard" },
        { value: "questions", label: "Numbered questions (titles are questions)" },
      ],
    },
    { type: "string", name: "anchor", label: "Jump link name (optional)" },
    button,
  ],
};

const costCompare: Template = {
  name: "costCompare",
  label: "Animated cost comparison",
  fields: [
    { type: "string", name: "heading", label: "Heading" },
    { type: "string", name: "body", label: "Intro text", ui: { component: "textarea" } },
    {
      type: "object",
      name: "items",
      label: "Bars",
      list: true,
      ui: { itemProps: (i: any) => ({ label: i?.barLabel || "Bar" }) },
      fields: [
        { type: "string", name: "barLabel", nameOverride: "label", label: "Label", required: true },
        { type: "number", name: "amount", nameOverride: "value", label: "Value (number, e.g. 24000)", required: true },
        { type: "number", name: "valueMax", label: "Upper end of a range (optional, e.g. 120000)" },
        { type: "string", name: "display", label: "Text shown when finished (e.g. $80,000 to $120,000+)", required: true },
        { type: "string", name: "prefix", label: "Count-up prefix (optional, default $)" },
        { type: "string", name: "suffix", label: "Count-up suffix (optional, e.g. hrs)" },
        { type: "boolean", name: "accent", label: "Highlight in Immersive green" },
      ],
    },
    { type: "string", name: "tone", label: "Background", options: ["dark", "light"] },
    button,
  ],
};

const weekSchedule: Template = {
  name: "weekSchedule",
  label: "Animated weekly schedule",
  fields: [
    { type: "string", name: "heading", label: "Heading" },
    { type: "string", name: "body", label: "Intro text", ui: { component: "textarea" } },
    {
      type: "object",
      name: "rows",
      label: "Rows",
      list: true,
      ui: { itemProps: (i: any) => ({ label: i?.label || "Row" }) },
      fields: [
        { type: "string", name: "label", label: "Row label (e.g. Year 1)" },
        { type: "string", name: "mon", label: "Monday" },
        { type: "string", name: "tue", label: "Tuesday" },
        { type: "string", name: "wed", label: "Wednesday" },
        { type: "string", name: "thu", label: "Thursday" },
        { type: "string", name: "fri", label: "Friday" },
        { type: "string", name: "monInfo", label: "Monday popup", ui: { component: "textarea" } },
        { type: "string", name: "tueInfo", label: "Tuesday popup", ui: { component: "textarea" } },
        { type: "string", name: "wedInfo", label: "Wednesday popup", ui: { component: "textarea" } },
        { type: "string", name: "thuInfo", label: "Thursday popup", ui: { component: "textarea" } },
        { type: "string", name: "friInfo", label: "Friday popup", ui: { component: "textarea" } },
      ],
    },
    button,
  ],
};

const postList: Template = {
  name: "postList",
  label: "Latest blog posts",
  fields: [
    { type: "string", name: "heading", label: "Heading" },
    {
      type: "string",
      name: "category",
      label: "Only show this category (optional)",
      options: ["For Students", "For Parents", "Faith & Calling", "Careers & Money", "News and Stories"],
    },
    { type: "number", name: "limit", label: "How many (default 3)" },
  ],
};

const blockTemplates = [
  hero,
  comparison,
  imageText,
  people,
  steps,
  stats,
  testimonials,
  richText,
  ctaBanner,
  embed,
  verse,
  faq,
  cards,
  costCompare,
  weekSchedule,
  postList,
  guideForm,
];

export default defineConfig({
  branch:
    process.env.TINA_BRANCH ||
    process.env.VERCEL_GIT_COMMIT_REF ||
    process.env.HEAD ||
    "main",
  // Public project ID from app.tina.io (safe to commit). TINA_TOKEN stays in Vercel env vars.
  clientId: process.env.TINA_CLIENT_ID || "59c8c56a-38aa-4af2-b09d-559d316474a7",
  token: process.env.TINA_TOKEN || null,
  build: { outputFolder: "admin", publicFolder: "public" },
  media: { tina: { mediaRoot: "uploads", publicFolder: "public" } },
  schema: {
    collections: [
      {
        name: "page",
        label: "Pages",
        path: "content/pages",
        format: "json",
        ui: {
          router: ({ document }) =>
            document._sys.filename === "home" ? "/" : `/${document._sys.filename}`,
        },
        fields: [
          { type: "string", name: "title", label: "Page title (browser tab + Google)", required: true, isTitle: true },
          {
            type: "string",
            name: "description",
            label: "Meta description (what Google shows, ~155 characters)",
            ui: { component: "textarea" },
          },
          { type: "boolean", name: "noindex", label: "Hide from Google" },
          {
            type: "object",
            name: "blocks",
            label: "Sections",
            list: true,
            templates: blockTemplates,
          },
        ],
      },
      {
        name: "post",
        label: "Blog posts",
        path: "content/posts",
        format: "md",
        ui: { router: ({ document }) => `/blog/${document._sys.filename}` },
        defaultItem: () => ({ date: new Date().toISOString(), author: "Vertical Immersive", draft: true }),
        fields: [
          { type: "string", name: "title", label: "Title (also the Google headline)", required: true, isTitle: true },
          {
            type: "string",
            name: "description",
            label: "Summary (Google snippet, ~155 characters)",
            ui: { component: "textarea" },
            required: true,
          },
          { type: "datetime", name: "date", label: "Publish date", required: true },
          { type: "datetime", name: "updated", label: "Last updated (optional)" },
          { type: "string", name: "author", label: "Author" },
          {
            type: "string",
            name: "category",
            label: "Category",
            options: ["For Students", "For Parents", "Faith & Calling", "Careers & Money", "News and Stories"],
            required: true,
          },
          { type: "image", name: "image", label: "Cover image" },
          { type: "string", name: "imageAlt", label: "Cover image description" },
          { type: "string", name: "imageFit", label: "How the image fits", options: FIT_OPTIONS },
          { type: "boolean", name: "draft", label: "Draft (hidden from the site)" },
          {
            type: "object",
            name: "faqs",
            label: "FAQs at the end (show up in Google)",
            list: true,
            ui: { itemProps: (i: any) => ({ label: i?.question || "Question" }) },
            fields: [
              { type: "string", name: "question", label: "Question" },
              { type: "string", name: "answer", label: "Answer", ui: { component: "textarea" } },
            ],
          },
          { type: "rich-text", name: "body", label: "Article", isBody: true },
        ],
      },
      {
        name: "settings",
        label: "Site settings",
        path: "content/settings",
        format: "json",
        ui: { allowedActions: { create: false, delete: false } },
        fields: settingsFields,
      },
    ],
  },
});
