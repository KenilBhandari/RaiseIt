import type { Request, Response } from "express";
import { getNews } from "../services/news.services.js";
import type { News } from "../types/news.types.js";

export async function newsController(req: Request, res: Response) {

  try {
    
    const query = (req.query.q as string) || "india";

    const news: News = await getNews(query);

    res.status(200).json({
      success: true,
      count: news.length,
      data: news
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch news"
    })
  }
}