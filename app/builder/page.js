"use client";
import { useState, useRef } from "react";
import { Download, ChevronLeft, ChevronRight, Sparkles, Check } from "lucide-react";
import { useLang } from "@/components/Providers";

const init = {
  name: "",
  title: "",
  email: "",
  phone: "",
  summary: "",
  exp: "",
  edu: "",
  skills: "",
  projects: "",
  activities: "",
  volunteer: "",
  courses: ""
};

const colors = ["#00B8A0", "#8B5CF6", "#F59E0B", "#EF4444", "#3B82F6", "#0F172A", "#EC4899"];
const lines = (s) => s.split("\n").map((x) => x.trim()).filter(Boolean);

export default function Builder() {
  const { L, lang } = useLang();
  const ar = lang === "ar";
  const [d, setD] = useState(init);
  const [ph, setPh] = useState("");
  const [mode, setMode] = useState("exp");
  const [tpl, setTpl] = useState(1);
  const [c, setC] = useState(colors[0]);
  const carouselRef = useRef(null);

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

  const scrollCarousel = (dir) => {
    if (!carouselRef.current) return;
    const step = ar ? -dir * 180 : dir * 180;
    carouselRef.current.scrollBy({ left: step, behavior: "smooth" });
  };

  const secs =
    mode === "exp"
      ? [
          ["summary", L("نبذة", "Summary")],
          ["exp", L("الخبرات", "Experience")],
          ["edu", L("التعليم", "Education")],
          ["skills", L("المهارات", "Skills")]
        ]
      : [
          ["summary", L("نبذة", "Summary")],
          ["edu", L("التعليم", "Education")],
          ["projects", L("مشاريع التخرج", "Graduation projects")],
          ["activities", L("الأنشطة الطلابية", "Student activities")],
          ["volunteer", L("العمل التطوعي", "Volunteering")],
          ["courses", L("الكورسات التدريبية", "Training courses")],
          ["skills", L("المهارات", "Skills")]
        ];

  const download = () => {
    fetch("/api/sheets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "cv",
        name: d.name,
        field: d.title,
        status: mode === "grad" ? "Fresh graduate" : "Experienced",
        email: d.email
      })
    }).catch(() => {});
    window.print();
  };

  const skillList = d.skills
    .split(/[,،\n]/)
    .map((s) => s.trim())
    .filter(Boolean);

  const renderSection = ([k, t], compact = false) => {
    if (!d[k]) return null;
    return (
      <section key={k} className={compact ? "mb-3" : "mb-4"}>
        <h3
          className={`font-bold uppercase mb-1.5 ${compact ? "text-xs" : "text-sm"}`}
          style={{
            color: tpl === 4 ? "#0f172a" : c,
            borderBottom: tpl === 6 ? "none" : `2px solid ${c}`,
            backgroundColor: tpl === 6 ? `${c}15` : "transparent",
            padding: tpl === 6 ? "3px 8px" : "0 0 2px 0",
            borderRadius: tpl === 6 ? "6px" : "0"
          }}
        >
          {t}
        </h3>
        {k === "summary" ? (
          <p className={`${compact ? "text-xs" : "text-sm"} leading-relaxed`}>{d[k]}</p>
        ) : k === "skills" && (tpl === 6 || tpl === 3 || tpl === 7) ? (
          <div className="flex flex-wrap gap-1.5 mt-1">
            {skillList.map((sk, idx) => (
              <span
                key={idx}
                className="text-xs px-2 py-0.5 rounded-md font-medium"
                style={{ backgroundColor: `${c}20`, color: "#1e293b" }}
              >
                {sk}
              </span>
            ))}
          </div>
        ) : k === "skills" ? (
          <p className={compact ? "text-xs" : "text-sm"}>{d[k]}</p>
        ) : (
          <ul className={`${compact ? "text-xs" : "text-sm"} list-disc ps-5 space-y-0.5`}>
            {lines(d[k]).map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
        )}
      </section>
    );
  };

  const fld = (k, placeholder, rows) =>
    rows ? (
      <textarea
        key={k}
        rows={rows}
        className="inp"
        placeholder={placeholder}
        value={d[k]}
        onChange={(e) => setD({ ...d, [k]: e.target.value })}
      />
    ) : (
      <input
        key={k}
        className="inp"
        placeholder={placeholder}
        value={d[k]}
        onChange={(e) => setD({ ...d, [k]: e.target.value })}
      />
    );

  const isTwoCol = tpl === 3 || tpl === 7;
  const sideKeys = ["edu", "skills", "courses"];
  const mainSecs = secs.filter(([k]) => !sideKeys.includes(k));
  const sideSecs = secs.filter(([k]) => sideKeys.includes(k));

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Control Panel */}
      <div className="glass p-5 space-y-4 print:hidden">
        <div className="flex gap-2">
          {[
            ["exp", L("ذو خبرة", "Experienced")],
            ["grad", L("حديث تخرج / طالب", "Fresh grad / student")]
          ].map(([m, t]) => (
            <button
              key={m}
              onClick={() => {
                setMode(m);
                if (m === "grad") setTpl(5);
              }}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition ${mode === m ? "btn" : "glass"}`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Interactive Smooth Template Carousel */}
        <div id="templates" className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold flex items-center gap-1 opacity-90">
              <Sparkles size={14} className="text-cyan2" />
              {L("اختر القالب (اسحب للتنقل بين 8 قوالب)", "Choose Template (Scroll 8 designs)")}
            </span>
            <div className="flex gap-1">
              <button onClick={() => scrollCarousel(-1)} className="glass p-1 rounded-md hover:border-cyan2">
                {ar ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
              </button>
              <button onClick={() => scrollCarousel(1)} className="glass p-1 rounded-md hover:border-cyan2">
                {ar ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex gap-2.5 overflow-x-auto pb-2 snap-x scroll-smooth no-scrollbar"
          >
            {templates.map((t) => {
              const active = tpl === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setTpl(t.id)}
                  className={`snap-center shrink-0 w-36 p-2.5 rounded-xl text-start transition-all duration-300 border ${
                    active
                      ? "bg-white/15 border-cyan2 scale-[1.03] shadow-lg"
                      : "glass border-white/10 opacity-75 hover:opacity-100"
                  }`}
                >
                  {/* Mini Visual Skeleton Preview */}
                  <div className="h-14 w-full bg-white rounded-md p-1.5 mb-2 flex flex-col gap-1 overflow-hidden relative">
                    {t.id === 2 && <div className="h-3 w-full rounded-xs" style={{ background: c }} />}
                    {(t.id === 3 || t.id === 7) ? (
                      <div className="grid grid-cols-3 gap-1 h-full">
                        <div className="col-span-1 rounded-xs h-full" style={{ background: t.id === 3 ? c : `${c}30` }} />
                        <div className="col-span-2 space-y-1 pt-0.5">
                          <div className="h-1.5 w-3/4 bg-slate-300 rounded" />
                          <div className="h-1 w-full bg-slate-200 rounded" />
                          <div className="h-1 w-5/6 bg-slate-200 rounded" />
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="h-2 w-1/2 rounded" style={{ background: c }} />
                        <div className="h-1 w-full bg-slate-200 rounded" />
                        <div className="h-1 w-4/5 bg-slate-200 rounded" />
                        <div className="h-1 w-2/3 bg-slate-200 rounded" />
                      </>
                    )}
                    {active && (
                      <span
                        className="absolute bottom-1 end-1 w-4 h-4 rounded-full text-white flex items-center justify-center"
                        style={{ background: c }}
                      >
                        <Check size={10} />
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-bold truncate">{t.name}</p>
                  <p className="text-[10px] opacity-70 truncate">{t.desc}</p>
                </button>
              );
            })}
          </div>

          {/* Color Palette */}
          <div className="flex items-center gap-2 pt-1">
            <span className="text-xs opacity-75">{L("اللون:", "Color:")}</span>
            {colors.map((x) => (
              <button
                key={x}
                onClick={() => setC(x)}
                style={{ background: x }}
                className={`h-6 w-6 rounded-full transition-transform ${c === x ? "ring-2 ring-white scale-110" : "opacity-80 hover:opacity-100"}`}
              />
            ))}
          </div>
        </div>

