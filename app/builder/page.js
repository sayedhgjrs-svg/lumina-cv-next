"use client";
import { useState, useRef } from "react";
import { Download, ChevronLeft, ChevronRight, Sparkles, Check, Maximize2, X, Eye } from "lucide-react";
import { useLang } from "@/components/Providers";

const init = { name: "", title: "", email: "", phone: "", summary: "", exp: "", edu: "", skills: "", projects: "", activities: "", volunteer: "", courses: "" };
const colors = ["#00B8A0", "#8B5CF6", "#F59E0B", "#EF4444", "#3B82F6", "#0F172A", "#EC4899"];
const lines = (s) => s.split("\n").map((x) => x.trim()).filter(Boolean);

export default function Builder() {
  const { L, lang } = useLang();
  const ar = lang === "ar";
  const [d, setD] = useState(init);
  const [ph, setPh] = useState("");
  const [mode, setMode] = useState("exp");
  const [tpl, setTpl] = useState(1);
  const [c, setC] = useState("#00B8A0");
  const [openModal, setOpenModal] = useState(false);
  const ref = useRef(null);

  const templates = [
    { id: 1, name: L("كلاسيكي ATS", "Classic ATS"), desc: L("رسمي ونظيف", "Clean & Formal") },
    { id: 2, name: L("بانر عصري", "Modern Banner"), desc: L("ترويسة ملونة", "Bold Header") },
    { id: 3, name: L("عمودين احترافي", "Pro Sidebar"), desc: L("تقسيم ذكي", "2-Column Split") },
    { id: 4, name: L("تنفيذي فاخر", "Executive"), desc: L("إطار قيادي", "Leadership Style") },
    { id: 5, name: L("خريجين وطلاب", "Fresh Grads"), desc: L("يبرز المشاريع", "Project Focus") },
    { id: 6, name: L("تقني ومهارات", "Tech Pills"), desc: L("بطاقات مهارات", "Modern Tech") },
    { id: 7, name: L("إبداعي ناعم", "Creative Tint"), desc: L("خلفية جانبية", "Soft Accent") },
    { id: 8, name: L("مكثف شامل", "Compact Pro"), desc: L("صفحة واحدة", "Dense Layout") }
  ];

  const sample = {
    name: L("أحمد محمود العلي", "Alex Morgan"),
    title: L("مطور واجهات أمامية وتجربة مستخدم", "Senior Frontend & UI Developer"),
    email: "alex.morgan@email.com",
    phone: "+20 100 123 4567",
    summary: L("متخصص بخبرة تزيد عن 4 سنوات في بناء تطبيقات الويب السريعة وتحسين تجربة المستخدم.", "Results-driven professional with 4+ years of experience building scalable web applications."),
    exp: L("مطور واجهات أول — شركة تقنية المستقبل (2023 - الآن)\nمطور ويب — استوديو الإبداع الرقمي (2021 - 2023)", "Senior Frontend Developer — Future Tech (2023 - Present)\nWeb Developer — Digital Studio (2021 - 2023)"),
    edu: L("بكالوريوس علوم الحاسب — جامعة القاهرة (2020)", "B.Sc. in Computer Science — Cairo University (2020)"),
    skills: "React, Next.js, Tailwind CSS, UI/UX, Git, TypeScript",
    projects: L("منصة Lumina CV لبناء السير الذاتية الذكية\nتطبيق إدارة المهام السحابي", "Lumina CV Smart Resume Builder\nCloud Team Task App"),
    activities: L("قائد فريق المطورين الطلابي بالجامعة", "Lead Organizer at University Tech Club"),
    volunteer: L("مدرب تطوعي في مبادرة تعليم البرمجة", "Volunteer Coding Mentor"),
    courses: L("شهادة تطوير الويب الاحترافية — Meta\nأساسيات تصميم تجربة المستخدم — Google", "Meta Front-End Certificate\nGoogle UX Design")
  };

  const hasData = Object.values(d).some((v) => v.trim() !== "");
  const v = hasData ? d : sample;

  const pickTpl = (id, idx) => {
    setTpl(id);
    ref.current?.children.item(idx)?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  };

  const secs = mode === "exp"
    ? [["summary", L("نبذة", "Summary")], ["exp", L("الخبرات", "Experience")], ["edu", L("التعليم", "Education")], ["skills", L("المهارات", "Skills")]]
    : [["summary", L("نبذة", "Summary")], ["edu", L("التعليم", "Education")], ["projects", L("مشاريع التخرج", "Projects")], ["activities", L("الأنشطة الطلابية", "Activities")], ["volunteer", L("العمل التطوعي", "Volunteering")], ["courses", L("الكورسات", "Courses")], ["skills", L("المهارات", "Skills")]];

  const download = () => {
    fetch("/api/sheets", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "cv", name: d.name, field: d.title, status: mode === "grad" ? "Fresh graduate" : "Experienced", email: d.email }) }).catch(() => {});
    window.print();
  };

  const renderSec = ([k, t], sm = false) => v[k] && (
    <section key={k} className={sm ? "mb-3" : "mb-4"}>
      <h3 className={`font-bold uppercase mb-1.5 ${sm ? "text-xs" : "text-sm"}`} style={{ color: tpl === 4 ? "#0f172a" : c, borderBottom: tpl === 6 ? "none" : `2px solid ${c}`, backgroundColor: tpl === 6 ? `${c}15` : "transparent", padding: tpl === 6 ? "3px 8px" : "0 0 2px 0", borderRadius: tpl === 6 ? "6px" : "0" }}>{t}</h3>
      {k === "summary" ? <p className={`${sm ? "text-xs" : "text-sm"} leading-relaxed`}>{v[k]}</p>
        : k === "skills" && (tpl === 6 || tpl === 3 || tpl === 7) ? <div className="flex flex-wrap gap-1.5 mt-1">{v.skills.split(/[,،\n]/).map((s) => s.trim()).filter(Boolean).map((sk, i) => <span key={i} className="text-xs px-2 py-0.5 rounded-md font-medium" style={{ backgroundColor: `${c}20`, color: "#1e293b" }}>{sk}</span>)}</div>
        : k === "skills" ? <p className={sm ? "text-xs" : "text-sm"}>{v[k]}</p>
        : <ul className={`${sm ? "text-xs" : "text-sm"} list-disc ps-5 space-y-0.5`}>{lines(v[k]).map((x, i) => <li key={i}>{x}</li>)}</ul>}
    </section>
  );

  const fld = (k, p, r) => r ? <textarea key={k} rows={r} className="inp" placeholder={p} value={d[k]} onChange={(e) => setD({ ...d, [k]: e.target.value })} /> : <input key={k} className="inp" placeholder={p} value={d[k]} onChange={(e) => setD({ ...d, [k]: e.target.value })} />;

  const twoCol = tpl === 3 || tpl === 7;
  const sideKeys = ["edu", "skills", "courses"];

  const sheet = (modal = false) => (
    <div id={modal ? undefined : "cv-preview"} dir={ar ? "rtl" : "ltr"} className={`relative bg-white text-slate-800 rounded-xl shadow-2xl w-full overflow-hidden transition-all ${twoCol ? "p-0" : tpl === 8 ? "p-6" : "p-8"}`} style={{ aspectRatio: "210 / 297", ...(tpl === 4 ? { borderTop: `10px solid ${c}`, borderBottom: `10px solid ${c}` } : {}) }}>
      {!hasData && <div className="print:hidden absolute bottom-3 inset-x-0 flex justify-center pointer-events-none z-20"><span className="bg-slate-900/80 text-white text-xs px-3 py-1 rounded-full shadow">{L("معاينة تجريبية — ابدأ الكتابة لتظهر بياناتك", "Sample Preview — Start typing your details")}</span></div>}
      {twoCol ? (
        <div className="grid grid-cols-3 h-full">
          <aside className="col-span-1 p-5 flex flex-col gap-4" style={{ backgroundColor: tpl === 3 ? c : `${c}15`, color: tpl === 3 ? "#fff" : "#1e293b" }}>
            {ph && <img src={ph} alt="" className="h-24 w-24 rounded-full object-cover mx-auto border-4 border-white shadow" />}
            <div className="text-center"><h1 className="text-xl font-extrabold">{v.name}</h1><p className="text-xs mt-1 font-semibold" style={tpl === 7 ? { color: c } : {}}>{v.title}</p></div>
            <div className={`text-xs space-y-1 border-y py-2.5 ${tpl === 3 ? "border-white/25" : "border-slate-300"}`}>{v.email && <p className="break-all">{v.email}</p>}{v.phone && <p>{v.phone}</p>}</div>
            <div style={tpl === 3 ? { color: "#fff" } : {}}>{secs.filter(([k]) => sideKeys.includes(k)).map((s) => renderSec(s, true))}</div>
          </aside>
          <div className="col-span-2 p-6 overflow-y-auto">{secs.filter(([k]) => !sideKeys.includes(k)).map((s) => renderSec(s, false))}</div>
        </div>
      ) : (
        <>
          {ph && <img src={ph} alt="" className="absolute top-6 end-6 h-24 w-24 rounded-full object-cover border-4 border-white shadow z-10" />}
          {tpl === 2 ? <header className="-m-8 mb-6 p-8 text-white" style={{ background: c }}><h1 className="text-3xl font-extrabold">{v.name}</h1><p className="text-white/90 font-medium">{v.title}</p><p className="text-sm text-white/80 mt-1">{[v.email, v.phone].filter(Boolean).join(" · ")}</p></header>
            : <header className="mb-5" style={tpl === 5 ? { borderInlineStart: `8px solid ${c}`, paddingInlineStart: 12 } : tpl === 4 ? { textAlign: "center", borderBottom: "1px solid #e2e8f0", paddingBottom: 14 } : {}}><h1 className="text-3xl font-extrabold" style={{ color: tpl === 1 ? "#0f172a" : c }}>{v.name}</h1><p className="font-semibold" style={{ color: c }}>{v.title}</p><p className="text-sm text-slate-500 mt-0.5">{[v.email, v.phone].filter(Boolean).join(" · ")}</p></header>}
          {secs.map((s) => renderSec(s, tpl === 8))}
        </>
      )}
    </div>
  );

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="glass p-5 space-y-4 print:hidden">
        <div className="flex gap-2">
          {[["exp", L("ذو خبرة", "Experienced")], ["grad", L("حديث تخرج / طالب", "Fresh grad / student")]].map(([m, t]) => (
            <button key={m} onClick={() => { setMode(m); if (m === "grad") setTpl(5); }} className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition ${mode === m ? "btn" : "glass"}`}>{t}</button>
          ))}
        </div>

        <div id="templates" className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold flex items-center gap-1.5"><Sparkles size={14} className="text-cyan2" />{L("اختر القالب", "Choose Template")}<span className="px-2 py-0.5 rounded-full bg-white/10 text-xs">{tpl}/8</span></span>
            <div className="flex gap-1">
              <button onClick={() => ref.current?.scrollBy({ left: ar ? 180 : -180, behavior: "smooth" })} className="glass p-1.5 rounded-lg">{ar ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}</button>
              <button onClick={() => ref.current?.scrollBy({ left: ar ? -180 : 180, behavior: "smooth" })} className="glass p-1.5 rounded-lg">{ar ? <ChevronLeft size={15} /> : <ChevronRight size={15} />}</button>
            </div>
          </div>

          <div ref={ref} className="flex gap-3 overflow-x-auto py-1 px-1 snap-x scroll-smooth no-scrollbar">
            {templates.map((t, idx) => (
