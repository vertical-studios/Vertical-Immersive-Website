// TinaCMS stores rich text in JSON files as markdown. Render it to HTML at
// build time (zero client JS). Top-level "#" headings are demoted so each page
// keeps a single <h1>.
import { marked } from "marked";

marked.use({
  gfm: true,
  renderer: {
    heading({ tokens, depth }) {
      const level = Math.max(2, depth);
      return `<h${level}>${this.parser.parseInline(tokens)}</h${level}>`;
    },
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const ext = /^https?:/.test(href);
      return `<a href="${href}"${title ? ` title="${title}"` : ""}${ext ? ' target="_blank" rel="noopener"' : ""}>${text}</a>`;
    },
  },
});

export function richText(md?: string | null): string {
  if (!md || typeof md !== "string") return "";
  return marked.parse(md, { async: false }) as string;
}
