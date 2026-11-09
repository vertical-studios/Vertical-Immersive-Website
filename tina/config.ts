import { defineConfig, type Template } from "tinacms";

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
    { type: "string" as const, name: "label", label: "Label", required: true },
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
    { type: "string", name: "eyebrow", label: "Small line above headline" },
    { type: "string", name: "headline", label: "Headline", required: true },
    { type: "string", name: "body", label: "Intro text", ui: { component: "textarea" } },
    { type: "image", name: "image", label: "Background image" },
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
    { type: "string", name: "stepItems", nameOverride: "items", label: "Steps (in order)", list: true },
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
    { type: "image", name: "image", label: "Background image" },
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
        { type: "string", name: "linkLabel", label: "Link label" },
        { type: "string", name: "linkHref", label: "Link (e.g. /tuition)" },
      ],
    },
    { type: "string", name: "tone", label: "Background", options: ["light", "sand", "dark", "yellow"] },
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
        { type: "string", name: "sublabel", label: "Popup headline (shown on hover or tap)" },
        { type: "string", name: "note", label: "Popup detail, e.g. source (shown on hover or tap)", ui: { component: "textarea" } },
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
];

export default defineConfig({
  branch:
    process.env.TINA_BRANCH ||
    process.env.VERCEL_GIT_COMMIT_REF ||
    process.env.HEAD ||
    "main",
  clientId: process.env.TINA_CLIENT_ID || null,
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
        fields: [
          { type: "string", name: "address", label: "Address" },
          { type: "string", name: "locationNote", label: "Location note" },
          { type: "string", name: "applyUrl", label: "Apply link" },
          { type: "string", name: "newsletterUrl", label: "Newsletter form link" },
          {
            type: "object",
            name: "nav",
            label: "Main menu",
            list: true,
            ui: { itemProps: (i: any) => ({ label: i?.label }) },
            fields: [
              { type: "string", name: "label", label: "Menu label" },
              {
                type: "string",
                name: "href",
                label: "Link (only used when there are no dropdown links)",
              },
              {
                type: "object",
                name: "links",
                label: "Dropdown links (leave empty for a plain link)",
                list: true,
                ui: { itemProps: (i: any) => ({ label: i?.label }) },
                fields: [
                  { type: "string", name: "label", label: "Label" },
                  { type: "string", name: "href", label: "Link" },
                  { type: "string", name: "section", label: "Section heading (links with the same heading are grouped into a column)" },
                ],
              },
            ],
          },
          {
            type: "string",
            name: "familyNote",
            label: "Footer: Vertical Life note (HTML link allowed)",
            ui: { component: "textarea" },
          },
          {
            type: "object",
            name: "family",
            label: "Footer: Vertical Life family links",
            list: true,
            ui: { itemProps: (i: any) => ({ label: i?.label }) },
            fields: [
              { type: "string", name: "label", label: "Label" },
              { type: "string", name: "href", label: "Link" },
              { type: "image", name: "logo", label: "Logo" },
            ],
          },
          {
            type: "object",
            name: "navCta",
            label: "Menu button",
            fields: [
              { type: "string", name: "label", label: "Label" },
              { type: "string", name: "href", label: "Link" },
            ],
          },
          {
            type: "object",
            name: "footerLinks",
            label: "Footer links",
            list: true,
            ui: { itemProps: (i: any) => ({ label: i?.label }) },
            fields: [
              { type: "string", name: "label", label: "Label" },
              { type: "string", name: "href", label: "Link" },
              { type: "string", name: "section", label: "Column heading (links with the same heading share a column)" },
            ],
          },
          {
            type: "object",
            name: "social",
            label: "Social links",
            list: true,
            ui: { itemProps: (i: any) => ({ label: i?.label }) },
            fields: [
              { type: "string", name: "label", label: "Network" },
              { type: "string", name: "href", label: "URL" },
            ],
          },
        ],
      },
    ],
  },
});
