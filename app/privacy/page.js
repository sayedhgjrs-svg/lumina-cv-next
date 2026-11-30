import StaticPage from "@/components/StaticPage";

export default function P() {
  return (
    <StaticPage
      title={["سياسة الخصوصية", "Privacy Policy"]}
      sections={[
        [
          ["ما نجمعه من بيانات", "Information We Collect"],
          [
            "عند تحميل سيرة ذاتية نسجّل الاسم والتخصص والحالة المهنية والبريد الإلكتروني والتاريخ لأغراض إحصائية وتحسين الخدمة. وعند إرسال رسالة عبر صفحة التواصل نسجّل الاسم والبريد والرسالة للرد على استفسارك.",
            "When you download a CV, we record your name, field, professional status, email, and date for statistical and service improvement purposes. When you submit a message via the Contact page, we record your name, email, and message to respond to your inquiry."
          ]
        ],
        [
          ["معالجة الملفات والصور (100% محلياً)", "Local File & Image Processing"],
          [
            "جميع الملفات التي تستخدمها في استوديو PDF أو أداة ضغط الصور أو مولد QR، بالإضافة إلى صورتك الشخصية ومحتوى سيرتك الذاتية، تتم معالجتها بالكامل داخل متصفحك ولا يتم رفعها أو تخزينها على أي خوادم خارجية.",
            "All files processed in our PDF Studio, Image Compressor, or QR Generator, as well as your personal photo and CV content, are processed 100% locally inside your browser and are never uploaded or stored on external servers."
          ]
        ],
        [
          ["إعلانات Google AdSense وملفات تعريف الارتباط (Cookies)", "Google AdSense & Advertising Cookies"],
          [
            "نستعين بشركات إعلان كطرف ثالث مثل Google AdSense لعرض الإعلانات عند زيارتك لموقعنا. تستخدم Google ملفات تعريف الارتباط (مثل ملف تعريف ارتباط DART) لعرض إعلانات مخصصة للمستخدمين بناءً على زياراتهم لموقعنا والمواقع الأخرى على الإنترنت. يمكنك تعطيل استخدام ملف تعريف ارتباط DART في أي وقت عبر زيارة سياسة الخصوصية الخاصة بشبكة إعلانات Google ومحتواها.",
            "We use third-party advertising companies such as Google AdSense to serve ads when you visit our website. Google uses cookies (including the DoubleClick DART cookie) to serve ads to users based on their visit to our site and other sites on the Internet. Users may opt out of the use of the DART cookie by visiting the Google Ad and Content Network privacy policy."
          ]
        ],
        [
          ["التخزين المحلي وحقوق المستخدم", "Local Storage & User Rights"],
          [
            "نستخدم التخزين المحلي في متصفحك لحفظ تفضيلات اللغة والمظهر (فاتح أو داكن) فقط. يحق لك في أي وقت طلب الاطلاع على بياناتك المسجلة أو حذفها عبر التواصل معنا.",
            "We use browser local storage solely to remember your language and theme preferences (light or dark). You have the right at any time to request access to or deletion of your recorded contact data by reaching out to us."
          ]
        ],
        [
          ["التواصل معنا", "Contact Us"],
          [
            "لأي استفسار بخصوص سياسة الخصوصية أو بياناتك، يرجى مراسلتنا عبر صفحة تواصل معنا أو البريد الإلكتروني الموضح أدناه.",
            "For any questions regarding this Privacy Policy or your data, please reach out via our Contact page or the email listed below."
          ]
        ]
      ]}
    />
  );
}
