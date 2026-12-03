"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useLang } from "@/components/Providers";

export default function CookieBanner() {
  const { L } = useLang();
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lumina_cookie_consent");
      if (!saved) setShow(true);
    } catch {
      setShow(true);
    }
  }, []);

  const handleChoice = (val) => {
    try {
      localStorage.setItem("lumina_cookie_consent", val);
    } catch {}
    setShow(false);
  };

  if (!show) return null;

  return (
    <div
      style={{ zIndex: 9999 }}
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:left-6 sm:max-w-sm glass p-4 shadow-2xl border border-cyan2/40 bg-slate-900/95 backdrop-blur-md"
    >
      <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
        {L(
          "نستخدم ملفات تعريف الارتباط لتحسين تجربتك وتحليل الزيارات وعرض إعلانات مخصصة. راجع ",
          "We use cookies to improve your experience, analyze traffic, and serve personalized ads. Read our "
        )}
        <Link href="/cookies" className="text-cyan2 underline font-semibold">
          {L("سياسة الكوكيز", "Cookie Policy")}
        </Link>
        .
      </p>
      <div className="mt-3 flex gap-2 justify-end">
        <button
          onClick={() => handleChoice("rejected")}
          className="px-3 py-1.5 text-xs rounded-lg border border-white/20 text-gray-300 hover:bg-white/10 cursor-pointer"
        >
          {L("رفض", "Decline")}
        </button>
        <button
          onClick={() => handleChoice("accepted")}
          className="btn !py-1.5 !px-4 !text-xs cursor-pointer"
        >
          {L("موافق", "Accept")}
        </button>
      </div>
    </div>
  );
}
