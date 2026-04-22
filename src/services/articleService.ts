import { articles } from "@/content/articles";
import type { Article, ArticlePreview } from "@/types/content";

export const articleService = {
  async getArticles(): Promise<ArticlePreview[]> {
    return Promise.resolve(
      articles.map((a): ArticlePreview => ({
        id: a.id,
        slug: a.slug,
        title: a.title,
        excerpt: a.excerpt,
        category: a.category,
        readingMinutes: a.readingMinutes,
        publishedAt: a.publishedAt,
      })),
    );
  },

  async getArticleBySlug(slug: string): Promise<Article | null> {
    const found = articles.find((a) => a.slug === slug) ?? null;
    return Promise.resolve(found);
  },

  async getAllSlugs(): Promise<string[]> {
    return Promise.resolve(articles.map((a) => a.slug));
  },
};
