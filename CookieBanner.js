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
      style={{
        position: "fixed",
        bottom: "18px",
        left: "18px",
        maxWidth: "340px",
        zIndex: 99999,
        backgroundColor: "#0f172a",
        border: "1px solid rgba(56, 189, 248, 0.45)",
        borderRadius: "14px",
        padding: "16px",
        boxShadow: "0 12px 32px rgba(0, 0, 0, 0.65)",
        color: "#f1f5f9"
      }}
    >
      <p style={{ fontSize: "13px", lineHeight: "1.6", margin: 0 }}>
        {L(
          "نستخدم ملفات تعريف الارتباط لتحسين تجربتك وتحليل الزيارات وعرض إعلانات مخصصة. راجع ",
          "We use cookies to improve your experience, analyze traffic, and serve personalized ads. Read our "
        )}
        <Link href="/cookies" style={{ color: "#38bdf8", textDecoration: "underline", fontWeight: "bold" }}>
          {L("سياسة الكوكيز", "Cookie Policy")}
        </Link>
        .
      </p>
      <div style={{ marginTop: "12px", display: "flex", gap: "8px", justifyContent: "flex-end" }}>
        <button
          onClick={() => handleChoice("rejected")}
          style={{
            padding: "6px 12px",
            fontSize: "12px",
            borderRadius: "8px",
            border: "1px solid rgba(255,255,255,0.25)",
            background: "transparent",
            color: "#cbd5e1",
            cursor: "pointer"
          }}
        >
          {L("رفض", "Decline")}
        </button>
        <button
          onClick={() => handleChoice("accepted")}
          className="btn"
          style={{ padding: "6px 16px", fontSize: "12px", cursor: "pointer" }}
        >
          {L("موافق", "Accept")}
        </button>
      </div>
    </div>
  );
}
