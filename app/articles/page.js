"use client";
import Link from "next/link";
import {useLang} from "@/components/Providers";
import {ARTICLES} from "@/lib/articles";
export default function Articles(){
  const {lang,L}=useLang();const i=lang==="ar"?0:1;
  return <div><h1 className="text-3xl font-extrabold mb-6">{L("المقالات","Articles")}</h1><div className="grid md:grid-cols-3 gap-5">
    {ARTICLES.map(a=><Link key={a.slug} href={`/articles/${a.slug}`} className="glass p-6 hover:border-cyan2 block"><h2 className="font-bold text-lg">{a.title[i]}</h2><p className="text-sm text-gray-400 mt-2">{a.desc[i]}</p><span className="text-cyan2 text-sm mt-3 inline-block">{L("اقرأ المقال","Read article")}</span></Link>)}</div></div>;
}
