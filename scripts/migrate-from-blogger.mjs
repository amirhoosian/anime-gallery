import { createClient } from "@sanity/client";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

// اگر Node شما < 18 است، این خط را آنکامنت کنید و پکیج را نصب:
// import fetch from 'node-fetch'; // pnpm add node-fetch@3

const client = createClient({
  projectId: process.env.SANITY_PROJECT_ID,
  dataset: process.env.SANITY_DATASET,
  apiVersion: "2025-09-04",
  token: process.env.SANITY_TOKEN, // Editor token
  useCdn: false,
});

// بلاگر: آخرین 50 پست
const FEED =
  "https://anime-banua.blogspot.com/feeds/posts/default?alt=json&max-results=50";

// ------- helpers -------

// تبدیل به slug امن
const toSlug = (s = "") =>
  s
    .toLowerCase()
    .replace(/[^\w\s-]+/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 80);

// حذف تگ‌های HTML برای ساخت excerpt
const stripHtml = (html = "") => html.replace(/<[^>]*>/g, "").trim();

// بزرگ‌کردن عکس‌های Blogger/Google به سایز بالاتر
function upgradeBloggerImage(url, target = 1080) {
  if (!url) return url;

  // الگوهای رایج:
  // 1) .../s72-c/...   یا  .../s72/...   (در مسیر)
  // 2) ...=s72-c       یا  ...=s72       (در پارامتر)
  let out = url;

  // مسیر /sNNN(-...)?/
  out = out.replace(/\/s\d+(?:-[a-z]+)?\//i, (m) =>
    m.replace(/s\d+(?:-[a-z]+)?/i, `s${target}`),
  );

  // پارامتر =sNNN(-...)?
  out = out.replace(/=s\d+(?:-[a-z]+)?/i, `=s${target}`);

  return out;
}

// استخراج لینک عکس از entry و ارتقا کیفیت
const extractImage = (entry) => {
  // 1) media$thumbnail
  let img = entry?.["media$thumbnail"]?.url;

  // 2) اگر نبود، از اولین <img> داخل content
  if (!img && entry?.content?.$t) {
    const m = entry.content.$t.match(/<img[^>]+src="([^"]+)"/i);
    if (m) img = m[1];
  }

  // 3) ارتقای کیفیت اگر الگوی Blogger/Google باشد
  if (img) {
    img = upgradeBloggerImage(img, 1080);
  }

  return img || null;
};

// برای upsert پایدار
const stableId = (e) =>
  (e?.id?.$t || "")
    .replace(/[^a-z0-9]+/gi, "-")
    .toLowerCase()
    .slice(0, 60);

// ------- main -------

async function run() {
  const res = await fetch(FEED);
  if (!res.ok) throw new Error(`Fetch failed: ${res.status} ${res.statusText}`);

  const data = await res.json();
  const entries = data?.feed?.entry || [];
  if (!entries.length) {
    console.log("No entries from Blogger feed");
    return;
  }

  const tx = client.transaction();

  for (const e of entries) {
    const title = e?.title?.$t || "Untitled";
    const slug = toSlug(title);
    const link = (e?.link || []).find((l) => l.rel === "alternate")?.href || "";
    const publishedAt = e?.published?.$t || new Date().toISOString();
    const excerpt = stripHtml(e?.summary?.$t || e?.content?.$t || "").slice(
      0,
      200,
    );
    const coverUrl = extractImage(e);
    const labels = Array.isArray(e?.category)
      ? e.category.map((c) => (c?.term || "").trim()).filter(Boolean)
      : [];

    tx.createOrReplace({
      _type: "post",
      _id: `post-${stableId(e) || slug}`, // upsert
      title,
      slug: { current: slug },
      excerpt,
      coverUrl,
      sourceUrl: link,
      publishedAt,
      labels,
    });
  }

  await tx.commit();
  console.log(`Imported/updated ${entries.length} posts.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
