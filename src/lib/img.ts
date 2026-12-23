// Squarespace's CDNs can resize on the fly. Once images move into /public/uploads
// (see README), these helpers simply pass local paths through.
// Some imported posts point at http:// URLs; always serve https so pages never
// load mixed content.
const SQUARESPACE = /^(https?:)?\/\/(images\.squarespace-cdn\.com|static1\.squarespace\.com)\//;

export function sized(src?: string, width = 1500): string {
  if (!src) return "";
  if (SQUARESPACE.test(src)) {
    return `${src.split("?")[0].replace(/^(https?:)?\/\//, "https://")}?format=${width}w`;
  }
  return src;
}

// Local hero photos that also ship a phone-size copy: full width, then the smaller file.
const LOCAL: Record<string, string> = {
  "/uploads/home-hero.webp": "/uploads/home-hero-900.webp 900w, /uploads/home-hero.webp 2500w",
  "/uploads/group-photo.webp": "/uploads/group-photo-750.webp 750w, /uploads/group-photo.webp 1500w",
};

export function srcset(src?: string): string | undefined {
  if (src && LOCAL[src]) return LOCAL[src];
  if (!src || !SQUARESPACE.test(src)) return undefined;
  return [500, 750, 1000, 1500, 2500].map((w) => `${sized(src, w)} ${w}w`).join(", ");
}
