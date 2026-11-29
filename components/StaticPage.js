"use client";
import {useLang} from "./Providers";
import {EMAIL} from "@/lib/config";
export default function StaticPage({title,sections}){
  const {lang,L}=useLang();const i=lang==="ar"?0:1;
  return <div className="glass p-8 max-w-3xl mx-auto"><h1 className="text-3xl font-extrabold mb-2">{title[i]}</h1><p className="text-xs text-gray-400 mb-6">{L("آخر تحديث: نوفمبر 2026","Last updated: November 2026")}</p>
    {sections.map((s,k)=><div key={k} className="mb-5"><h2 className="font-bold text-lg grad-text">{s[0][i]}</h2><p className="text-sm mt-1 leading-relaxed">{s[1][i]}</p></div>)}
    <p className="text-sm mt-6">{L("للاستفسار:","Questions:")} <a className="text-cyan2" href={`mailto:${EMAIL}`}>{EMAIL}</a></p></div>;
}
