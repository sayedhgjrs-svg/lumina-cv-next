import { ARTICLES } from "@/lib/articles";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const article = ARTICLES.find((x) => x.slug === resolvedParams.slug);

  if (!article) {
    return {
      title: "Article Not Found | Lumina CV",
    };
  }

  const titleEn = Array.isArray(article.title) ? article.title[1] : (article.titleEn || article.title);
  const descEn = Array.isArray(article.desc) ? article.desc[1] : (article.description || article.desc || "");

  return {
    title: `${titleEn} | Lumina CV`,
    description: descEn,
    openGraph: {
      title: titleEn,
      description: descEn,
      url: `https://luminacv.net{resolvedParams.slug}`,
      siteName: "Lumina CV",
      locale: "en_US",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: titleEn,
      description: descEn,
    },
  };
}

export default function ArticleLayout({ children }) {
  return <>{children}</>;
}
