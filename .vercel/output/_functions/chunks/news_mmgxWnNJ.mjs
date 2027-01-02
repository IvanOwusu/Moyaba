import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
// src/lib/liveNews.ts
var FEEDS = [
	{
		category: "tech",
		url: "https://news.google.com/rss/search?q=Ghana+OR+Africa+technology+OR+AI&hl=en-GH&gl=GH&ceid=GH:en"
	},
	{
		category: "agri",
		url: "https://news.google.com/rss/search?q=Ghana+OR+Africa+agriculture+OR+farming&hl=en-GH&gl=GH&ceid=GH:en"
	},
	{
		category: "climate",
		url: "https://news.google.com/rss/search?q=Ghana+OR+Africa+climate&hl=en-GH&gl=GH&ceid=GH:en"
	}
];
var CACHE_MS = 72e4;
var memoryCache = null;
function decodeXml(value) {
	return value.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&#39;/g, "'").replace(/<[^>]+>/g, "").trim();
}
function tag(block, name) {
	const match = block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, "i"));
	return match ? decodeXml(match[1]) : "";
}
function parseFeed(xml, category) {
	return [...xml.matchAll(/<item\b[\s\S]*?<\/item>/gi)].map((match) => match[0]).map((block) => {
		const rawTitle = tag(block, "title");
		const sourceTag = tag(block, "source");
		const split = rawTitle.includes(" - ") ? rawTitle.split(" - ") : [rawTitle];
		const source = sourceTag || (split.length > 1 ? split.at(-1) || "News" : "News");
		const title = split.length > 1 ? split.slice(0, -1).join(" - ") : rawTitle;
		const url = tag(block, "link") || tag(block, "guid");
		const published = tag(block, "pubDate") || tag(block, "dc:date");
		return {
			title,
			source,
			url,
			publishedAt: published && !Number.isNaN(Date.parse(published)) ? new Date(published).toISOString() : null,
			category
		};
	}).filter((item) => item.title && item.url.startsWith("http"));
}
async function fetchFeed(feed) {
	const request = () => fetch(feed.url, {
		headers: {
			Accept: "application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8",
			"User-Agent": "MOYABANews/1.0 (+https://moyaba.vercel.app)"
		},
		signal: AbortSignal.timeout(8e3)
	});
	let response = await request();
	if (response.status === 429) {
		await new Promise((resolve) => setTimeout(resolve, 1200));
		response = await request();
	}
	if (!response.ok) throw new Error(`Feed ${feed.url} returned ${response.status}`);
	return parseFeed(await response.text(), feed.category).slice(0, 8);
}
async function getLiveHeadlines() {
	if (memoryCache && Date.now() - memoryCache.at < CACHE_MS) return {
		items: memoryCache.items,
		cached: true,
		updatedAt: new Date(memoryCache.at).toISOString()
	};
	const results = await Promise.allSettled(FEEDS.map((feed) => fetchFeed(feed)));
	const seen = /* @__PURE__ */ new Set();
	const unique = [];
	for (const result of results) {
		if (result.status !== "fulfilled") continue;
		const categoryItems = result.value.filter((item) => {
			const key = item.title.toLowerCase();
			if (seen.has(key)) return false;
			seen.add(key);
			return true;
		}).sort((a, b) => Date.parse(b.publishedAt || "0") - Date.parse(a.publishedAt || "0")).slice(0, 8);
		unique.push(...categoryItems);
	}
	unique.sort((a, b) => Date.parse(b.publishedAt || "0") - Date.parse(a.publishedAt || "0"));
	if (unique.length === 0) throw new Error("No live headlines available");
	memoryCache = {
		at: Date.now(),
		items: unique
	};
	return {
		items: memoryCache.items,
		cached: false,
		updatedAt: new Date(memoryCache.at).toISOString()
	};
}
// src/pages/api/news.ts
var news_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
var GET = async () => {
	try {
		const payload = await getLiveHeadlines();
		return new Response(JSON.stringify({
			ok: true,
			...payload
		}), {
			status: 200,
			headers: {
				"Content-Type": "application/json; charset=utf-8",
				"Cache-Control": "public, s-maxage=720, stale-while-revalidate=300"
			}
		});
	} catch (error) {
		return new Response(JSON.stringify({
			ok: false,
			items: [],
			error: error instanceof Error ? error.message : "Live feed unavailable"
		}), {
			status: 503,
			headers: {
				"Content-Type": "application/json; charset=utf-8",
				"Cache-Control": "no-store"
			}
		});
	}
};
// \0virtual:astro:page:src/pages/api/news@_@ts
var page = () => news_exports;
export { page };
