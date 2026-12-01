"use client";
import { useState, useRef } from "react";
import { Download, ChevronLeft, ChevronRight, Sparkles, Check, Maximize2, X, Eye, QrCode, Target, Plus, Trash2 } from "lucide-react";
import { useLang } from "@/components/Providers";

const init = {
  name: "",
  title: "",
  email: "",
  phone: "",
  link: "",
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
const stopWords = new Set(["and", "the", "for", "with", "that", "this", "from", "have", "will", "your", "are", "you", "our", "work", "experience", "skills", "required", "preferred", "ability", "strong", "using", "into", "their", "more", "than", "also", "been", "being", "both", "each", "other", "such", "when", "where", "which", "while", "who", "whom", "whose", "why", "how", "all", "any", "can", "had", "has", "her", "him", "his", "its", "may", "not", "now", "out", "own", "she", "they", "was", "were", "what"]);

export default function Builder() {
  const { L, lang } = useLang();
  const ar = lang === "ar";
  const [d, setD] = useState(init);
  const [ph, setPh] = useState("");
  const [hideAvatar, setHideAvatar] = useState(false);
  const [mode, setMode] = useState("exp");
  const [tpl, setTpl] = useState(1);
  const [c, setC] = useState("#00B8A0");
  const [showQr, setShowQr] = useState(true);
  const [jdText, setJdText] = useState("");
  const [showJdBox, setShowJdBox] = useState(false);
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
    link: "https://linkedin.com",
    summary: L(
      "متخصص بخبرة تزيد عن 4 سنوات في بناء تطبيقات الويب السريعة والمتجاوبة وتحسين تجربة المستخدم ورفع كفاءة الأداء.",
      "Results-driven professional with 4+ years of experience building scalable web applications and intuitive user interfaces."
    ),
    exp: L(
      "مطور واجهات أول — شركة تقنية المستقبل (2023 - الآن)\nمطور ويب — استوديو الإبداع الرقمي (2021 - 2023)",
      "Senior Frontend Developer — Future Tech (2023 - Present)\nWeb Developer — Digital Studio (2021 - 2023)"
    ),
    edu: L("بكالوريوس علوم الحاسب — جامعة القاهرة (2020)", "B.Sc. in Computer Science — Cairo University (2020)"),
    skills: "React, Next.js, Tailwind CSS, UI/UX, Git, TypeScript",
    projects: L("منصة Lumina CV لبناء السير الذاتية الذكية\nتطبيق إدارة المهام السحابي", "Lumina CV Smart Resume Builder\nCloud Team Task App"),
    activities: L("قائد فريق المطورين الطلابي بالجامعة", "Lead Organizer at University Tech Club"),
    volunteer: L("مدرب تطوعي في مبادرة تعليم البرمجة", "Volunteer Coding Mentor"),
    courses: L("شهادة تطوير الويب الاحترافية — Meta\nأساسيات تصميم تجربة المستخدم — Google", "Meta Front-End Certificate\nGoogle UX Design")
  };

  const hasData = Object.values(d).some((val) => val.trim() !== "");
  const v = hasData ? d : sample;
  const activePhoto = hideAvatar ? "" : ph || (!hasData ? "/avatar.png" : "");

  // توليد رابط QR Code التفاعلي
  const qrPayload = v.link.trim()
    ? v.link.trim()
    : `BEGIN:VCARD\nVERSION:3.0\nFN:${v.name}\nTITLE:${v.title}\nTEL:${v.phone}\nEMAIL:${v.email}\nEND:VCARD`;
  const qrHex = c.replace("#", "");
  const qrUrl = `https://qrserver.com{qrHex}&bgcolor=ffffff&margin=4&data=${encodeURIComponent(qrPayload)}`;

  // حساب توافق الوصف الوظيفي JD Match
  const analyzeJD = () => {
    if (!jdText.trim()) return null;
    const rawWords = jdText
      .toLowerCase()
      .replace(/[^\w\u0600-\u06FF+#.-]+/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 2 && !stopWords.has(w));

    const uniqueKeywords = Array.from(new Set(rawWords)).slice(0, 24);
    if (uniqueKeywords.length === 0) return null;

    const cvCorpus = `${v.title} ${v.summary} ${v.exp} ${v.skills} ${v.projects} ${v.courses}`.toLowerCase();
    const matched = uniqueKeywords.filter((kw) => cvCorpus.includes(kw));
    const missing = uniqueKeywords.filter((kw) => !cvCorpus.includes(kw)).slice(0, 10);
    const score = Math.round((matched.length / uniqueKeywords.length) * 100);

    return { score, missing, matchedCount: matched.length, total: uniqueKeywords.length };
  };

  const jdResult = analyzeJD();

  const addKeywordToSkills = (kw) => {
    const current = d.skills.trim();
    const updated = current ? `${current}, ${kw}` : kw;
    setD({ ...d, skills: updated });
  };

  const pickTpl = (id, idx) => {
    setTpl(id);
    ref.current?.children.item(idx)?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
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
          ["projects", L("مشاريع التخرج", "Projects")],
          ["activities", L("الأنشطة الطلابية", "Activities")],
          ["volunteer", L("العمل التطوعي", "Volunteering")],
          ["courses", L("الكورسات", "Courses")],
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

  const renderSec = ([k, t], sm = false) =>
    v[k] && (
      <section key={k} className={sm ? "mb-3" : "mb-4"}>
        <h3
          className={`font-bold uppercase mb-1.5 ${sm ? "text-xs" : "text-sm"}`}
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
          <p className={`${sm ? "text-xs" : "text-sm"} leading-relaxed`}>{v[k]}</p>
        ) : k === "skills" && (tpl === 6 || tpl === 3 || tpl === 7) ? (
          <div className="flex flex-wrap gap-1.5 mt-1">
            {v.skills
              .split(/[,،\n]/)
              .map((s) => s.trim())
              .filter(Boolean)
              .map((sk, i) => (
                <span
                  key={i}
                  className="text-xs px-2 py-0.5 rounded-md font-medium"
                  style={{ backgroundColor: `${c}20`, color: "#1e293b" }}
                >
                  {sk}
                </span>
              ))}
          </div>
        ) : k === "skills" ? (
          <p className={sm ? "text-xs" : "text-sm"}>{v[k]}</p>
        ) : (
          <ul className={`${sm ? "text-xs" : "text-sm"} list-disc ps-5 space-y-0.5`}>
            {lines(v[k]).map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
        )}
      </section>
    );

  const fld = (k, p, r) =>
    r ? (
      <textarea
        key={k}
        rows={r}
        className="inp"
        placeholder={p}
        value={d[k]}
        onChange={(e) => setD({ ...d, [k]: e.target.value })}
      />
    ) : (
      <input
        key={k}
        className="inp"
        placeholder={p}
        value={d[k]}
        onChange={(e) => setD({ ...d, [k]: e.target.value })}
      />
    );

  const twoCol = tpl === 3 || tpl === 7;
  const sideKeys = ["edu", "skills", "courses"];

  const sheet = (modal = false) => (
    <div
      id={modal ? undefined : "cv-preview"}
      dir={ar ? "rtl" : "ltr"}
      className={`relative bg-white text-slate-800 rounded-xl shadow-2xl w-full overflow-hidden transition-all ${
        twoCol ? "p-0" : tpl === 8 ? "p-6" : "p-8"
      }`}
      style={{
        aspectRatio: "210 / 297",
        ...(tpl === 4 ? { borderTop: `10px solid ${c}`, borderBottom: `10px solid ${c}` } : {})
      }}
    >
      {!hasData && (
        <div className="print:hidden absolute bottom-3 inset-x-0 flex justify-center pointer-events-none z-20">
          <span className="bg-slate-900/80 text-white text-xs px-3 py-1 rounded-full shadow">
            {L("معاينة تجريبية — ابدأ الكتابة لتظهر بياناتك", "Sample Preview — Start typing your details")}
          </span>
        </div>
      )}

      {twoCol ? (
        <div className="grid grid-cols-3 h-full">
          <aside
            className="col-span-1 p-5 flex flex-col justify-between"
            style={{
              backgroundColor: tpl === 3 ? c : `${c}15`,
              color: tpl === 3 ? "#fff" : "#1e293b"
            }}
          >
              {activePhoto && (
                <img
                  src={activePhoto}
                  alt=""
                  className="h-24 w-24 rounded-full object-cover mx-auto border-4 border-white shadow bg-white"
                />
              )}
              <div className="text-center">
                <h1 className="text-xl font-extrabold">{v.name}</h1>
                <p className="text-xs mt-1 font-semibold" style={tpl === 7 ? { color: c } : {}}>
                  {v.title}
                </p>
              </div>
              <div className={`text-xs space-y-1 border-y py-2.5 ${tpl === 3 ? "border-white/25" : "border-slate-300"}`}>
                {v.email && <p className="break-all">{v.email}</p>}
                {v.phone && <p>{v.phone}</p>}
              </div>
              <div style={tpl === 3 ? { color: "#fff" } : {}}>
                {secs.filter(([k]) => sideKeys.includes(k)).map((s) => renderSec(s, true))}
              </div>
            </div>

            {showQr && (
              <div className="flex flex-col items-center pt-2">
                <img src={qrUrl} alt="QR" className="w-16 h-16 rounded-lg bg-white p-1 shadow" />
                <span className="text-[9px] mt-1 opacity-80">
                  {v.link ? L("امسح لزيارة الرابط", "Scan Portfolio") : L("امسح لحفظ الرقم", "Scan Contact")}
                </span>
              </div>
            )}
          </aside>
          <div className="col-span-2 p-6 overflow-y-auto">
            {secs.filter(([k]) => !sideKeys.includes(k)).map((s) => renderSec(s, false))}
          </div>
        </div>
      ) : (
        <>
          {activePhoto && (
            <img
              src={activePhoto}
              alt=""
              className="absolute top-6 end-6 h-24 w-24 rounded-full object-cover border-4 border-white shadow z-10 bg-white"
            />
          )}

          {tpl === 2 ? (
            <header className="-m-8 mb-6 p-8 text-white" style={{ background: c }}>
              <h1 className="text-3xl font-extrabold">{v.name}</h1>
              <p className="text-white/90 font-medium">{v.title}</p>
              <p className="text-sm text-white/80 mt-1">{[v.email, v.phone].filter(Boolean).join(" · ")}</p>
            </header>
          ) : (
            <header
              className="mb-5"
              style={
                tpl === 5
                  ? { borderInlineStart: `8px solid ${c}`, paddingInlineStart: 12 }
                  : tpl === 4
                  ? { textAlign: "center", borderBottom: "1px solid #e2e8f0", paddingBottom: 14 }
                  : {}
              }
            >
              <h1 className="text-3xl font-extrabold" style={{ color: tpl === 1 ? "#0f172a" : c }}>
                {v.name}
              </h1>
              <p className="font-semibold" style={{ color: c }}>
                {v.title}
              </p>
              <p className="text-sm text-slate-500 mt-0.5">{[v.email, v.phone].filter(Boolean).join(" · ")}</p>
            </header>
          )}

          {secs.map((s) => renderSec(s, tpl === 8))}

          {showQr && (
            <div className="absolute bottom-6 end-6 flex flex-col items-center bg-white/95 p-1.5 rounded-lg border border-slate-200 shadow-sm">
              <img src={qrUrl} alt="QR" className="w-16 h-16" />
              <span className="text-[9px] text-slate-500 mt-0.5 font-medium">
                {v.link ? L("الرابط الشخصي", "Portfolio / LinkedIn") : L("بيانات التواصل", "vCard Contact")}
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="glass p-5 space-y-4 print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-2">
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

          <button
            onClick={() => setShowJdBox(!showJdBox)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 border transition ${
              showJdBox ? "bg-cyan2/20 border-cyan2 text-cyan2" : "glass border-white/15 hover:border-cyan2"
            }`}
          >
            <Target size={14} />
            {L("فحص التوافق مع الوظيفة (JD)", "JD Match")}
          </button>
        </div>

        {showJdBox && (
          <div className="p-3.5 rounded-xl bg-white/5 border border-cyan2/40 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-cyan2 flex items-center gap-1.5">
                <Target size={14} />
                {L("الصق نص إعلان الوظيفة لمقارنته بسيرتك:", "Paste Job Description to check ATS match:")}
              </span>
              {jdText && (
                <button onClick={() => setJdText("")} className="text-xs opacity-70 hover:opacity-100">
                  {L("مسح", "Clear")}
                </button>
              )}
            </div>
            <textarea
              rows={3}
              className="inp text-xs"
              placeholder={L(
                "مثال: مطلوب مطور React و Next.js بخبرة في TypeScript و Tailwind CSS...",
                "Paste job requirements here (e.g. Looking for React, TypeScript, Tailwind CSS...)"
              )}
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
            />
            {jdResult && (
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>{L("نسبة التوافق مع الوظيفة:", "Match Score:")}</span>
                  <span
                    className={
                      jdResult.score >= 75
                        ? "text-emerald-400"
                        : jdResult.score >= 45
                        ? "text-amber-400"
                        : "text-rose-400"
                    }
                  >
                    {jdResult.score}% ({jdResult.matchedCount}/{jdResult.total})
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full transition-all duration-500 rounded-full"
                    style={{
                      width: `${jdResult.score}%`,
                      backgroundColor: jdResult.score >= 75 ? "#10b981" : jdResult.score >= 45 ? "#f59e0b" : "#f43f5e"
                    }}
                  />
                </div>
                {jdResult.missing.length > 0 && (
                  <div className="space-y-1">
                    <p className="text-[11px] opacity-80">
                      {L("كلمات مفتاحية ناقصة (اضغط لإضافتها لمهاراتك):", "Missing keywords (click + to add):")}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {jdResult.missing.map((kw, i) => (
                        <button
                          key={i}
                          onClick={() => addKeywordToSkills(kw)}
                          className="text-[11px] px-2 py-0.5 rounded-md bg-white/10 hover:bg-cyan2/20 hover:border-cyan2 border border-white/10 flex items-center gap-1 transition"
                        >
                          <Plus size={11} className="text-cyan2" />
                          <span>{kw}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        <div id="templates" className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold flex items-center gap-1.5">
              <Sparkles size={14} className="text-cyan2" />
              {L("اختر القالب", "Choose Template")}
              <span className="px-2 py-0.5 rounded-full bg-white/10 text-xs">{tpl}/8</span>
            </span>
            <div className="flex gap-1">
              <button
                onClick={() => ref.current?.scrollBy({ left: ar ? 180 : -180, behavior: "smooth" })}
                className="glass p-1.5 rounded-lg"
              >
                {ar ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
              </button>
              <button
                onClick={() => ref.current?.scrollBy({ left: ar ? -180 : 180, behavior: "smooth" })}
                className="glass p-1.5 rounded-lg"
              >
                {ar ? <ChevronLeft size={15} /> : <ChevronRight size={15} />}
              </button>
            </div>
          </div>
          <div ref={ref} className="flex gap-3 overflow-x-auto py-1 px-1 snap-x scroll-smooth no-scrollbar">
            {templates.map((t, idx) => (
              <button key={t.id} onClick={() => pickTpl(t.id, idx)} className={`snap-center shrink-0 w-36 p-2.5 rounded-2xl text-start transition border ${tpl === t.id ? "bg-white/15 border-cyan2 scale-105 shadow-lg" : "glass border-white/10 opacity-75 hover:opacity-100"}`}>
                <div className="h-14 w-full bg-white rounded-xl p-1.5 mb-2 flex flex-col justify-between overflow-hidden relative" style={t.id === 4 ? { borderTop: `3px solid ${c}`, borderBottom: `3px solid ${c}` } : {}}>
                  {t.id === 2 && <div className="h-3 w-full rounded-sm" style={{ background: c }} />}
                  {(t.id === 3 || t.id === 7) ? <div className="grid grid-cols-3 gap-1 h-full"><div className="col-span-1 rounded-sm" style={{ background: t.id === 3 ? c : `${c}30` }} /><div className="col-span-2 space-y-1"><div className="h-1.5 w-3/4 bg-slate-300 rounded" /><div className="h-1 w-full bg-slate-200 rounded" /></div></div>
                    : <div className="space-y-1"><div className="h-2 w-1/2 rounded" style={{ background: c }} /><div className="h-1 w-full bg-slate-200 rounded" /><div className="h-1 w-4/5 bg-slate-200 rounded" /></div>}
                  {tpl === t.id && <span className="absolute bottom-1 end-1 w-4 h-4 rounded-full text-white flex items-center justify-center" style={{ background: c }}><Check size={10} /></span>}
                </div>
                <p className="text-xs font-bold truncate">{t.name}</p>
                <p className="text-xs opacity-70 truncate">{t.desc}</p>
              </button>
            ))}
          </div>

          <div className="flex justify-center gap-1.5">
            {templates.map((t, idx) => <button key={t.id} onClick={() => pickTpl(t.id, idx)} className={`h-1.5 rounded-full transition-all ${tpl === t.id ? "w-5 bg-cyan2" : "w-1.5 bg-white/25"}`} />)}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10">
            <div className="flex items-center gap-2">
              <span className="text-xs opacity-75">{L("اللون:", "Color:")}</span>
              {colors.map((x) => <button key={x} onClick={() => setC(x)} style={{ background: x }} className={`h-6 w-6 rounded-full transition ${c === x ? "ring-2 ring-white scale-110" : "opacity-80"}`} />)}
            </div>
            <button onClick={() => setShowQr(!showQr)} className={`px-2.5 py-1 rounded-lg text-xs font-medium flex items-center gap-1.5 border transition ${showQr ? "border-cyan2 bg-cyan2/15 text-cyan2" : "glass border-white/15 opacity-70"}`}>
              <QrCode size={14} />
              <span>{showQr ? L("QR مفعّل", "QR On") : L("إضافة QR", "Add QR")}</span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <label className="btn cursor-pointer w-fit text-sm">
            {L("رفع صورة شخصية", "Upload photo")}
            <input type="file" accept="image/*" hidden onChange={(e) => { const f = e.target.files?.item(0); if (!f) return; const r = new FileReader(); r.onload = () => { setPh(String(r.result)); setHideAvatar(false); }; r.readAsDataURL(f); }} />
          </label>
          {activePhoto && (
            <button onClick={() => { setPh(""); setHideAvatar(true); }} className="glass px-3 py-2 rounded-lg text-xs text-rose-400 hover:border-rose-400 flex items-center gap-1">
              <Trash2 size={14} />
              {L("إزالة الصورة", "Remove")}
            </button>
          )}
        </div>

        {fld("name", L("الاسم الكامل", "Full name"))}
        {fld("title", L("المسمى الوظيفي / التخصص", "Title / field"))}
        <div className="grid grid-cols-2 gap-2">
          {fld("email", L("البريد الإلكتروني", "Email"))}
          {fld("phone", L("رقم الهاتف", "Phone"))}
        </div>
        {fld("link", L("رابط LinkedIn أو معرض الأعمال (يُحوّل تلقائياً إلى QR)", "LinkedIn / Portfolio URL (Auto QR)"))}
        {secs.map(([k, t]) => fld(k, t + (k === "summary" || k === "skills" ? "" : ` (${L("سطر لكل بند", "one item per line")})`), k === "skills" ? 2 : 3))}
        <button onClick={download} className="btn w-full justify-center"><Download size={16} />{L("تحميل السيرة الذاتية PDF", "Download PDF")}</button>
      </div>

      <div className="lg:sticky lg:top-20 lg:self-start space-y-2">
        <div className="flex items-center justify-between print:hidden px-1">
          <span className="text-xs font-bold flex items-center gap-1.5 opacity-80"><Eye size={14} className="text-cyan2" />{L("معاينة مباشرة", "Live Preview")}</span>
          <button onClick={() => setOpenModal(true)} className="glass px-2.5 py-1 rounded-lg text-xs font-medium flex items-center gap-1.5 hover:border-cyan2"><Maximize2 size={13} />{L("تكبير المعاينة", "Full Screen")}</button>
        </div>
        {sheet(false)}
      </div>

      {openModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md p-4 overflow-y-auto flex flex-col items-center print:hidden">
          <div className="w-full max-w-2xl flex items-center justify-between mb-3 sticky top-0 z-30 bg-slate-900/90 px-4 py-2.5 rounded-xl border border-white/10">
            <span className="text-sm font-bold text-white">{templates.find((t) => t.id === tpl)?.name}</span>
            <div className="flex items-center gap-2">
              <button onClick={download} className="btn py-1.5 px-3 text-xs"><Download size={14} />{L("تحميل PDF", "Download PDF")}</button>
              <button onClick={() => setOpenModal(false)} className="p-1.5 rounded-lg bg-white/10 text-white"><X size={18} /></button>
            </div>
          </div>
          <div className="w-full max-w-2xl pb-8">{sheet(true)}</div>
        </div>
      )}
    </div>
  );
}

          
