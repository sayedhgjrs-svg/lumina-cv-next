"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { LayoutGrid, X, FileText, Image as ImageIcon, QrCode, CheckCircle, DollarSign, Calculator, Sparkles, Mail } from "lucide-react";
import { useLang } from "@/components/Providers";

export default function FloatingTools() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { L, lang } = useLang();
  const ar = lang === "ar";

  const quickTools = [
    { tab: 6, icon: FileText, label: L("استوديو PDF", "PDF Studio") },
    { tab: 7, icon: ImageIcon, label: L("ضغط الصور", "Compress Image") },
    { tab: 8, icon: QrCode, label: L("مولد QR", "QR Code") },
    { tab: 3, icon: CheckCircle, label: L("فاحص ATS", "ATS Checker") },
    { tab: 4, icon: DollarSign, label: L("محول العملات", "Currency") },
    { tab: 5, icon: Calculator, label: L("حاسبة الراتب", "Net Salary") },
    { tab: 0, icon: Sparkles, label: L("محول الجمل", "Enhancer") },
    { tab: 1, icon: Mail, label: L("رسالة التقديم", "Pitch") }
  ];

  const goTool = (tabIndex) => {
    setOpen(false);
    router.push(`/tools?tab=${tabIndex}`);
  };

  return (
    <div className={`fixed bottom-5 ${ar ? "left-5 items-start" : "right-5 items-end"} z-50 flex flex-col`}>
      <div className={`flex flex-col gap-2 mb-3 transition-all duration-300 ${open ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-6 pointer-events-none"}`}>
        {quickTools.map((t, idx) => (
          <button
            key={idx}
            onClick={() => goTool(t.tab)}
            title={t.label}
            className="group flex items-center gap-2.5 glass px-3.5 py-2 rounded-full shadow-xl hover:scale-105 hover:border-cyan2 transition-all duration-200 backdrop-blur-md"
            style={{ transitionDelay: open ? `${idx * 25}ms` : "0ms" }}
          >
            <t.icon size={16} className="text-cyan2 shrink-0" />
            <span className="text-xs font-bold whitespace-nowrap">{t.label}</span>
          </button>
        ))}
      </div>

      <button
        onClick={() => setOpen(!open)}
        aria-label="Quick Tools"
        className="px-4 py-3 rounded-full btn shadow-2xl flex items-center gap-2 font-extrabold text-sm transition-transform duration-300 hover:scale-105"
      >
        {open ? (
          <>
            <X size={18} />
            <span>{L("إغلاق", "Close")}</span>
          </>
        ) : (
          <>
            <LayoutGrid size={18} />
            <span>{L("الأدوات", "Tools")}</span>
          </>
        )}
      </button>
    </div>
  );
}
