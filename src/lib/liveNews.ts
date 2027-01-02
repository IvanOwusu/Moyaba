export type NewsCategory = "tech" | "agri" | "climate";

export interface LiveHeadline {
  title: string;
  source: string;
  url: string;
  publishedAt: string | null;
  category: NewsCategory;
}

const FEEDS: { category: NewsCategory; url: string }[] = [
  {
    category: "tech",
    url: "https://news.google.com/rss/search?q=Ghana+OR+Africa+technology+OR+AI&hl=en-GH&gl=GH&ceid=GH:en",
  },
  {
    category: "agri",
    url: "https://news.google.com/rss/search?q=Ghana+OR+Africa+agriculture+OR+farming&hl=en-GH&gl=GH&ceid=GH:en",
  },
  {
    category: "climate",
    url: "https://news.google.com/rss/search?q=Ghana+OR+Africa+climate&hl=en-GH&gl=GH&ceid=GH:en",
  },
];

const CACHE_MS = 12 * 60 * 1000;
let memoryCache: { at: number; items: LiveHeadline[] } | null = null;

function decodeXml(value: string) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/<[^>]+>/g, "")
    .trim();
}

function tag(block: string, name: string) {
  const match = block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, "i"));
  return match ? decodeXml(match[1]) : "";
}

function parseFeed(xml: string, category: NewsCategory): LiveHeadline[] {
  const blocks = [...xml.matchAll(/<item\b[\s\S]*?<\/item>/gi)].map((match) => match[0]);
  return blocks
    .map((block) => {
      const rawTitle = tag(block, "title");
      const sourceTag = tag(block, "source");
      const split = rawTitle.includes(" - ") ? rawTitle.split(" - ") : [rawTitle];
      const source = sourceTag || (split.length > 1 ? split.at(-1) || "News" : "News");
      const title = split.length > 1 ? split.slice(0, -1).join(" - ") : rawTitle;
      const url = tag(block, "link") || tag(block, "guid");
      const published = tag(block, "pubDate") || tag(block, "dc:date");
      const publishedAt = published && !Number.isNaN(Date.parse(published)) ? new Date(published).toISOString() : null;
      return { title, source, url, publishedAt, category };
    })
    .filter((item) => item.title && item.url.startsWith("http"));
}

async function fetchFeed(feed: { category: NewsCategory; url: string }) {
  const request = () =>
    fetch(feed.url, {
      headers: {
        Accept: "application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8",
        "User-Agent": "MOYABANews/1.0 (+https://moyaba.vercel.app)",
      },
      signal: AbortSignal.timeout(8000),
    });

  let response = await request();
  if (response.status === 429) {
    await new Promise((resolve) => setTimeout(resolve, 1200));
    response = await request();
  }
  if (!response.ok) throw new Error(`Feed ${feed.url} returned ${response.status}`);
  const xml = await response.text();
  return parseFeed(xml, feed.category).slice(0, 8);
}

export async function getLiveHeadlines() {
  if (memoryCache && Date.now() - memoryCache.at < CACHE_MS) {
    return { items: memoryCache.items, cached: true, updatedAt: new Date(memoryCache.at).toISOString() };
  }

  const results = await Promise.allSettled(FEEDS.map((feed) => fetchFeed(feed)));
  const seen = new Set<string>();
  const unique: LiveHeadline[] = [];

  for (const result of results) {
    if (result.status !== "fulfilled") continue;
    const categoryItems = result.value
      .filter((item) => {
        const key = item.title.toLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .sort((a, b) => Date.parse(b.publishedAt || "0") - Date.parse(a.publishedAt || "0"))
      .slice(0, 8);
    unique.push(...categoryItems);
  }

  unique.sort((a, b) => Date.parse(b.publishedAt || "0") - Date.parse(a.publishedAt || "0"));

  if (unique.length === 0) {
    throw new Error("No live headlines available");
  }

  memoryCache = { at: Date.now(), items: unique };
  return { items: memoryCache.items, cached: false, updatedAt: new Date(memoryCache.at).toISOString() };
}
