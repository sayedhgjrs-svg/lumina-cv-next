"use client";
import { createContext, useContext, useEffect, useState } from "react";

const Ctx = createContext({
  lang: "en",
  L: (ar, en) => en || ar,
  setLang: () => {},
  theme: "dark",
  toggleTheme: () => {},
});

export const useLang = () => useContext(Ctx);

export default function Providers({ children }) {
  // الإنجليزية هي اللغة الافتراضية للسيرفر والمنصات الأجنبية
  const [lang, setLangState] = useState("en");
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    try {
      const t = localStorage.getItem("lumina-theme");
      if (t) setTheme(t);
    } catch {}
  }, []);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get("lang");
      if (urlLang === "en" || urlLang === "ar") {
        setLangState(urlLang);
        localStorage.setItem("lumina-lang", urlLang);
        return;
      }

      const savedLang = localStorage.getItem("lumina-lang");
      if (savedLang === "en" || savedLang === "ar") {
        setLangState(savedLang);
        return;
      }

      const browserLang = navigator.language || "";
      if (browserLang.toLowerCase().startsWith("ar")) {
        setLangState("ar");
      } else {
        setLangState("en");
      }
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("lumina-theme", theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = (newLang) => {
    setLangState(newLang);
    try {
      localStorage.setItem("lumina-lang", newLang);
      // تحديث الرابط في شريط العنوان تلقائيًا لسهولة المشاركة
      const url = new URL(window.location.href);
      if (newLang === "ar") {
        url.searchParams.set("lang", "ar");
      } else {
        url.searchParams.delete("lang");
      }
      window.history.pushState({}, "", url.toString());
    } catch {}
  };

  return (
    <Ctx.Provider
      value={{
        lang,
        setLang,
        theme,
        toggleTheme: () => setTheme(theme === "dark" ? "light" : "dark"),
        L: (ar, en) => (lang === "ar" ? ar : en),
      }}
    >
      {children}
    </Ctx.Provider>
  );
}
