"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Wrench, X, FileText, Image as ImageIcon, QrCode, CheckCircle, DollarSign, Calculator, Sparkles, Mail } from "lucide-react";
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
    <div className={`fixed bottom-6 ${ar ? "left-6" : "right-6"} z-50 flex flex-col items-center`}>
      <div className={`flex flex-col gap-2.5 mb-3 transition-all duration-300 ${open ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-6 pointer-events-none"}`}>
        {quickTools.map((t, idx) => (
          <button
            key={idx}
            onClick={() => goTool(t.tab)}
            title={t.label}
            className="group flex items-center gap-2 glass px-3 py-2 rounded-full shadow-lg hover:scale-105 hover:border-cyan2 transition-all duration-200"
            style={{ transitionDelay: open ? `${idx * 30}ms` : "0ms" }}
          >
            <t.icon size={16} className="text-cyan2 shrink-0" />
            <span className="text-xs font-bold whitespace-nowrap">{t.label}</span>
          </button>
        ))}
      </div>

      <button
        onClick={() => setOpen(!open)}
        aria-label="Quick Tools"
        className={`w-14 h-14 rounded-full btn shadow-2xl flex items-center justify-center transition-transform duration-300 ${open ? "rotate-90" : "hover:scale-110"}`}
      >
        {open ? <X size={24} /> : <Wrench size={24} />}
      </button>
    </div>
  );
}
