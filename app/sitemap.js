import { SITE } from "@/lib/config";
import { ARTICLES } from "@/lib/articles";

export default function sitemap() {
  const professions = [
    "/cv-examples/nursing",
    "/cv-examples/software-engineer",
    "/cv-examples/accounting",
    "/cv-examples/fresh-graduate",
    "/cv-examples/customer-service",
    "/cv-examples/digital-marketing",
  ];

  const pages = [
    "",
    "/builder",
    "/tools",
    "/graduates",
    "/articles",
    "/about",
    "/contact",
    ...professions,
  ];

  return [
    ...pages.map((p) => ({
      url: `${SITE.url}${p}`,
      lastModified: new Date(),
    })),
    ...ARTICLES.map((a) => ({
      url: `${SITE.url}/articles/${a.slug}`,
      lastModified: new Date(),
    })),
  ];
}
