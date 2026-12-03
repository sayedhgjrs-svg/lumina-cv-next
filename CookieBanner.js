
"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useLang } from "@/components/Providers";

export default function CookieBanner() {
  const { L } = useLang();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("lumina_cookie_consent");
    if (!saved) setShow(true);
  }, []);

  const handleChoice = (val) => {
    localStorage.setItem("lumina_cookie_consent", val);
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-50 glass p-4 shadow-2xl border border-white/15">
      <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
        {L(
          "نستخدم ملفات تعريف الارتباط لتحسين تجربتك وتحليل الزيارات وعرض إعلانات مخصصة. راجع ",
          "We use cookies to improve your experience, analyze traffic, and serve personalized ads. Read our "
        )}
        <Link href="/cookies" className="text-cyan2 underline">
          {L("سياسة الكوكيز", "Cookie Policy")}
        </Link>
        .
      </p>
      <div className="mt-3 flex gap-2 justify-end">
        <button
          onClick={() => handleChoice("rejected")}
          className="px-3 py-1.5 text-xs rounded-lg border border-white/20 text-gray-300 hover:bg-white/10"
        >
          {L("رفض", "Decline")}
        </button>
        <button
          onClick={() => handleChoice("accepted")}
          className="btn !py-1.5 !px-4 !text-xs"
        >
          {L("موافق", "Accept")}
        </button>
      </div>
    </div>
  );
}
