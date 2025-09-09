export const HERO_POSTS = `
*[_type=="post"]|order(publishedAt desc)[0...6]{
  title,
  excerpt,
  coverUrl,         // از ایمپورت Blogger
  sourceUrl,        // لینک منبع
  publishedAt,
  "slug": slug.current,
  labels
}`;
