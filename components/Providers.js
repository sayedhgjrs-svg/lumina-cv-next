"use client";
import {createContext,useContext,useEffect,useState} from "react";
const Ctx=createContext({lang:"ar",L:(a)=>a,setLang:()=>{},theme:"dark",toggleTheme:()=>{}});
export const useLang=()=>useContext(Ctx);
export default function Providers({children}){
  const [lang,setLang]=useState("ar");const [theme,setTheme]=useState("dark");
  useEffect(()=>{try{const t=localStorage.getItem("lumina-theme");if(t)setTheme(t);}catch{}},[]);
  useEffect(()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem("lumina-theme",theme);}catch{}},[theme]);
  useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";},[lang]);
  return <Ctx.Provider value={{lang,setLang,theme,toggleTheme:()=>setTheme(theme==="dark"?"light":"dark"),L:(ar,en)=>lang==="ar"?ar:en}}>{children}</Ctx.Provider>;
}
