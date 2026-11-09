// Squarespace's CDN can resize on the fly. Once images move into /public/uploads
// (see README), these helpers simply pass local paths through.
export function sized(src?: string, width = 1500): string {
  if (!src) return "";
  if (src.includes("squarespace-cdn.com")) {
    return `${src.split("?")[0]}?format=${width}w`;
  }
  return src;
}

export function srcset(src?: string): string | undefined {
  if (!src || !src.includes("squarespace-cdn.com")) return undefined;
  return [500, 750, 1000, 1500, 2500].map((w) => `${sized(src, w)} ${w}w`).join(", ");
}
