"use client";
import Link from "next/link";
import { FileText, Wrench, GraduationCap, Stamp } from "lucide-react";
import { useLang } from "@/components/Providers";

export default function Home() {
  const { L } = useLang();
  const steps = [
    [L("املأ بياناتك", "Fill your details"), L("اكتب بياناتك وشاهد المعاينة فوراً.", "Type your info and watch the live preview.")],
    [L("اختر القالب واللون", "Pick template & color"), L("3 قوالب بينها قالب لحديثي التخرج.", "3 templates incl. a fresh-grad one.")],
    [L("حمّل PDF", "Download PDF"), L("جاهزة للطباعة بجودة عالية.", "Print-ready quality.")]
  ];
  const feats = [
    [Stamp, L("العلامة المائية PDF", "PDF Watermark"), "/tools?tab=6&mode=watermark"],
    [FileText, L("منشئ السيرة", "CV Builder"), "/builder"],
    [Wrench, L("أدوات التوظيف", "Career Tools"), "/tools"],
    [GraduationCap, L("ركن حديثي التخرج", "Grads Corner"), "/graduates"]
  ];
  return (
    <>
      <section className="text-center py-16">
        <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight">
          {L("اصنع سيرتك الذاتية بشكل ", "Build a resume that ")}
          <span className="grad-text">{L("يلفت الانتباه", "gets noticed")}</span>
        </h1>
        <p className="mt-5 text-lg text-gray-300 max-w-2xl mx-auto">
          {L(
            "املأ بياناتك، اختر القالب واللون، وحمّل سيرة جاهزة للطباعة. ثنائية اللغة ومجانية بالكامل.",
            "Fill in your details, pick a template and color, and download a print-ready resume. Bilingual and free."
          )}
        </p>
        <div className="mt-8 flex gap-3 justify-center flex-wrap">
          <Link href="/builder" className="btn">{L("ابدأ الآن", "Get started")}</Link>
          <Link href="/builder#templates" className="btn">{L("تصفح القوالب", "Browse templates")}</Link>
          <Link href="/tools?tab=6&mode=watermark" className="btn">{L("علامة مائية PDF", "PDF Watermark")}</Link>
        </div>
      </section>
      <section className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
        {feats.map(([I, t, h]) => (
          <Link key={h} href={h} className="glass p-6 hover:border-cyan2">
            <I className="text-cyan2" />
            <h3 className="mt-3 font-bold">{t}</h3>
          </Link>
        ))}
      </section>
      <section id="how" className="mt-16">
        <h2 className="text-2xl font-bold mb-6 text-center">{L("كيف يعمل", "How it works")}</h2>
        <div className="grid md:grid-cols-3 gap-5">
          {steps.map(([t, d], i) => (
            <div key={i} className="glass p-6">
              <div className="text-3xl font-extrabold grad-text">{i + 1}</div>
              <h3 className="font-bold mt-2">{t}</h3>
              <p className="text-sm text-gray-400 mt-1">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
