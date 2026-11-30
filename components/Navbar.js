"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Languages, Sun, Moon } from "lucide-react";
import { useLang } from "./Providers";

export default function Navbar() {
  const { L, lang, setLang, theme, toggleTheme } = useLang();
  const [o, setO] = useState(false);

  const links = [
    ["/", L("الرئيسية", "Home")],
    ["/builder", L("منشئ السيرة", "CV Builder")],
    ["/builder#templates", L("القوالب", "Templates")],
    ["/tools", L("أدوات التوظيف", "Career Tools")],
    ["/graduates", L("ركن حديثي التخرج", "Grads Corner")],
    ["/articles", L("المقالات", "Articles")],
    ["/#how", L("كيف يعمل", "How it works")],
    ["/contact", L("تواصل معنا", "Contact")]
  ];

  return (
    <header className="sticky top-0 z-50 glass rounded-none border-x-0 border-t-0 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between gap-2">
        
        {/* الشعار */}
        <Link href="/" className="text-lg sm:text-xl font-extrabold grad-text shrink-0 flex items-center gap-1">
          <span>Lumina CV</span>
          <span>✨</span>
        </Link>

        {/* روابط الشاشات الكبيرة */}
        <nav className="hidden lg:flex items-center gap-5 text-sm font-medium">
          {links.map(([h, l]) => (
            <Link key={h} href={h} className="hover:text-cyan2 transition-colors whitespace-nowrap">
              {l}
            </Link>
          ))}
        </nav>

        {/* أزرار التحكم (اللغة، المظهر، القائمة) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            onClick={() => {
              setLang(lang === "ar" ? "en" : "ar");
              setO(false);
            }}
            className="glass h-9 px-2.5 sm:px-3 text-xs sm:text-sm font-medium flex items-center gap-1.5 hover:border-cyan2 transition-colors"
          >
            <Languages size={15} className="text-cyan2 shrink-0" />
            <span>{lang === "ar" ? "English" : "عربي"}</span>
          </button>

          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="glass w-9 h-9 flex items-center justify-center hover:border-cyan2 transition-colors"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            onClick={() => setO(!o)}
            aria-label="Menu"
            className="lg:hidden glass w-9 h-9 flex items-center justify-center hover:border-cyan2 transition-colors"
          >
            {o ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* القائمة المنسدلة للموبايل */}
      {o && (
        <div className="lg:hidden px-4 pt-2 pb-4 border-t border-white/10 flex flex-col gap-1.5">
          {links.map(([h, l]) => (
            <Link
              key={h}
              href={h}
              onClick={() => setO(false)}
              className="py-2 px-3 rounded-lg text-sm font-medium hover:bg-white/5 hover:text-cyan2 transition-colors"
            >
              {l}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
