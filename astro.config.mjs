import { defineConfig } from "astro/config";
// Astro's built-in Markdown processor (a pinned dependency of astro itself).
import { satteri } from "@astrojs/markdown-satteri";

// Blog tables scroll sideways on phones. Wrap each one in a labelled,
// focusable region so keyboard users can scroll it too, and turn an empty
// header cell (the blank top-left corner) into a plain cell, since screen
// readers announce empty headers as nothing.
const accessibleTables = {
  name: "accessible-tables",
  element: [
    {
      filter: ["th"],
      visit(node, ctx) {
        if (!ctx.textContent(node).trim()) ctx.setField(node, "tagName", "td");
      },
    },
    {
      filter: ["table"],
      visit(node, ctx) {
        const firstRow = ctx.textContent(node).trim() ? findFirstRow(node) : null;
        const heads = firstRow
          ? firstRow.children.filter((c) => c.type === "element").map((c) => ctx.textContent(c).trim()).filter(Boolean)
          : [];
        const label = heads.length ? `Table: ${heads.join(", ")}`.slice(0, 100) : "Table";
        ctx.wrapNode(node, {
          type: "element",
          tagName: "div",
          properties: { className: ["table-scroll"], role: "region", tabIndex: 0, ariaLabel: label },
          children: [],
        });
      },
    },
  ],
};
function findFirstRow(node) {
  for (const c of node.children || []) {
    if (c.type !== "element") continue;
    if (c.tagName === "tr") return c;
    const r = findFirstRow(c);
    if (r) return r;
  }
  return null;
}

export default defineConfig({
  site: "https://verticalimmersive.life",
  trailingSlash: "never",
  build: { format: "file" },
  prefetch: { prefetchAll: true },
  markdown: { processor: satteri({ hastPlugins: [accessibleTables] }) },
});
