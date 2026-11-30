"use client";
import { useState, useEffect } from "react";
import { Copy, ArrowLeftRight, Download, FileText, Image as ImageIcon, Layers, Scissors, RotateCw } from "lucide-react";
import { useLang } from "@/components/Providers";
import { PDFDocument, degrees } from "pdf-lib";
import QRCode from "qrcode";

const verbs = [
  [/كاشير|cashier/i, "Processed 100+ daily transactions with 99% accuracy", "أنجزت أكثر من 100 معاملة يومياً بدقة 99%"],
  [/عملاء|customer/i, "Resolved customer inquiries, raising satisfaction by 20%", "حللت استفسارات العملاء ورفعت رضاهم بنسبة 20%"],
  [/مبيعات|sales/i, "Drove sales growth of 15% through proactive follow-up", "ساهمت في زيادة المبيعات 15% بمتابعة استباقية"]
];

const CURR = ["USD", "SAR", "AED", "EGP", "KWD", "QAR", "EUR", "GBP"];
const DEF_RATES = { USD: 1, SAR: 3.75, AED: 3.67, EGP: 50.5, KWD: 0.31, QAR: 3.64, EUR: 0.92, GBP: 0.79 };

export default function Tools() {
  const { L, lang } = useLang();
  const ar = lang === "ar";
  const [tab, setTab] = useState(0);
  const [a, setA] = useState({});
  const set = (k, v) => setA((p) => ({ ...p, [k]: v }));
  const copy = (t) => navigator.clipboard?.writeText(t);

  const [amt, setAmt] = useState("1000");
  const [c1, setC1] = useState("USD");
  const [c2, setC2] = useState("SAR");
  const [rates, setRates] = useState(DEF_RATES);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("tab");
    if (p !== null && !isNaN(Number(p))) setTab(Number(p));
    fetch("https://er-api.com").then((r) => r.json()).then((d) => d?.rates && setRates(d.rates)).catch(() => {});
  }, []);

  const conv = rates[c1] && rates[c2] ? (((parseFloat(amt) || 0) / rates[c1]) * rates[c2]).toFixed(2) : "0";
  const [gross, setGross] = useState("10000");
  const [tax, setTax] = useState("10");
  const [ins, setIns] = useState("5");
  const g = parseFloat(gross) || 0;
  const netM = Math.max(0, g - g * (((parseFloat(tax) || 0) + (parseFloat(ins) || 0)) / 100));

  const [pdfMode, setPdfMode] = useState("merge");
  const [pdfFiles, setPdfFiles] = useState([]);
  const [pdfPages, setPdfPages] = useState("1");
  const [pdfRot, setPdfRot] = useState(90);
  const [pdfBusy, setPdfBusy] = useState(false);
  const [pdfMsg, setPdfMsg] = useState("");

  const [imgFile, setImgFile] = useState(null);
  const [imgQual, setImgQual] = useState(0.7);
  const [imgOut, setImgOut] = useState(null);

  const [qrText, setQrText] = useState("https://linkedin.com");
  const [qrColor, setQrColor] = useState("#000000");
  const [qrUrl, setQrUrl] = useState("");

  useEffect(() => {
    if (!qrText.trim()) { setQrUrl(""); return; }
    QRCode.toDataURL(qrText, { width: 300, margin: 2, color: { dark: qrColor, light: "#ffffff" } }).then(setQrUrl).catch(() => {});
  }, [qrText, qrColor]);

  const downloadBlob = (bytes, name) => {
    const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = name;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handlePdfAction = async () => {
    if (!pdfFiles.length) return;
    setPdfBusy(true);
    setPdfMsg("");
    try {
      if (pdfMode === "merge") {
        const merged = await PDFDocument.create();
        for (const f of pdfFiles) {
          const doc = await PDFDocument.load(await f.arrayBuffer());
          const copied = await merged.copyPages(doc, doc.getPageIndices());
          copied.forEach((p) => merged.addPage(p));
        }
        downloadBlob(await merged.save(), "lumina-merged.pdf");
      } else if (pdfMode === "split") {
        const src = await PDFDocument.load(await pdfFiles[0].arrayBuffer());
        const outDoc = await PDFDocument.create();
        const total = src.getPageCount();
        const indices = new Set();
        pdfPages.split(",").forEach((part) => {
          const [s, e] = part.trim().split("-").map(Number);
          if (s && !e && s >= 1 && s <= total) indices.add(s - 1);
          if (s && e) for (let i = Math.max(1, s); i <= Math.min(total, e); i++) indices.add(i - 1);
        });
        const arr = [...indices];
        if (!arr.length) throw new Error("Invalid");
        const copied = await outDoc.copyPages(src, arr);
        copied.forEach((p) => outDoc.addPage(p));
        downloadBlob(await outDoc.save(), "lumina-extracted.pdf");
      } else if (pdfMode === "rotate") {
        const doc = await PDFDocument.load(await pdfFiles[0].arrayBuffer());
        doc.getPages().forEach((p) => p.setRotation(degrees((p.getRotation().angle + Number(pdfRot)) % 360)));
        downloadBlob(await doc.save(), "lumina-rotated.pdf");
      } else if (pdfMode === "img2pdf") {
        const doc = await PDFDocument.create();
        for (const f of pdfFiles) {
          const buf = await f.arrayBuffer();
          const img = f.type === "image/png" ? await doc.embedPng(buf) : await doc.embedJpg(buf);
          const page = doc.addPage([img.width, img.height]);
          page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
        }
        downloadBlob(await doc.save(), "lumina-images.pdf");
      }
      setPdfMsg(L("تم تجهيز وتحميل الملف بنجاح!", "File processed and downloaded!"));
    } catch {
      setPdfMsg(L("حدث خطأ، تأكد من صيغة الملفات أو أرقام الصفحات.", "Error processing file."));
    }
    setPdfBusy(false);
  };

  const compressImage = (file, quality) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        canvas.getContext("2d").drawImage(img, 0, 0);
        canvas.toBlob((blob) => {
          if (blob) {
            setImgOut({
              url: URL.createObjectURL(blob),
              oldSize: (file.size / 1024).toFixed(1),
              newSize: (blob.size / 1024).toFixed(1),
              name: `compressed-${file.name.replace(/\.[^.]+$/, "")}.jpg`
            });
          }
        }, "image/jpeg", quality);
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  };

  const tabs = [
    L("محول الجمل", "Bullet Enhancer"),
    L("رسالة التقديم", "Pitch Generator"),
    L("لينكد إن", "LinkedIn"),
    L("فاحص ATS", "ATS Checker"),
    L("محول العملات", "Currency"),
    L("حاسبة الراتب", "Net Salary"),
    L("استوديو PDF", "PDF Studio"),
    L("ضغط الصور", "Image Compressor"),
    L("مولد QR", "QR Generator")
  ];

  let out = "";
  if (tab === 0) out = (a.t || "").split("\n").filter((x) => x.trim()).map((x) => { const v = verbs.find(([r]) => r.test(x)); return "• " + (v ? (ar ? v[2] : v[1]) : x.trim()); }).join("\n");
  if (tab === 1) out = ar ? `السلام عليكم، أنا ${a.nm || ""}. مهتم بوظيفة ${a.pos || ""} في ${a.co || ""}، وأرسلت لحضرتكم سيرتي الذاتية.` : `Hello, I'm ${a.nm || ""}. I'm applying for ${a.pos || ""} at ${a.co || ""} and attached my CV.`;
  if (tab === 2) out = ar ? `${a.f || ""} | ${a.sk || ""} | جاهز للعمل` : `${a.f || ""} | ${a.sk || ""} | Open to work`;
  if (tab === 3) {
    const cv = (a.cv || "").toLowerCase();
    const w = [...new Set((a.jd || "").toLowerCase().match(/[\p{L}]{4,}/gu) || [])];
    const miss = w.filter((x) => !cv.includes(x));
    const sc = w.length ? Math.round((100 * (w.length - miss.length)) / w.length) : 0;
    out = `${L("نسبة التوافق", "Match")}: ${sc}%\n${L("كلمات ناقصة", "Missing")}: ${miss.slice(0, 12).join(", ")}`;
  }

  return (
    <div>
      <h1 className="text-3xl font-extrabold mb-2">{L("مركز أدوات التوظيف والمستندات", "Career & Document Tools")}</h1>
      <p className="text-sm opacity-75 mb-5">{L("جميع الملفات تُعالج داخل متصفحك بأمان تام.", "100% processed safely in your browser.")}</p>
      <div className="flex gap-2 flex-wrap mb-5">
        {tabs.map((t, i) => (
          <button key={i} onClick={() => { setTab(i); setA({}); setPdfMsg(""); }} className={`px-3 py-1.5 rounded-lg text-sm ${tab === i ? "btn" : "glass"}`}>{t}</button>
        ))}
      </div>
      <div className="glass p-5 space-y-4">
        {tab === 0 && <textarea rows={4} className="inp" placeholder={L("اكتب مهامك، سطر لكل مهمة", "Your tasks, one per line")} value={a.t || ""} onChange={(e) => set("t", e.target.value)} />}
        {tab === 1 && <><input className="inp" placeholder={L("اسمك", "Your name")} onChange={(e) => set("nm", e.target.value)} /><input className="inp" placeholder={L("الوظيفة", "Position")} onChange={(e) => set("pos", e.target.value)} /><input className="inp" placeholder={L("الشركة", "Company")} onChange={(e) => set("co", e.target.value)} /></>}
        {tab === 2 && <><input className="inp" placeholder={L("التخصص", "Field")} onChange={(e) => set("f", e.target.value)} /><input className="inp" placeholder={L("المهارات", "Skills")} onChange={(e) => set("sk", e.target.value)} /></>}
        {tab === 3 && <><textarea rows={3} className="inp" placeholder={L("نص السيرة", "CV text")} onChange={(e) => set("cv", e.target.value)} /><textarea rows={3} className="inp" placeholder={L("الوصف الوظيفي", "Job description")} onChange={(e) => set("jd", e.target.value)} /></>}
        {tab === 4 && (
          <div className="space-y-3">
            <input type="number" className="inp" value={amt} onChange={(e) => setAmt(e.target.value)} />
            <div className="grid grid-cols-2 gap-2">
              <select className="inp" value={c1} onChange={(e) => setC1(e.target.value)}>{CURR.map((c) => <option key={c} value={c} className="text-black">{c}</option>)}</select>
              <select className="inp" value={c2} onChange={(e) => setC2(e.target.value)}>{CURR.map((c) => <option key={c} value={c} className="text-black">{c}</option>)}</select>
            </div>
            <button onClick={() => { setC1(c2); setC2(c1); }} className="glass px-3 py-1 text-xs flex items-center gap-1"><ArrowLeftRight size={14} /> {L("تبديل", "Swap")}</button>
            <div className="bg-black/30 p-4 rounded-xl text-center"><p className="text-2xl font-extrabold grad-text">{Number(conv).toLocaleString()} {c2}</p></div>
          </div>
        )}
        {tab === 5 && (
          <div className="space-y-3">
            <input type="number" className="inp" placeholder={L("الراتب الإجمالي", "Gross Salary")} value={gross} onChange={(e) => setGross(e.target.value)} />
            <div className="grid grid-cols-2 gap-2">
              <input type="number" className="inp" placeholder={L("الضرائب %", "Tax %")} value={tax} onChange={(e) => setTax(e.target.value)} />
              <input type="number" className="inp" placeholder={L("التأمينات %", "Insurance %")} value={ins} onChange={(e) => setIns(e.target.value)} />
            </div>
            <div className="bg-black/30 p-4 rounded-xl text-center space-y-1">
              <p className="text-xs opacity-75">{L("صافي الراتب الشهري", "Net Monthly Salary")}</p>
              <p className="text-2xl font-extrabold grad-text">{netM.toLocaleString()}</p>
              <p className="text-xs text-cyan2">{L("السنوي:", "Yearly:")} {(netM * 12).toLocaleString()}</p>
            </div>
          </div>
        )}
        {tab === 6 && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[{ id: "merge", icon: Layers, label: L("دمج PDF", "Merge PDFs") }, { id: "split", icon: Scissors, label: L("استخراج صفحات", "Split") }, { id: "rotate", icon: RotateCw, label: L("تدوير", "Rotate") }, { id: "img2pdf", icon: ImageIcon, label: L("صور لـ PDF", "Images → PDF") }].map((m) => (
                <button key={m.id} onClick={() => { setPdfMode(m.id); setPdfFiles([]); setPdfMsg(""); }} className={`p-3 rounded-xl text-xs font-bold flex flex-col items-center gap-1.5 ${pdfMode === m.id ? "btn" : "glass"}`}><m.icon size={18} /><span>{m.label}</span></button>
              ))}
            </div>
            <label className="block border-2 border-dashed border-white/20 rounded-xl p-6 text-center cursor-pointer">
              <FileText className="mx-auto mb-2 opacity-75" size={28} />
              <span className="text-sm font-semibold block">{pdfFiles.length ? L(`تم اختيار ${pdfFiles.length} ملف`, `${pdfFiles.length} file(s)`) : L("اضغط لاختيار الملفات", "Click to select files")}</span>
              <input type="file" className="hidden" multiple={pdfMode === "merge" || pdfMode === "img2pdf"} accept={pdfMode === "img2pdf" ? "image/jpeg,image/png" : "application/pdf"} onChange={(e) => setPdfFiles(Array.from(e.target.files || []))} />
            </label>
            {pdfMode === "split" && <input className="inp" placeholder={L("أرقام الصفحات (مثال: 1-3, 5)", "Pages (e.g. 1-3, 5)")} value={pdfPages} onChange={(e) => setPdfPages(e.target.value)} />}
            {pdfMode === "rotate" && <select className="inp" value={pdfRot} onChange={(e) => setPdfRot(e.target.value)}><option value={90} className="text-black">90°</option><option value={180} className="text-black">180°</option><option value={270} className="text-black">270°</option></select>}
            <button disabled={!pdfFiles.length || pdfBusy} onClick={handlePdfAction} className="btn w-full justify-center disabled:opacity-50"><Download size={16} />{pdfBusy ? L("جاري المعالجة...", "Processing...") : L("تنفيذ وتحميل", "Process & Download")}</button>
            {pdfMsg && <p className="text-xs text-center">{pdfMsg}</p>}
          </div>
        )}
        {tab === 7 && (
          <div className="space-y-4">
            <label className="block border-2 border-dashed border-white/20 rounded-xl p-6 text-center cursor-pointer">
              <ImageIcon className="mx-auto mb-2 opacity-75" size={28} />
              <span className="text-sm font-semibold block">{imgFile ? imgFile.name : L("اختر صورة لضغطها", "Select an image")}</span>
              <input type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; setImgFile(f); compressImage(f, imgQual); }} />
            </label>
            <div>
              <div className="flex justify-between text-xs mb-1"><span>{L("جودة الضغط", "Quality")}</span><span>{Math.round(imgQual * 100)}%</span></div>
              <input type="range" min="0.1" max="0.95" step="0.05" value={imgQual} onChange={(e) => { const q = parseFloat(e.target.value); setImgQual(q); compressImage(imgFile, q); }} className="w-full" />
            </div>
            {imgOut && (
              <div className="bg-black/30 p-4 rounded-xl text-center space-y-3">
                <div className="flex justify-around text-xs"><span>{L("الأصلي:", "Original:")} <b>{imgOut.oldSize} KB</b></span><span className="text-cyan2">{L("المضغوط:", "Compressed:")} <b>{imgOut.newSize} KB</b></span></div>
                <a href={imgOut.url} download={imgOut.name} className="btn inline-flex"><Download size={16} />{L("تحميل الصورة", "Download Image")}</a>
              </div>
            )}
          </div>
        )}
        {tab === 8 && (
          <div className="space-y-4">
            <input className="inp" placeholder={L("اكتب الرابط أو النص هنا", "Enter URL or text")} value={qrText} onChange={(e) => setQrText(e.target.value)} />
            <div className="flex items-center gap-3 text-sm"><span>{L("لون الباركود:", "Color:")}</span><input type="color" value={qrColor} onChange={(e) => setQrColor(e.target.value)} className="h-8 w-14 rounded cursor-pointer bg-transparent" /></div>
            {qrUrl && (
              <div className="bg-black/30 p-4 rounded-xl text-center space-y-3">
                <img src={qrUrl} alt="QR" className="mx-auto rounded-lg bg-white p-2 w-44 h-44" />
                <a href={qrUrl} download="lumina-qr.png" className="btn inline-flex"><Download size={16} />{L("تحميل PNG", "Download PNG")}</a>
              </div>
            )}
          </div>
        )}
        {tab < 4 && out && <><pre className="whitespace-pre-wrap text-sm bg-black/30 p-4 rounded-lg">{out}</pre><button onClick={() => copy(out)} className="btn"><Copy size={16} />{L("نسخ", "Copy")}</button></>}
      </div>
    </div>
  );
}
