import "server-only";
import { sanity } from "./sanity.client";

export async function getHeroPosts() {
  return sanity.fetch(`*[_type=="post"]|order(publishedAt desc)[0...6]{
    title, excerpt, coverUrl, sourceUrl, publishedAt, "slug": slug.current, labels
  }`);
}

export async function getPostsByLabel(label: string, limit = 10) {
  return sanity.fetch(
    `
    *[_type=="post" && $label in labels[]]
    | order(publishedAt desc)[0...$limit]{
      title,
      excerpt,
      coverUrl,
      sourceUrl,
      publishedAt,
      "slug": slug.current,
      labels
    }
  `,
    { label, limit },
  );
}
