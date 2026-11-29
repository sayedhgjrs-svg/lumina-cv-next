"use client";
import Link from "next/link";
import {useState} from "react";
import {Menu,X,Languages,Sun,Moon} from "lucide-react";
import {useLang} from "./Providers";
export default function Navbar(){
  const {L,lang,setLang,theme,toggleTheme}=useLang();const [o,setO]=useState(false);
  const links=[["/",L("الرئيسية","Home")],["/builder",L("منشئ السيرة","CV Builder")],["/builder#templates",L("القوالب","Templates")],["/tools",L("أدوات التوظيف","Career Tools")],["/graduates",L("ركن حديثي التخرج","Grads Corner")],["/articles",L("المقالات","Articles")],["/#how",L("كيف يعمل","How it works")],["/contact",L("تواصل معنا","Contact")]];
  return <header className="sticky top-0 z-50 glass rounded-none border-x-0 border-t-0"><div className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
    <Link href="/" className="text-xl font-extrabold grad-text">Lumina CV ✨</Link>
    <nav className="hidden lg:flex gap-5 text-sm">{links.map(([h,l])=><Link key={h} href={h} className="hover:text-cyan2">{l}</Link>)}</nav>
    <div className="flex gap-2 items-center"><button onClick={()=>setLang(lang==="ar"?"en":"ar")} className="glass px-3 py-1.5 text-sm flex gap-1 items-center"><Languages size={14}/>{lang==="ar"?"English":"عربي"}</button>
    <button onClick={toggleTheme} aria-label="theme" className="glass p-2">{theme==="dark"?<Sun size={16}/>:<Moon size={16}/>}</button><button className="lg:hidden" onClick={()=>setO(!o)}>{o?<X/>:<Menu/>}</button></div></div>
    {o&&<div className="lg:hidden px-4 pb-3 flex flex-col gap-2">{links.map(([h,l])=><Link key={h} href={h} onClick={()=>setO(false)}>{l}</Link>)}</div>}</header>;
}
