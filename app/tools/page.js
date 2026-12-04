"use client";
import { useState, useEffect } from "react";
import { Copy, ArrowLeftRight, Download, FileText, Image as ImageIcon, Layers, Scissors, RotateCw, Stamp } from "lucide-react";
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
    const params = new URLSearchParams(window.location.search);
    const p = params.get("tab");
    const m = params.get("mode");
    if (p !== null && !isNaN(Number(p))) setTab(Number(p));
    if (m) setPdfMode(m);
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
  const [wmText, setWmText] = useState("CONFIDENTIAL");
  const [wmOpacity, setWmOpacity] = useState(0.25);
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

  const renderTextWatermarkPng = async (text, opacity) => {
    const canvas = document.createElement("canvas");
    canvas.width = 900;
    canvas.height = 450;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate((-32 * Math.PI) / 180);
    ctx.font = "bold 64px sans-serif";
    ctx.fillStyle = `rgba(100, 116, 139, ${opacity})`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 0, 0);
    ctx.restore();
    return canvas.toDataURL("image/png");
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
      } else if (pdfMode === "watermark") {
        if (!wmText.trim()) throw new Error("Empty watermark");
        const doc = await PDFDocument.load(await pdfFiles[0].arrayBuffer());
        const pngDataUrl = await renderTextWatermarkPng(wmText.trim(), wmOpacity);
        const pngImage = await doc.embedPng(pngDataUrl);
        doc.getPages().forEach((page) => {
          const { width, height } = page.getSize();
          const wmWidth = width * 0.78;
          const wmHeight = (pngImage.height / pngImage.width) * wmWidth;
          page.drawImage(pngImage, {
            x: (width - wmWidth) / 2,
            y: (height - wmHeight) / 2,
            width: wmWidth,
            height: wmHeight
          });
        });
        downloadBlob(await doc.save(), "lumina-watermarked.pdf");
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
      setPdfMsg(L("حدث خطأ، تأكد من صيغة الملفات أو إدخال البيانات بشكل صحيح.", "Error processing file."));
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
        {tab === 0 && (
          <textarea rows={4} className="inp" placeholder={L("اكتب مهامك اليومية (سطر لكل مهمة)...", "Enter daily tasks (one per line)...")} value={a.t || ""} onChange={(e) => set("t", e.target.value)} />
        )}

        {tab === 1 && (
          <div className="grid md:grid-cols-3 gap-3">
            <input className="inp" placeholder={L("اسمك", "Your name")} value={a.nm || ""} onChange={(e) => set("nm", e.target.value)} />
            <input className="inp" placeholder={L("المسمى الوظيفي", "Job title")} value={a.pos || ""} onChange={(e) => set("pos", e.target.value)} />
            <input className="inp" placeholder={L("اسم الشركة", "Company")} value={a.co || ""} onChange={(e) => set("co", e.target.value)} />
          </div>
        )}

        {tab === 2 && (
          <div className="grid md:grid-cols-2 gap-3">
            <input className="inp" placeholder={L("تخصصك", "Your specialty")} value={a.f || ""} onChange={(e) => set("f", e.target.value)} />
            <input className="inp" placeholder={L("أبرز مهاراتك", "Top skills")} value={a.sk || ""} onChange={(e) => set("sk", e.target.value)} />
          </div>
        )}

        {tab === 3 && (
          <div className="grid md:grid-cols-2 gap-3">
            <textarea rows={5} className="inp" placeholder={L("نص السيرة الذاتية...", "Paste CV text...")} value={a.cv || ""} onChange={(e) => set("cv", e.target.value)} />
            <textarea rows={5} className="inp" placeholder={L("نص إعلان الوظيفة...", "Paste Job Description...")} value={a.jd || ""} onChange={(e) => set("jd", e.target.value)} />
          </div>
        )}

        {tab <= 3 && out && (
          <div className="p-4 rounded-xl bg-black/30 space-y-2">
            <pre className="whitespace-pre-wrap text-sm font-sans">{out}</pre>
            <button onClick={() => copy(out)} className="glass px-3 py-1.5 rounded-lg text-xs inline-flex items-center gap-1.5 hover:border-cyan2">
              <Copy size={13} /> {L("نسخ النتيجة", "Copy")}
            </button>
          </div>
        )}

        {tab === 4 && (
          <div className="space-y-4">
            <div className="grid md:grid-cols-3 gap-3 items-center">
              <input type="number" className="inp" value={amt} onChange={(e) => setAmt(e.target.value)} />
              <div className="flex items-center gap-2">
                <select className="inp" value={c1} onChange={(e) => setC1(e.target.value)}>{CURR.map((x) => <option key={x} value={x}>{x}</option>)}</select>
                <button onClick={() => { setC1(c2); setC2(c1); }} className="glass p-2.5 rounded-lg"><ArrowLeftRight size={16} /></button>
                <select className="inp" value={c2} onChange={(e) => setC2(e.target.value)}>{CURR.map((x) => <option key={x} value={x}>{x}</option>)}</select>
              </div>
              <div className="glass p-3 text-center font-extrabold text-lg text-cyan2">{conv} {c2}</div>
            </div>
          </div>
        )}

        {tab === 5 && (
          <div className="space-y-4">
            <div className="grid md:grid-cols-3 gap-3">
              <div>
                <label className="text-xs opacity-75">{L("الراتب الإجمالي", "Gross Salary")}</label>
                <input type="number" className="inp mt-1" value={gross} onChange={(e) => setGross(e.target.value)} />
              </div>
              <div>
                <label className="text-xs opacity-75">{L("الضرائب (%)", "Tax (%)")}</label>
                <input type="number" className="inp mt-1" value={tax} onChange={(e) => setTax(e.target.value)} />
              </div>
              <div>
                <label className="text-xs opacity-75">{L("التأمينات (%)", "Insurance (%)")}</label>
                <input type="number" className="inp mt-1" value={ins} onChange={(e) => setIns(e.target.value)} />
              </div>
            </div>
            <div className="glass p-4 flex items-center justify-between">
              <span className="font-bold">{L("صافي الراتب الشهري:", "Net Monthly Salary:")}</span>
              <span className="text-2xl font-extrabold text-cyan2">{netM.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
            </div>
          </div>
        )}

        {tab === 6 && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2.5">
              {[
                ["merge", L("دمج PDF", "Merge PDFs"), Layers],
                ["split", L("تقسيم واستخراج", "Split"), Scissors],
                ["rotate", L("تدوير الصفحات", "Rotate"), RotateCw],
                ["watermark", L("علامة مائية", "Watermark"), Stamp],
                ["img2pdf", L("صور إلى PDF", "Images → PDF"), ImageIcon]
              ].map(([m, label, Icon]) => (
                <button
                  key={m}
                  onClick={() => { setPdfMode(m); setPdfFiles([]); setPdfMsg(""); }}
                  className={`p-3 rounded-xl flex flex-col items-center justify-center gap-1.5 border text-xs font-bold transition ${
                    pdfMode === m ? "btn border-transparent" : "glass border-white/10 hover:border-cyan2"
                  }`}
                >
                  <Icon size={18} />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            {pdfMode === "split" && (
              <input className="inp" placeholder={L("أرقام الصفحات (مثال: 1, 3-5)", "Pages to extract (e.g. 1, 3-5)")} value={pdfPages} onChange={(e) => setPdfPages(e.target.value)} />
            )}

            {pdfMode === "rotate" && (
              <select className="inp" value={pdfRot} onChange={(e) => setPdfRot(e.target.value)}>
                <option value={90}>{L("تدوير 90° مع عقارب الساعة", "Rotate 90° Clockwise")}</option>
                <option value={180}>{L("تدوير 180°", "Rotate 180°")}</option>
                <option value={270}>{L("تدوير 90° عكس عقارب الساعة", "Rotate 90° Counter-Clockwise")}</option>
              </select>
            )}

            {pdfMode === "watermark" && (
              <div className="grid md:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs opacity-75">{L("نص العلامة المائية (عربي أو إنجليزي)", "Watermark Text")}</label>
                  <input className="inp mt-1" placeholder={L("مثال: سري للغاية أو اسمك", "e.g. CONFIDENTIAL or Your Name")} value={wmText} onChange={(e) => setWmText(e.target.value)} />
                </div>
                <div>
                  <label className="text-xs opacity-75">{L("درجة الشفافية:", "Opacity:")} {Math.round(wmOpacity * 100)}%</label>
                  <input type="range" min="0.1" max="0.8" step="0.05" className="w-full mt-2.5" value={wmOpacity} onChange={(e) => setWmOpacity(parseFloat(e.target.value))} />
                </div>
              </div>
            )}

            <label className="border-2 border-dashed border-white/20 hover:border-cyan2 rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer transition">
              <FileText size={28} className="opacity-70 mb-2" />
              <span className="text-sm font-medium">
                {pdfFiles.length
                  ? `${pdfFiles.length} ${L("ملف محدد", "file(s) selected")}`
                  : L("اضغط لاختيار الملفات", "Click to select files")}
              </span>
              <input
                type="file"
                hidden
                multiple={pdfMode === "merge" || pdfMode === "img2pdf"}
                accept={pdfMode === "img2pdf" ? "image/png,image/jpeg" : "application/pdf"}
                onChange={(e) => setPdfFiles(Array.from(e.target.files || []))}
              />
            </label>

            <button onClick={handlePdfAction} disabled={pdfBusy || !pdfFiles.length} className="btn w-full justify-center disabled:opacity-50">
              <Download size={16} />
              {pdfBusy ? L("جاري المعالجة...", "Processing...") : L("تنفيذ وتحميل الملف", "Process & Download")}
            </button>
            {pdfMsg && <p className="text-xs text-center text-cyan2 font-medium">{pdfMsg}</p>}
          </div>
        )}

        {tab === 7 && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <label className="btn cursor-pointer">
                {L("اختر صورة لضغطها", "Select Image")}
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => {
                    const f = e.target.files?.item(0);
                    setImgFile(f);
                    compressImage(f, imgQual);
                  }}
                />
              </label>
              <div className="flex-1">
                <label className="text-xs opacity-75">{L("الجودة:", "Quality:")} {Math.round(imgQual * 100)}%</label>
                <input
                  type="range"
                  min="0.2"
                  max="0.95"
                  step="0.05"
                  className="w-full"
                  value={imgQual}
                  onChange={(e) => {
                    const q = parseFloat(e.target.value);
                    setImgQual(q);
                    if (imgFile) compressImage(imgFile, q);
                  }}
                />
              </div>
            </div>
            {imgOut && (
              <div className="glass p-4 flex items-center justify-between">
                <div className="text-xs space-y-1">
                  <p>{L("الحجم الأصلي:", "Original:")} <b>{imgOut.oldSize} KB</b></p>
                  <p className="text-cyan2">{L("الحجم الجديد:", "Compressed:")} <b>{imgOut.newSize} KB</b></p>
                </div>
                <a href={imgOut.url} download={imgOut.name} className="btn text-xs py-2 px-3">
                  <Download size={14} /> {L("تحميل", "Download")}
                </a>
              </div>
            )}
          </div>
        )}

        {tab === 8 && (
          <div className="grid md:grid-cols-2 gap-4 items-center">
            <div className="space-y-3">
              <input className="inp" placeholder={L("الرابط أو النص...", "URL or text...")} value={qrText} onChange={(e) => setQrText(e.target.value)} />
              <div className="flex items-center gap-2">
                <span className="text-xs">{L("لون الرمز:", "QR Color:")}</span>
                <input type="color" value={qrColor} onChange={(e) => setQrColor(e.target.value)} className="h-8 w-12 rounded cursor-pointer bg-transparent" />
              </div>
            </div>
            {qrUrl && (
              <div className="flex flex-col items-center gap-2">
                <img src={qrUrl} alt="QR" className="w-40 h-40 rounded-xl bg-white p-2" />
                <a href={qrUrl} download="lumina-qr.png" className="btn text-xs py-1.5 px-3">
                  <Download size={14} /> {L("تحميل QR", "Download QR")}
                </a>
              </div>
            )}
          </div>
        )}
      </div>
                )}
      </div>
                     <div className="mt-10 p-6 rounded-2xl glass border border-cyan2/40 text-center space-y-3">
        <h3 className="text-lg sm:text-xl font-bold">
          {L("خلصت تجهيز ورقك؟ ابعت الكنز ده لصاحبك! 🚀", "Done preparing your files? Share this with a friend! 🚀")}
        </h3>
        <p className="text-xs sm:text-sm text-gray-300 max-w-xl mx-auto leading-relaxed">
          {L(
            "لو الأدوات المجانية دي ساعدتك ووفرت عليك وقت ومجهود، شارك رابط الموقع مع صحابك أو دفعتك اللي بيدوروا على شغل!",
            "If these free tools saved you time and effort, share the link with your friends who are job hunting!"
          )}
        </p>
        <div className="flex gap-3 justify-center flex-wrap pt-2">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(
              "لو بتدور على شغل أو بتحدث الـ CV بتاعك، الموقع ده كنز ومجاني 100% ومن غير تسجيل: بتعمل عليه CV عربي وإنجليزي، وبيفحصلك الـ CV هيعدي من الشركات (ATS) ولا لأ، وبيدمجلك الشهادات في ملف PDF واحد.. جربه وادعيلي:\nhttps://luminacv.net"
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn py-2 px-5 text-xs sm:text-sm font-bold"
          >
            {L("ابعت الموقع لصاحبك على واتساب 📲", "Share on WhatsApp 📲")}
          </a>
          <a
            href="/builder"
            className="glass px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold hover:border-cyan2"
          >
            {L("اعمل CV احترافي مجاناً 📄", "Build Free CV 📄")}
          </a>
        </div>
      </div>
   
    </div>
  );
}

    </div>
  );
}
