import Parser from "rss-parser";

const parser = new Parser({
  headers: {
    "User-Agent": "Mozilla/5.0"
  },
  timeout: 10000});

export async function fetchNews(query: string) {
  try {

    const url = `https://news.google.com/rss/search?q=${encodeURIComponent(query)}`;
    const feed = await parser.parseURL(url);

    return feed?.items?.slice(0, 10) ?? [];
  } catch (error: any) {
    console.error("RSS Fetch Error:", error?.message || error);
    return [];
  }
}