/**
 * Parses the GitHub `Link` response header to detect available pagination pages.
 *
 * Example header:
 *   <https://api.github.com/...&page=2>; rel="next", <https://api.github.com/...&page=5>; rel="last"
 */
export type PageLinks = {
  next?: number;
  prev?: number;
  first?: number;
  last?: number;
};

export function parseLinkHeader(header: string | null): PageLinks {
  const links: PageLinks = {};
  if (!header) return links;

  for (const part of header.split(",")) {
    const match = part.match(/<([^>]+)>;\s*rel="([^"]+)"/);
    if (!match) continue;
    const [, url, rel] = match;
    const pageParam = new URL(url).searchParams.get("page");
    const page = pageParam ? Number(pageParam) : NaN;
    if (!Number.isFinite(page)) continue;
    if (rel === "next" || rel === "prev" || rel === "first" || rel === "last") {
      links[rel] = page;
    }
  }
  return links;
}
