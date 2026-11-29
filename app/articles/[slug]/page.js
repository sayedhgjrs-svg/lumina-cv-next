"use client";
import Link from "next/link";
import {useParams} from "next/navigation";
import {useLang} from "@/components/Providers";
import {ARTICLES} from "@/lib/articles";
export default function Article(){
  const {slug}=useParams();const {lang,L}=useLang();const i=lang==="ar"?0:1;
  const a=ARTICLES.find(x=>x.slug===slug);
  if(!a) return <p>{L("المقال غير موجود.","Article not found.")}</p>;
  return <article className="glass p-8 max-w-3xl mx-auto"><h1 className="text-3xl font-extrabold mb-5">{a.title[i]}</h1>
    {a.body.map((p,k)=><p key={k} className="mb-4 leading-relaxed">{p[i]}</p>)}
    <Link href="/builder" className="btn mt-4">{L("ابنِ سيرتك الآن","Build your CV now")}</Link></article>;
}
