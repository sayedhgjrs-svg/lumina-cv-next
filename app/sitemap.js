import {SITE} from "@/lib/config";
import {ARTICLES} from "@/lib/articles";
export default function sitemap(){
  const pages=["","/builder","/tools","/graduates","/articles","/about","/contact","/privacy","/terms","/cookies","/disclaimer"].map(p=>({url:SITE+p}));
  return [...pages,...ARTICLES.map(a=>({url:`${SITE}/articles/${a.slug}`}))];
}
