"use client";
import { useState, useEffect } from "react";
import { Copy, ArrowLeftRight, Download, FileText, Image as ImageIcon, QrCode, Layers, Scissors, RotateCw } from "lucide-react";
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

  // Currency State
  const [amt, setAmt] = useState("1000");
  const [c1, setC1] = useState("USD");
  const [c2, setC2] = useState("SAR");
  const [rates, setRates] = useState(DEF_RATES);

  useEffect(() => {
    fetch("https://er-api.com")
      .then((r) => r.json())
      .then((d) => d?.rates && setRates(d.rates))
      .catch(() => {});
  }, []);

  const conv = rates[c1] && rates[c2] ? (((parseFloat(amt) || 0) / rates[c1]) * rates[c2]).toFixed(2) : "0";

  // Salary State
  const [gross, setGross] = useState("10000");
  const [tax, setTax] = useState("10");
  const [ins, setIns] = useState("5");
  const g = parseFloat(gross) || 0;
  const ded = g * (((parseFloat(tax) || 0) + (parseFloat(ins) || 0)) / 100);
  const netM = Math.max(0, g - ded);

  // PDF Studio State
  const [pdfMode, setPdfMode] = useState("merge");
  const [pdfFiles, setPdfFiles] = useState([]);
  const [pdfPages, setPdfPages] = useState("1");
  const [pdfRot, setPdfRot] = useState(90);
  const [pdfBusy, setPdfBusy] = useState(false);
  const [pdfMsg, setPdfMsg] = useState("");

  // Image Compressor State
  const [imgFile, setImgFile] = useState(null);
  const [imgQual, setImgQual] = useState(0.7);
  const [imgOut, setImgOut] = useState(null);

  // QR Code State
  const [qrText, setQrText] = useState("https://linkedin.com");
  const [qrColor, setQrColor] = useState("#000000");
  const [qrUrl, setQrUrl] = useState("");

  useEffect(() => {
    if (!qrText.trim()) { setQrUrl(""); return; }
    QRCode.toDataURL(qrText, { width: 300, margin: 2, color: { dark: qrColor, light: "#ffffff" } })
      .then(setQrUrl)
      .catch(() => {});
  }, [qrText, qrColor]);

  // Download Helper
  const downloadBlob = (bytes, name, type) => {
    const blob = new Blob([bytes], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = name;
    link.click();
    URL.revokeObjectURL(url);
  };

  // PDF Handler
  const handlePdfAction = async () => {
    if (!pdfFiles.length) return;
    setPdfBusy(true);
    setPdfMsg("");
    try {
      if (pdfMode === "merge") {
        const merged = await PDFDocument.create();
        for (const f of pdfFiles) {
          const buf = await f.arrayBuffer();
          const doc = await PDFDocument.load(buf);
          const copied = await merged.copyPages(doc, doc.getPageIndices());
          copied.forEach((p) => merged.addPage(p));
        }
        downloadBlob(await merged.save(), "lumina-merged.pdf", "application/pdf");
      } else if (pdfMode === "split") {
        const buf = await pdfFiles[0].arrayBuffer();
        const src = await PDFDocument.load(buf);
        const outDoc = await PDFDocument.create();
        const total = src.getPageCount();
        const indices = new Set();
        pdfPages.split(",").forEach((part) => {
          const [s, e] = part.trim().split("-").map(Number);
          if (s && !e && s >= 1 && s <= total) indices.add(s - 1);
          if (s && e) for (let i = Math.max(1, s); i <= Math.min(total, e); i++) indices.add(i - 1);
        });
        const arr = [...indices];
        if (!arr.length) throw new Error("Invalid pages");
        const copied = await outDoc.copyPages(src, arr);
        copied.forEach((p) => outDoc.addPage(p));
        downloadBlob(await outDoc.save(), "lumina-extracted.pdf", "application/pdf");
      } else if (pdfMode === "rotate") {
        const buf = await pdfFiles[0].arrayBuffer();
        const doc = await PDFDocument.load(buf);
        doc.getPages().forEach((p) => p.setRotation(degrees((p.getRotation().angle + Number(pdfRot)) % 360)));
        downloadBlob(await doc.save(), "lumina-rotated.pdf", "application/pdf");
      } else if (pdfMode === "img2pdf") {
        const doc = await PDFDocument.create();
        for (const f of pdfFiles) {
          const buf = await f.arrayBuffer();
          const img = f.type === "image/png" ? await doc.embedPng(buf) : await doc.embedJpg(buf);
          const page = doc.addPage([img.width, img.height]);
          page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
        }
        downloadBlob(await doc.save(), "lumina-images.pdf", "application/pdf");
      }
      setPdfMsg(L("تم تجهيز وتحميل الملف بنجاح!", "File processed and downloaded!"));
    } catch {
      setPdfMsg(L("حدث خطأ، تأكد من صيغة الملفات أو أرقام الصفحات.", "Error processing file. Check format or page numbers."));
    }
    setPdfBusy(false);
  };

  // Image Compress Handler
  const compressImage = (file, quality) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);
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
      <p className="text-sm opacity-75 mb-5">{L("جميع الملفات تُعالج داخل متصفحك بأمان تام ولا تُرفع لأي سيرفر.", "100% processed in your browser — files never leave your device.")}</p>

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
