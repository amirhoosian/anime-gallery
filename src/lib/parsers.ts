export function firstImageSrc(html?: string): string | null {
  if (!html) return null;
  const match = html.match(/<img[^>]+src=["']([^"']+)["']/i);
  return match ? match[1] : null;
}

export function pickSlug(links: Array<{ rel?: string; href?: string }> = []) {
  const alt = links.find((l) => l.rel === "alternate" && l.href);
  return alt?.href ?? "#";
}
