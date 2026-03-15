import { fetchNews } from "../provider/rss.provider.js";

export async function getNews(query: string) {

  try {
    const articles = await fetchNews(query);

    if (!articles.length) return [];

    // articles.slice(0,1).map((item) => {
    //   console.log(item);
    // })

    
    return articles.slice(0).map((item) => ({
      title: item.title ?? "",
      link: item.link ?? "",
      content: item.contentSnippet ?? "",
      date: item.pubDate ?? ""
    }));
  } catch (error) {
    console.error("News Service Error:", error);

    return [];
  }
}