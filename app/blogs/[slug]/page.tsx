import { notFound } from "next/navigation";
import { getArticleBySlug, getArticles } from "@/lib/content";
import { ArticleView } from "@/app/components/pack/article-view";

export function generateStaticParams() {
  const articles = getArticles();
  if (articles.length === 0) {
    return [{ slug: "placeholder" }];
  }
  return articles.map((article) => ({ slug: article.slug }));
}

export default function ArticleDetailPage({ params }: { params: { slug: string } }) {
  const article = getArticleBySlug(params.slug);
  if (!article) {
    notFound();
  }

  const allArticles = getArticles();
  return (
    <ArticleView
      slug={article.slug}
      initialArticle={article}
      initialArticles={allArticles}
      knownSlugs={allArticles.map((item) => item.slug)}
    />
  );
}
