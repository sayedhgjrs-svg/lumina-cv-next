"use client";
import Link from "next/link";
import {useLang} from "./Providers";
import {EMAIL} from "@/lib/config";
export default function Footer(){
  const {L}=useLang();
  return <footer className="mt-16 border-t border-white/10 py-6 text-center text-sm text-gray-400"><div className="flex gap-5 justify-center flex-wrap mb-2">
    {[["/about",L("عنّا","About")],["/articles",L("المقالات","Articles")],["/privacy",L("الخصوصية","Privacy")],["/terms",L("الشروط","Terms")],["/cookies",L("الكوكيز","Cookies")],["/disclaimer",L("إخلاء المسؤولية","Disclaimer")],["/contact",L("تواصل معنا","Contact")]].map(([h,t])=><Link key={h} href={h} className="hover:text-cyan2">{t}</Link>)}</div>
    <a href={`mailto:${EMAIL}`} className="hover:text-cyan2">{EMAIL}</a><div>© {new Date().getFullYear()} Lumina CV</div></footer>;
}
