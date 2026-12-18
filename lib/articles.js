export const ARTICLES = [

  {
    slug: "fix-vercel-blank-page-claude-github-2026",
    title: [
      "حل مشكلة الصفحة البيضاء عند رفع كود Claude على GitHub و Vercel بالترتيب (2026)",
      "How to Fix Vercel Blank Page When Deploying Claude Code via GitHub (2026 Guide)"
    ],
    desc: [
      "دليل عملي خطوة بخطوة لحل مشكلة الشاشة البيضاء ورفع المجلدات والملفات الكبيرة على GitHub ونشر موقعك بنجاح على Vercel.",
      "A step-by-step practical guide to fixing blank screen errors, uploading folders to GitHub, and deploying your AI-generated site on Vercel."
    ],
    body: [
      [
        "إذا استخدمت الذكاء الاصطناعي مثل Claude أو ChatGPT لكتابة كود موقعك، ثم تفاجأت بظهور صفحة بيضاء فارغة أو خطأ 404 بعد رفعه على GitHub وربطه بمنصة Vercel، فأنت لست وحدك.",
        "If you used AI tools like Claude or ChatGPT to generate website code, only to see a blank white page or a 404 error after pushing to GitHub and Vercel, you are not alone."
      ],
      [
        "السبب الرئيسي لهذه المشكلة هو أن أغلب الشروحات تركز على شكل الموقع النهائي وتغفل شرح ما يحدث داخل المستودع (Repository) في GitHub وكيفية قراءة Vercel لملفات البداية.",
        "The main reason this happens is that most tutorials focus on the final website preview while skipping how GitHub repositories are structured and how Vercel detects entry files."
      ],
      [
        "1. القاعدة الذهبية لترتيب المستودع: يجب أن تكون ملفات التشغيل الأساسية (مثل index.html أو package.json) ظاهرة مباشرة في الواجهة الرئيسية للمستودع وليس داخل مجلد فرعي.",
        "1. The Golden Rule of Repository Structure: Your root entry files (such as index.html or package.json) must sit directly in the root directory of your GitHub repo, not hidden inside a subfolder."
      ],
      [
        "2. حل مشكلة إنشاء المجلدات ورفع الملفات الكثيرة من المتصفح: عند إنشاء ملف جديد في GitHub عبر زر Add file > Create new file، اكتب اسم المجلد متبوعاً بعلامة (/) مثل app/blog/ وسيقوم GitHub بإنشاء المجلد تلقائياً بدون أخطاء.",
        "2. Creating Folders and Uploading Multiple Files in Browser: When using Add file > Create new file on GitHub, simply type your folder name followed by a forward slash (/) like app/blog/ and GitHub will automatically generate the folder structure."
      ],
      [
        "3. الفرق بين المواقع البسيطة ومشاريع React و Next.js: كود HTML العادي يعمل مباشرة بوجود ملف index.html، أما مشاريع React أو Next.js فتتطلب وجود ملف package.json في الواجهة الرئيسية ليتمكن Vercel من بناء المشروع (Build) بنجاح.",
        "3. Static HTML vs. React & Next.js Projects: Plain HTML sites run directly with an index.html file, whereas React or Next.js projects require a package.json file in the root folder so Vercel can run the build command properly."
      ],
      [
        "4. متى تحتاج إلى قاعدة بيانات وملف env؟ المواقع السريعة والتعريفية وأدوات الويب المباشرة مثل منصة Lumina CV تعمل بكفاءة عالية بدون الحاجة لقواعد بيانات معقدة، بينما تحتاج قواعد البيانات فقط في حال وجود تسجيل دخول وحسابات مستخدمين.",
        "4. When Do You Need a Database and .env File? Fast web tools and static/JAMstack platforms like Lumina CV run seamlessly without complex databases; you only need database environment variables when storing user accounts and logins."
      ],
      [
        "يمكنك تجربة منصة Lumina CV كمثال عملي لموقع مبني ومستضاف بنفس هذه الخطوات، واستخدام أداة بناء السيرة الذاتية المجانية المتوافقة مع أنظمة ATS لتجهيز ملفك المهني في دقائق.",
        "You can explore Lumina CV as a live example built and deployed with this exact workflow, and use our free ATS-friendly CV builder to create a job-winning resume in minutes."
      ]
    ]
  },

      {
    slug: "digital-marketing-cv-guide-2026",
    title: [
      "كيف تكتب سيرة ذاتية احترافية للتسويق الرقمي في 2026: الدليل الشامل ونموذج جاهز",
      "How to Write a Winning Digital Marketing CV in 2026: Complete Guide & Free Template"
    ],
    desc: [
      "دليل عملي شامل لكتابة سيرة ذاتية للتسويق الرقمي (Digital Marketing CV) متوافقة مع أنظمة ATS، يتضمن نموذجاً جاهزاً للنسخ وأهم المهارات المطلوبة.",
      "Learn how to write an ATS-friendly Digital Marketing CV in 2026. Copy our ready-to-use resume example, top marketing skills, and build your CV online for free."
    ],
    body: [
      [
        "يتطلب الحصول على وظيفة في مجال التسويق الرقمي اليوم أكثر من مجرد سرد منصات التواصل الاجتماعي؛ بل يحتاج إلى سيرة ذاتية واضحة ومبنية على النتائج تجتاز أنظمة تتبع المتقدمين (ATS) وتثبت عائد الاستثمار (ROI) لمديري التوظيف فوراً.",
        "Landing a digital marketing role in today's data-driven industry requires more than just listing social media platforms—it demands a clear, results-focused Digital Marketing CV that passes Applicant Tracking Systems (ATS) and immediately proves your ROI to recruiters."
      ],
      [
        "العناصر الأساسية للسيرة الذاتية الناجحة في التسويق الرقمي: 1) البيانات الشخصية وروابط البورتفوليو (ملف الأعمال) وحساب LinkedIn. 2) ملخص احترافي يبرز سنوات الخبرة والقنوات التسويقية الأساسية (SEO, PPC). 3) الخبرة العملية مرتبة زمنياً مع التركيز على الأرقام ونسب التحويل. 4) الشهادات المعتمدة مثل Google Analytics 4 و HubSpot.",
        "Key Elements of an Effective Digital Marketing CV: 1) Header & Portfolio Links including LinkedIn and campaign case studies. 2) Professional Summary highlighting years of experience and core channels (SEO, PPC, Social Media). 3) Data-Driven Work Experience listed in reverse-chronological order focusing on ROAS and conversion rates. 4) Certifications & Tools such as Google Analytics 4, HubSpot, and Meta Blueprint."
      ],
      [
        "نموذج عملي جاهز للنسخ (أخصائي تسويق رقمي): أخصائي تسويق رقمي بخبرة تزيد عن 4 سنوات في تنمية العلامات التجارية عبر الإعلانات المدفوعة وتحسين محركات البحث (SEO). سجل حافل بزيادة الزيارات العضوية بنسبة 140% خلال 8 أشهر، وإدارة ميزانيات إعلانية تتجاوز 50 ألف دولار شهرياً على جوجل وميتا بعائد إنفاق إعلاني (ROAS) يبلغ 4.2x.",
        "Ready-to-Copy Digital Marketing CV Example: Performance-driven Digital Marketing Specialist with 4+ years of experience scaling B2B and e-commerce brands through paid acquisition and SEO. Proven track record of increasing organic search traffic by 140% in 8 months and managing $50K+ monthly ad budgets across Google and Meta with an average 4.2x ROAS."
      ],
      [
        "أهم مهارات التسويق الرقمي المطلوبة في أنظمة ATS: ادمج المهارات التقنية مثل تحسين محركات البحث (SEO)، إعلانات جوجل (Google Ads)، إدارة إعلانات ميتا، تحليلات جوجل (GA4)، التسويق عبر البريد الإلكتروني، وتحسين معدل التحويل (CRO)، إلى جانب مهارات تحليل البيانات والعمل الجماعي.",
        "Top Digital Marketing Skills for ATS: Incorporate hard skills such as Search Engine Optimization (SEO), Google Ads (PPC), Meta Ads Manager, Google Analytics 4 (GA4), Email Marketing Automation, and Conversion Rate Optimization (CRO), paired with soft skills like Data Storytelling and Cross-Functional Collaboration."
      ],
      [
        "نصائح احترافية للتميز: ادعم كل إنجاز في سيرتك الذاتية بأرقام ونسب مئوية حقيقية، وحافظ على تصميم بسيط ونظيف خالٍ من الجداول المعقدة، ثم أنشئ سيرتك الذاتية مجاناً بصيغة PDF احترافية عبر أداة صانع السيرة الذاتية أونلاين من Lumina CV.",
        "Pro Tips to Stand Out: Quantify every achievement with real percentages or revenue figures, keep formatting clean without complex tables, and build your online marketing CV for free using Lumina CV's ATS-friendly builder."
      ]
    ]
  },

    {
    slug: "nursing-cv-guide-2026",
    title: [
      "كيف تكتب سيرة ذاتية احترافية للتمريض في 2026: الدليل الشامل ونموذج جاهز",
      "How to Write a Winning Nursing CV in 2026: Complete Guide & Free Template"
    ],
    desc: [
      "دليل عملي شامل لكتابة سيرة ذاتية متوافقة مع أنظمة ATS للممرضين والممرضات، مع أهم المهارات السريرية ونموذج جاهز للتعديل.",
      "Learn how to write an ATS-friendly Nursing CV in 2026. Includes a complete RN resume example, top clinical skills, and a free ready-to-download template."
    ],
    body: [
      [
        "يتطلب الحصول على وظيفة في قطاع الرعاية الصحية والتمريض اليوم أكثر من مجرد الخبرة السريرية؛ فهو يحتاج إلى سيرة ذاتية واضحة ومنظمة تجتاز أنظمة تتبع المتقدمين (ATS) وتُبرز كفاءتك الطبية لمسؤولي التوظيف في المستشفيات من النظرة الأولى.",
        "Landing a nursing role in today’s competitive healthcare sector requires more than just clinical expertise—it demands a clear, well-structured Nursing CV that passes Applicant Tracking Systems (ATS) and immediately proves your value to hospital recruiters."
      ],
      [
        "العناصر الأساسية للسيرة الذاتية الناجحة في التمريض: 1) البيانات الشخصية ورقم الترخيص المهني (RN / BSN). 2) الملخص المهني الذي يوضح سنوات الخبرة والتخصص الدقيق مثل الطوارئ أو العناية المركزة. 3) الخبرات السريرية مرتبة زمنياً مع التركيز على عدد المرضى والإنجازات القابلة للقياس. 4) المؤهلات العلمية والشهادات المعتمدة مثل BLS و ACLS.",
        "Key Elements of an Effective Nursing CV: 1) Header & Licensure Information including your active nursing license type (RN, LPN, BSN). 2) Professional Summary highlighting your years of clinical experience and specialized unit (ICU, Pediatrics, ER). 3) Clinical Experience listed in reverse-chronological order with measurable patient outcomes. 4) Education & Certifications including BLS, ACLS, or PALS."
      ],
      [
        "نموذج عملي جاهز للتعديل: ممرض مسجل (RN) بخبرة تزيد عن 4 سنوات في قسم الطوارئ. القدرة على فرز وتقييم أكثر من 35 مريضاً في الوردية الواحدة بدقة عالية، وتقليل وقت إنهاء إجراءات خروج المرضى بنسبة 18% عبر تحسين التوثيق الطبي الإلكتروني، وتدريب 6 ممرضين جدد سنوياً على بروتوكولات الطوارئ.",
        "Ready-to-Copy Nursing CV Example: Registered Nurse (RN) with 4+ years of fast-paced Emergency Department experience. Proven track record of triaging 35+ patients per shift with zero medication error rates, reducing patient discharge turnaround time by 18% through streamlined EHR documentation, and mentoring 6 newly graduated nurses annually."
      ],
      [
        "أهم مهارات التمريض المطلوبة في أنظمة ATS: احرص على تضمين مهارات سريرية مثل فرز المرضى (Patient Triage)، العلاج الوريدي (IV Therapy)، العناية بالجروح، مراقبة العلامات الحيوية، والسجلات الصحية الإلكترونية، إلى جانب المهارات الشخصية مثل إدارة الأزمات والتواصل الفعال مع المرضى وعائلاتهم.",
        "Top Nursing CV Skills for ATS: Incorporate clinical hard skills such as Patient Triage, IV Therapy & Phlebotomy, Wound Care Management, Vital Signs Monitoring, Medication Administration, and Electronic Health Records (Epic, Cerner), paired with soft skills like Crisis Intervention, Patient Education, and Teamwork."
      ],
      [
        "نصائح احترافية لتميز ملفك: استخدم الأرقام لقياس إنجازاتك بدلاً من الجمل العامة، وحافظ على تنسيق بسيط خالٍ من الجداول المعقدة. وقبل إرسال سيرتك الذاتية وشهادات الترخيص عبر الإنترنت، يمكنك دمجها في ملف PDF واحد وإضافة علامة مائية لحماية بياناتك مجاناً عبر أدوات Lumina CV.",
        "Pro Tips to Stand Out: Quantify your clinical impact with real numbers, keep formatting clean without complex tables, and protect your personal credentials by merging your CV and nursing licenses into one PDF with a custom watermark using Lumina CV's free tools."
      ]
    ]
  },

  {
    slug: "how-to-write-a-cv",
    title: [
      "كيف تكتب سيرة ذاتية ناجحة من الصفر في 2026: الدليل الشامل خطوة بخطوة",
      "How to Write a Winning CV from Scratch in 2026: The Complete Step-by-Step Guide"
    ],
    desc: [
      "دليل عملي متكامل لكتابة سيرة ذاتية احترافية تلفت انتباه مسؤولي التوظيف وتجتاز الفرز الأولي بسهولة.",
      "A complete practical guide to writing a professional CV that catches recruiters' attention and passes initial screening."
    ],
    body: [
          [
      "أمثلة جاهزة للنسخ: (1) نموذج حديث تخرج: خريج علوم حاسب طموح يمتلك مهارات قوية في البرمجة وحل المشكلات، يبحث عن فرصة كمطور برمجيات مبتدئ. (2) نموذج صاحب خبرة: مدير مشاريع بخبرة تزيد عن 5 سنوات في قيادة فرق العمل وتسليم المشاريع التقنية قبل الموعد المحدد وبكفاءة عالية.",
      "Ready-to-Copy CV Examples: (1) Fresh Graduate Example: Motivated Computer Science graduate with strong skills in React, Python, and problem-solving, seeking an entry-level developer role. (2) Experienced Professional Example: Results-driven Project Manager with 5+ years of experience leading cross-functional teams and delivering projects 15% under budget."
    ],
    [
      "الأسئلة الشائعة حول كتابة السيرة الذاتية: ماذا يجب أن تتضمن السيرة الذاتية؟ يجب أن تشمل بيانات التواصل، ملخصًا مهنيًا، الخبرات العملية بالأرقام، التعليم، والمهارات المتوافقة مع نظام ATS. وما هي أفضل صيغة لحفظ الملف؟ احفظ السيرة الذاتية دائمًا بصيغة PDF للحفاظ على التنسيق.",
      "Frequently Asked Questions (FAQ): What should I include in a CV? Include your contact info, tailored summary, measurable work experience, education, and ATS-friendly skills. What is the best file format? Always save and send your CV as a PDF file to preserve formatting across all devices."
    ],

      [
        "تعتبر السيرة الذاتية بطاقة التعريف المهنية الأولى التي تفتح لك أبواب المقابلات الشخصية في سوق العمل التنافسي الحديث. وتشير دراسات التوظيف الحديثة إلى أن مسؤول التوظيف يقضي في المتوسط أقل من سبع ثوانٍ في النظرة الأولى لتقييم مدى ملاءمة السيرة الذاتية للوظيفة المعلنة، مما يجعل وضوح التصميم وقوة المحتوى عنصرين حاسمين لا غنى عنهما.",
        "Your CV is the primary professional introduction that opens doors to job interviews in today's competitive market. Modern recruitment studies indicate that recruiters spend an average of less than seven seconds on an initial scan to assess relevance, making layout clarity and strong content indispensable."
      ],
      [
        "الخطوة الأولى لبناء سيرة ذاتية ناجحة هي تحديد الهدف الوظيفي بدقة قبل كتابة أي كلمة. لا ترسل نسخة واحدة عامة لجميع الشركات؛ بل خصص سيرتك الذاتية لتتحدث بلغة الوظيفة التي تتقدم إليها، مع إبراز المهارات والخبرات الأكثر ارتباطاً بمتطلبات الدور الوظيفي.",
        "The first step toward building a successful CV is defining your career target precisely before writing a single word. Never send one generic version to every company; instead, tailor your CV to speak the language of the role you are applying for, highlighting the most relevant skills and experiences."
      ],
      [
        "في رأس الصفحة، ضع معلومات التواصل الأساسية بوضوح تام دون مبالغة أو زخارف غير ضرورية. يجب أن يتضمن هذا القسم اسمك الكامل بخط بارز، المسمى الوظيفي المستهدف، رقم هاتفك المتاح للاتصال، بريدك الإلكتروني الرسمي، بالإضافة إلى رابط حسابك الاحترافي على منصة لينكد إن أو معرض أعمالك الرقمي.",
        "At the top of the page, place essential contact details clearly without clutter or unnecessary decorations. This section must include your full name in bold typography, target job title, reachable phone number, professional email address, and a link to your LinkedIn profile or digital portfolio."
      ],
      [
        "يأتي بعد ذلك قسم الملخص المهني، وهو بمثابة إعلان تسويقي مكثف من ثلاثة إلى أربعة أسطر يلخص سنوات خبرتك، أبرز تخصصاتك، وأهم إنجاز رقمي حققته في مسيرتك. تجنب العبارات الإنشائية المستهلكة مثل 'أبحث عن فرصة عمل في بيئة محفزة'، واستبدلها بوصف دقيق للقيمة التي ستضيفها للشركة.",
        "Next comes the professional summary, acting as a concise three-to-four-line pitch summarizing your years of experience, core specialties, and top measurable achievement. Avoid overused clichés like 'seeking a challenging role in a dynamic environment,' and replace them with a precise statement of the value you bring."
      ],
      [
        "عند صياغة قسم الخبرات العملية، التزم دائماً بالترتيب الزمني العكسي بحيث تبدأ بأحدث وظيفة شغلتها وتعود للخلف. اذكر اسم الشركة، المسمى الوظيفي، وتاريخ البداية والنهاية بوضوح، ثم اكتب تحت كل وظيفة من ثلاث إلى خمس نقاط مركزة تشرح مسؤولياتك وإنجازاتك.",
        "When drafting the work experience section, always follow reverse chronological order, starting with your most recent role and working backward. Clearly state the company name, job title, and employment dates, followed by three to five focused bullet points detailing your responsibilities and achievements."
      ],
      [
        "السر الحقيقي الذي يميز السيرة الذاتية الاحترافية عن التقليدية هو التحول من سرد المهام اليومية إلى إبراز الإنجازات بالأرقام. بدلاً من كتابة 'مسؤول عن إدارة حسابات التواصل الاجتماعي'، اكتب 'زيادة التفاعل العضوي على منصات التواصل بنسبة 45% خلال ستة أشهر وجذب 12 ألف متابع جديد'.",
        "The real secret separating an exceptional CV from an average one is shifting from listing daily duties to highlighting quantified achievements. Instead of writing 'Responsible for managing social media accounts,' write 'Increased organic social media engagement by 45% within six months, attracting 12,000 new followers.'"
      ],
      [
        "استخدم أفعال الحركة القوية في بداية كل نقطة لوصف دورك القيادي والتنفيذي، مثل: طوّرت، قُدت، أنشأت، حسّنت، قلّصت، حققت، ونفّذت. هذه الأفعال تمنح القارئ انطباعاً مباشراً بالمبادرة والقدرة على إحداث تغيير ملموس داخل بيئة العمل.",
        "Use strong action verbs at the beginning of every bullet point to convey ownership and execution, such as: Developed, Led, Created, Optimized, Reduced, Achieved, and Implemented. These verbs give the reader an immediate impression of initiative and tangible impact."
      ],
      [
        "في قسم التعليم والمؤهلات الأكاديمية، اذكر درجتك العلمية، اسم الجامعة أو المعهد، وسنة التخرج. إذا كنت صاحب خبرة عملية تتجاوز ثلاث سنوات، اجعل هذا القسم مختصراً أسفل الخبرات، أما إذا كنت حديث التخرج فيمكنك إبراز التقدير العام ومشروع التخرج بتفصيل أكبر.",
        "In the education section, list your degree, university or institution name, and graduation year. If you have over three years of work experience, keep this section concise below your experience; if you are a fresh graduate, highlight your GPA and graduation project in greater detail."
      ],
      [
        "قسم المهارات يجب أن يكون مقسماً بذكاء بين المهارات التقنية المتخصصة والمهارات الشخصية الأساسية. اختر المهارات التي تتقنها فعلياً وتتماشى مع الوصف الوظيفي، وتجنب وضع أشرطة التقييم المئوية أو النجوم لأنها غير دقيقة ولا تفهمها أنظمة الفرز الآلي.",
        "The skills section should be smartly divided between specialized technical hard skills and essential interpersonal soft skills. Select skills you genuinely master that align with the job description, and avoid percentage bars or star ratings as they are subjective and unreadable by automated screening systems."
      ],
      [
        "حافظ على طول السيرة الذاتية في صفحة واحدة إذا كانت خبرتك أقل من سبع سنوات، ولا تتجاوز صفحتين كحد أقصى لأصحاب الخبرات الطويلة والقيادية. استخدم هوامش مريحة ومسافات بيضاء كافية بين الفقرات حتى لا تبدو الصفحة مزدحمة ومجهدة للعين.",
        "Keep your CV to a single page if you have less than seven years of experience, and never exceed two pages for senior or executive roles. Use comfortable margins and sufficient white space between sections so the page never looks crowded or visually exhausting."
      ],
      [
        "قبل إرسال السيرة الذاتية، قم بمراجعتها لغوياً وإملائياً أكثر من مرة، واطلب من صديق أو زميل قراءتها لاكتشاف أي أخطاء غير مقصودة. واحفظ الملف دائماً بصيغة PDF باسم احترافي واضح مثل 'Ahmed-Ali-CV.pdf' لضمان ثبات الخطوط والتنسيق على جميع الأجهزة.",
        "Before sending your CV, proofread it thoroughly for grammar and spelling errors, and ask a colleague or friend to review it for fresh perspective. Always save the final document as a PDF with a clean file name like 'Alex-Morgan-CV.pdf' to preserve fonts and layout across all devices."
      ]
    ]
  },
   {
    slug: "fresh-graduate-first-job",
    title: [
      "دليل حديث التخرج للحصول على أول وظيفة بدون خبرة سابقة",
      "A Fresh Graduate's Complete Guide to Landing the First Job Without Experience"
    ],
    desc: [
      "استراتيجيات عملية لإبراز مشاريع التخرج والكورسات والأنشطة الطلابية لإقناع الشركات بكفاءتك وإمكاناتك.",
      "Practical strategies to showcase graduation projects, courses, and student activities to prove your potential to employers."
    ],
    body: [
      [
        "يواجه معظم حديثي التخرج معضلة متكررة عند البحث عن عمل: الشركات تطلب خبرة سابقة، والخريج يحتاج إلى وظيفة ليكتسب تلك الخبرة. لكن الحقيقة التي يغفل عنها الكثيرون هي أن الشركات عند تعيين حديثي التخرج لا تبحث عن سنوات خبرة طويلة، بل تبحث عن الشغف، سرعة التعلم، والقدرة على التطبيق العملي.",
        "Most fresh graduates face a classic dilemma when job hunting: companies ask for prior experience, while graduates need a job to gain that experience. However, when hiring entry-level talent, companies look for passion, fast learning ability, and practical application rather than years of tenure."
      ],
      [
        "للتعويض عن غياب الخبرة الوظيفية الرسمية، يجب إعادة ترتيب أولويات السيرة الذاتية بحيث يظهر قسم التعليم ومشاريع التخرج في المقدمة بعد الملخص المهني مباشرة. تعامل مع مشروع تخرجك كأنه مشروع عمل حقيقي نفذته لصالح عميل، واشرح المشكلة التي حلها المشروع والأدوات والتقنيات التي استخدمتها.",
        "To compensate for the lack of formal job experience, reorder your CV sections so that education and graduation projects appear right after your summary. Treat your graduation project as a real-world business deliverable, explaining the problem it solved and the tools or technologies you utilized."
      ],
      [
        "الأنشطة الطلابية، النوادي الجامعية، والعمل التطوعي تمثل بيئة عمل مصغرة تثبت امتلاكك لمهارات التواصل، العمل الجماعي، إدارة الوقت، والقيادة. إذا كنت قد شاركت في تنظيم فعالية جامعية أو إدارة فريق طلابي أو التطوع في مبادرة مجتمعية، فاذكر ذلك مع توضيح حجم الإنجاز بالأرقام.",
        "Student activities, university clubs, and volunteering serve as a miniature workplace proving your communication, teamwork, time management, and leadership abilities. If you organized a campus event, led a student committee, or volunteered in a community initiative, highlight it with quantified outcomes."
      ],
      [
        "التدريب الصيفي والدورات التدريبية المعتمدة يرفعان من قيمة ملفك المهني بشكل كبير. لا تكتفِ بكتابة اسم الكورس فقط، بل أضف سطراً يوضح المهارة العملية أو المشروع التطبيقي الذي أنجزته خلال الدورة التدريبية لتثبت أنك طبقت ما تعلمته.",
        "Summer internships and recognized training courses significantly elevate your profile. Do not just list the course title; add a brief line describing the practical skill or capstone project you completed during the training to prove hands-on application."
      ],
      [
        "عند إرسال سيرتك الذاتية عبر البريد الإلكتروني، اكتب رسالة تعريفية قصيرة ومخصصة لكل شركة تذكر فيها اسم الوظيفة، سبب إعجابك بنشاط الشركة، وأبرز مهارتين تمتلكهما وتناسبان احتياجاتهم. الرسالة المخصصة تضاعف فرص فتح ملفك مقارنة بالرسائل المنسوخة.",
        "When emailing your CV, write a short, tailored cover note for each company mentioning the role title, why you admire their work, and two standout skills you bring to their team. Personalized outreach doubles your chances of getting noticed compared to generic mass emails."
      ]
    ]
  },
  {
    slug: "ats-friendly-resume",
    title: [
      "ما هو نظام ATS وكيف تجعل سيرتك الذاتية تتخطاه بنسبة 100%؟",
      "What Is an ATS and How to Make Your Resume Pass Screening with 100% Precision?"
    ],
    desc: [
      "تعرف على أسرار عمل أنظمة تتبع المتقدمين وكيفية اختيار الكلمات المفتاحية والتنسيق المثالي لتجنب الرفض الآلي.",
      "Learn the secrets behind Applicant Tracking Systems and how to choose the right keywords and layout to avoid auto-rejection."
    ],
    body: [
      [
        "تعتمد أكثر من 90% من الشركات الكبرى والمتوسطة ووكالات التوظيف حول العالم على أنظمة تتبع المتقدمين المعروفة اختصاراً باسم ATS لفرز مئات السير الذاتية التي تصلها يومياً. يعمل هذا النظام كفلتر رقمي ذكي يقرأ محتوى السيرة الذاتية ويقارنها بمتطلبات الوظيفة قبل أن يراها أي مسؤول توظيف بشري.",
        "Over 90% of large and mid-sized companies as well as recruitment agencies worldwide rely on Applicant Tracking Systems (ATS) to filter hundreds of daily applications. This software acts as a smart digital gatekeeper that parses CV content and scores it against job requirements before a human ever sees it."
      ],
      [
        "أهم خطوة لاجتياز فحص ATS هي تحليل الوصف الوظيفي بعناية قبل التقديم. استخرج الكلمات المفتاحية المتكررة والمهارات الأساسية المطلوبة في الإعلان، ثم ادمجها بشكل طبيعي وصادق داخل ملخصك المهني، خبراتك العملية، وقسم المهارات.",
        "The single most important step to passing ATS screening is carefully analyzing the job description before applying. Extract recurring keywords and core required skills from the listing, then weave them naturally and truthfully into your summary, work experience, and skills section."
      ],
      [
        "من ناحية التصميم، تجنب تماماً استخدام الجداول المتداخلة، الأعمدة المعقدة، مربعات النصوص العائمة، أو الرسوم البيانية التي تقيس مستوى المهارات بالنجوم والأشرطة. هذه العناصر تسبب ارتباكاً لبرامج القراءة الآلية وتؤدي إلى تداخل الكلمات أو اختفائها.",
        "From a design perspective, strictly avoid nested tables, complex multi-layered columns, floating text boxes, or visual charts measuring skill levels with stars and bars. These elements confuse parsing algorithms and cause words to scramble or disappear."
      ],
      [
        "احفظ ملفك دائماً بصيغة PDF نصي قابل للتحديد والنسخ (وليس صورة ممسوحة ضوئياً)، وتأكد من إمكانية تحديد النص بالماوس داخل الملف. جميع القوالب في منشئ السيرة الذاتية بموقعنا مصممة لتكون متوافقة تماماً مع أنظمة الفرز الآلي.",
        "Always save your file as a selectable, text-based PDF (never a scanned image), ensuring you can highlight the text with your cursor. All templates in our CV Builder are engineered to be fully compatible with modern Applicant Tracking Systems."
      ],
      [
        "قبل الضغط على زر التقديم، استخدم أداة 'فحص التوافق مع الوظيفة (JD Match)' المدمجة في موقعنا لمقارنة سيرتك الذاتية بنص إعلان الوظيفة ومعرفة الكلمات المفتاحية الناقصة لإضافتها فوراً ورفع نسبة قبولك.",
        "Before hitting submit, use the built-in 'JD Match' tool on our platform to compare your CV against any job listing and uncover missing keywords so you can add them instantly and maximize your interview chances."
      ]
    ]
  },
  {
    slug: "how-to-merge-cv-and-certificates-pdf",
    title: [
      "كيف تدمج السيرة الذاتية والشهادات في ملف PDF واحد باحترافية وأمان؟",
      "How to Merge Your CV and Certificates into One Professional PDF Safely"
    ],
    desc: [
      "لماذا تطلب الشركات والمؤسسات ملفاً واحداً وكيف ترتب مستنداتك وتضغط حجمها بسهولة دون فقدان الجودة.",
      "Why employers and institutions request a single file and how to organize and compress your documents without losing quality."
    ],
    body: [
      [
        "عند التقديم على الوظائف الحكومية، المنح الدراسية، أو الشركات الكبرى، غالباً ما تطلب بوابات التوظيف رفع جميع المستندات في ملف PDF واحد فقط. إرسال ملف واحد منظم يعكس درجة عالية من الاحترافية والاهتمام بالتفاصيل ويوفر على مسؤول التوظيف عناء فتح عشرات الملفات المتفرقة.",
        "When applying for corporate roles, government positions, or scholarships, application portals frequently require uploading all credentials in a single PDF file. Submitting one well-organized document reflects professionalism, attention to detail, and saves recruiters from opening dozens of scattered files."
      ],
      [
        "الترتيب المنطقي للمستندات داخل الملف الموحد يلعب دوراً مهماً في ترك انطباع إيجابي. ابدأ دائماً بالسيرة الذاتية في الصفحات الأولى، تليها رسالة التغطية إن وجدت، ثم شهادة التخرج الجامعية، وبعدها الشهادات التدريبية والمهنية مرتبة من الأحدث والأكثر صلة بالوظيفة إلى الأقدم.",
        "Logical ordering within a merged file plays a major role in creating a positive impression. Always start with your CV on the opening pages, followed by a cover letter if applicable, then your academic degree, and finally training and professional certificates ordered from most recent and relevant to oldest."
      ],
      [
        "الخصوصية والأمان عنصران في غاية الأهمية عند التعامل مع مستنداتك الرسمية التي تحتوي على بياناتك الشخصية وأرقام هويتك. احرص دائماً على استخدام أدوات موثوقة تعالج ملفاتك محلياً داخل متصفحك دون رفعها إلى خوادم خارجية مجهولة.",
        "Privacy and security are paramount when handling official documents containing personal details and ID numbers. Always use trusted tools that process your files locally inside your browser without uploading them to unknown external servers."
      ],
      [
        "يوفر لك 'استوديو PDF' وأداة 'ضغط الصور' في قسم أدوات التوظيف بموقعنا حلاً مجانياً وسريعاً لدمج السيرة الذاتية مع كافة شهاداتك وترتيب الصفحات وضغط حجم الملف النهائي في ثوانٍ معدودة وبخصوصية كاملة.",
        "The 'PDF Studio' and 'Image Compressor' in our Career Tools section offer a fast, free solution to merge your CV with all your certificates, reorder pages, and compress the final file size in seconds with complete privacy."
      ]
    ]
  },
  {
    slug: "ace-job-interview-questions",
    title: [
      "أهم 10 أسئلة في المقابلات الشخصية وإجاباتها النموذجية لإقناع لجنة التوظيف",
      "Top 10 Job Interview Questions and Model Answers to Impress Hiring Managers"
    ],
    desc: [
      "تعلم كيف تجيب بذكاء وثقة على أصعب أسئلة المقابلات الشخصية مثل 'حدثني عن نفسك' و'ما هي نقاط ضعفك'.",
      "Learn how to answer the toughest interview questions like 'Tell me about yourself' and 'What are your weaknesses' with confidence."
    ],
    body: [
      [
        "الحصول على دعوة لإجراء مقابلة شخصية يعني أن سيرتك الذاتية نجحت في إقناع الشركة بكفاءتك المبدئية، والآن حان دور مهاراتك في التواصل والثقة بالنفس لحسم القرار لصالحك. الاستعداد المسبق لأشهر الأسئلة المتكررة يزيل التوتر ويجعل إجاباتك منظمة ومقنعة.",
        "Receiving an interview invitation means your CV successfully convinced the company of your initial qualifications; now your communication skills and confidence take center stage to seal the deal. Preparing ahead for common questions eliminates anxiety and keeps your answers structured."
      ],
      [
        "السؤال الأول والأكثر شيوعاً هو 'حدثني عن نفسك'. لا تسرد قصة حياتك منذ الطفولة، بل استخدم قاعدة (الحاضر - الماضي - المستقبل): ابدأ بدورك الحالي وأبرز مهاراتك، ثم اذكر بإيجاز خبراتك أو دراستك السابقة، واختم بـسبب حماسك لهذه الوظيفة تحديداً.",
        "The first and most common question is 'Tell me about yourself.' Avoid narrating your life story from childhood; instead, use the Present-Past-Future formula: start with your current role and top skills, briefly highlight past experience or education, and conclude with why you are excited about this specific role."
      ],
      [
        "عند مواجهة الأسئلة السلوكية التي تبدأ بعبارة 'احكِ لي عن موقف واجهت فيه مشكلة...'، استخدم تقنية STAR العالمية: اشرح الموقف (Situation)، المهمة المطلوبة (Task)، الإجراء الذي اتخذته (Action)، والنتيجة الإيجابية التي تحققت (Result).",
        "When facing behavioral questions starting with 'Tell me about a time you faced a challenge...', apply the global STAR method: outline the Situation, the Task required, the Action you took, and the positive Result achieved."
      ],
      [
        "في نهاية المقابلة، غالباً ما يتيح لك المحاور الفرصة بقول 'هل لديك أي أسئلة لنا؟'. إجابتك بـ 'لا' تعطي انطباعاً بضعف الاهتمام؛ لذا جهز سؤالين ذكيين حول مؤشرات النجاح في هذا الدور خلال أول ثلاثة أشهر أو ثقافة الفريق.",
        "At the end of the interview, the interviewer will likely ask 'Do you have any questions for us?' Saying 'No' signals a lack of interest; prepare two thoughtful questions about success metrics for the role in the first 90 days or team culture."
      ]
    ]
  },
  {
    slug: "salary-negotiation-guide",
    title: [
      "فن التفاوض على الراتب: كيف تحصل على العرض المالي الذي تستحقه بثقة؟",
      "The Art of Salary Negotiation: How to Get the Compensation You Deserve Confidently"
    ],
    desc: [
      "استراتيجيات احترافية لتحديد قيمتك السوقية والرد على سؤال الراتب المتوقع دون خسارة الفرصة الوظيفية.",
      "Professional strategies to benchmark your market value and answer salary expectations without losing the offer."
    ],
    body: [
      [
        "يتردد الكثير من الباحثين عن عمل في التفاوض على الراتب خوفاً من تراجع الشركة عن العرض الوظيفي، لكن الحقيقة أن الشركات تتوقع التفاوض وتضع هامشاً مرناً في ميزانيتها لكل وظيفة. التفاوض المهذب والمبني على حقائق يظهر نضجك المهني وثقتك بقيمتك المضافة.",
        "Many job seekers hesitate to negotiate salary out of fear of losing the offer, yet companies expect negotiation and build a flexible range into their budget for every role. Polite, data-backed negotiation demonstrates professional maturity and confidence in your value."
      ],
      [
        "القاعدة الذهبية الأولى هي ألا تدخل أي مفاوضات دون بحث مسبق عن متوسط الرواتب في مجالك ومستوى خبرتك وموقعك الجغرافي. استخدم مواقع الرواتب العالمية، تقارير التوظيف السنوية، واسأل زملاءك في الصناعة لتحديد نطاق سعري عادل وواقعي.",
        "The first golden rule is never to enter negotiations without researching average salaries for your role, experience level, and location. Use salary benchmarks, annual industry reports, and peer insights to establish a fair, realistic range."
      ],
      [
        "لا تنظر إلى الراتب الأساسي فقط كمعيار وحيد للعرض الوظيفي؛ فالحزمة التعويضية الشاملة تشمل التأمين الطبي والاجتماعي، المكافآت السنوية، بدل المواصلات أو السكن، مرونة العمل عن بُعد، وميزانية التدريب والتطوير المهني.",
        "Never evaluate a job offer solely on base salary; total compensation includes health insurance, annual bonuses, transportation or housing allowances, remote work flexibility, and professional training budgets."
      ],
      [
        "استخدم أداة 'حاسبة الراتب الصافي' و'محول العملات' في موقعنا لحساب صافي دخلك الفعلي بعد الضرائب والتأمينات بدقة قبل اتخاذ قرارك النهائي.",
        "Use the 'Net Salary Calculator' and 'Currency Converter' on our site to accurately calculate your real take-home pay after taxes and deductions before making your final decision."
      ]
    ]
  },
  {
    slug: "linkedin-profile-optimization",
    title: [
      "كيف تحوّل حسابك على LinkedIn إلى مغناطيس يجذب مسؤولي التوظيف؟",
      "How to Optimize Your LinkedIn Profile to Attract Recruiters Automatically"
    ],
    desc: [
      "خطوات عملية لتحسين العنوان الرئيسي والملخص والكلمات المفتاحية في لينكد إن لتظهر في أول نتائج بحث الشركات.",
      "Actionable steps to optimize your LinkedIn headline, summary, and keywords so you rank first in recruiter searches."
    ],
    body: [
      [
        "لم يعد البحث عن وظيفة يقتصر على إرسال السيرة الذاتية وانتظار الرد؛ فاليوم يبحث أكثر من 85% من مسؤولي التوظيف عن المرشحين المناسبين مباشرة عبر منصة LinkedIn باستخدام كلمات مفتاحية محددة. تحسين حسابك يجعلك تظهر في مقدمة نتائج البحث دون عناء.",
        "Job hunting is no longer just sending CVs and waiting; today over 85% of recruiters actively source candidates directly on LinkedIn using targeted keywords. Optimizing your profile places you at the top of search results effortlessly."
      ],
      [
        "ابدأ بصورة شخصية احترافية واضحة بإضاءة جيدة وخلفية هادئة مع ابتسامة ودودة، بالإضافة إلى صورة غلاف (Banner) تعبر عن مجال تخصصك. الحسابات التي تحتوي على صورة احترافية تحصل على مشاهدات أكثر بـ 14 ضعفاً من الحسابات الأخرى.",
        "Start with a crisp, well-lit professional headshot against a clean background with an approachable smile, paired with a cover banner reflecting your industry. Profiles with professional photos receive up to 14 times more views."
      ],
      [
        "العنوان الرئيسي (Headline) أسفل اسمك هو أهم مساحة للكلمات المفتاحية في حسابك بالكامل. لا تكتفِ بكتابة مسماك الوظيفي الحالي فقط، بل اجمع بين المسمى الوظيفي، أبرز تخصصاتك، والقيمة التي تقدمها مفصولة بشرطة عمودية.",
        "The headline beneath your name is the most valuable keyword real estate on your entire profile. Do not just list your current job title; combine your role, core specialties, and value proposition separated by vertical bars."
      ],
      [
        "في قسم النبذة التعريفية (About)، اكتب بأسلوب المتكلم (أنا) قصة مهنية جذابة تلخص خبرتك، أهم إنجازاتك الرقمية، المهارات التقنية التي تتقنها، وطريقة التواصل المباشر معك. اجعل الفقرات قصيرة ومريحة للقراءة السريعة.",
        "In the About section, write in the first person to tell an engaging career story summarizing your expertise, top quantified achievements, core tools, and how to contact you directly. Keep paragraphs short for effortless skimming."
      ]
    ]
  },
  {
    slug: "remote-work-guide-2026",
    title: [
      "دليل العمل عن بُعد في 2026: كيف تجد وظيفة دولية بالدولار من منزلك؟",
      "The 2026 Remote Work Guide: How to Land an International Remote Job from Home"
    ],
    desc: [
      "أفضل المنصات والاستراتيجيات للحصول على وظائف عن بُعد مع شركات عالمية وتجهيز ملفك الشخصي للعمل الدولي.",
      "Top platforms and strategies to land remote positions with global companies and prepare your profile for international work."
    ],
    body: [
      [
        "أصبح العمل عن بُعد واقعاً راسخاً في الاقتصاد الرقمي الحديث، مما فتح الباب أمام الكفاءات العربية للعمل مع شركات عالمية في أوروبا وأمريكا والخليج برواتب مجزية دون الحاجة للسفر أو الانتقال. لكن المنافسة العالمية تتطلب استعداداً احترافياً من نوع خاص.",
        "Remote work has become a permanent pillar of the modern digital economy, opening doors for talent everywhere to work with global companies in Europe, North America, and the Gulf for competitive pay without relocating. However, global competition demands specialized preparation."
      ],
      [
        "أول متطلب للعمل مع الشركات الدولية هو إتقان التواصل الكتابي والشفهي باللغة الإنجليزية المهنية، بالإضافة إلى إعداد سيرة ذاتية باللغة الإنجليزية متوافقة مع المعايير العالمية وخالية من الأخطاء اللغوية.",
        "The first requirement for international remote roles is strong written and verbal communication in professional English, paired with an English CV tailored to global standards and free of grammatical errors."
      ],
      [
        "تعود على استخدام أدوات التعاون والعمل عن بُعد القياسية مثل Slack للتواصل، Zoom للاجتماعات، Notion للتوثيق، وTrello أو Jira لإدارة المشاريع، واذكر إتقانك لها في قسم المهارات.",
        "Become proficient in standard remote collaboration tools such as Slack for messaging, Zoom for meetings, Notion for documentation, and Trello or Jira for project tracking, and list them in your skills section."
      ],
      [
        "ابحث عن الفرص في منصات متخصصة في الوظائف عن بُعد مثل We Work Remotely و Remote.co و Otta و Wellfound بالإضافة إلى فلتر Remote على منصة LinkedIn، وقدم مبكراً فور نشر الإعلان.",
        "Search for opportunities on dedicated remote job boards such as We Work Remotely, Remote.co, Otta, and Wellfound alongside LinkedIn's Remote filter, and apply early as soon as listings go live."
      ]
    ]
  },
  {
    slug: "writing-persuasive-cover-letter",
    title: [
      "كيف تكتب رسالة تقديم (Cover Letter) مقنعة تجعل مسؤول التوظيف يفتح سيرتك فوراً؟",
      "How to Write a Persuasive Cover Letter That Makes Recruiters Open Your CV Immediately"
    ],
    desc: [
      "قوالب ونصائح عملية لصياغة رسالة تغطية احترافية مختصرة تربط مهاراتك باحتياجات الشركة وتضاعف فرص قبولك.",
      "Practical templates and tips for crafting a concise, persuasive cover letter that connects your skills to company needs."
    ],
    body: [
      [
        "يتساءل الكثيرون هل ما زالت رسالة التقديم (Cover Letter) مهمة في عصر التقديم السريع؟ الإجابة هي نعم وبقوة؛ فبينما تعرض السيرة الذاتية تاريخك المهني بالأرقام، تمنحك رسالة التقديم مساحة إنسانية ذكية لتشرح شغفك بالوظيفة وسبب كونك المرشح المثالي.",
        "Many applicants wonder if cover letters still matter in the era of one-click applications. The answer is a resounding yes; while your CV presents your career history, a cover letter gives you a human voice to explain your motivation and why you are the ideal fit."
      ],
      [
        "تجنب الرسائل الطويلة المملة التي تكرر محتوى السيرة الذاتية حرفياً. الرسالة المثالية تتكون من ثلاث فقرات قصيرة لا تتجاوز 200 إلى 250 كلمة إجمالاً، بحيث يمكن قراءتها في أقل من دقيقة واحدة.",
        "Avoid lengthy, boring letters that merely repeat your CV word for word. An ideal cover letter consists of three short paragraphs totaling 200 to 250 words, allowing recruiters to read it in under a minute."
      ],
      [
        "في الفقرة الثانية، اختر أهم متطلبين في إعلان الوظيفة واشرح كيف نجحت في تحقيقهما في عملك السابق مع ذكر نتيجة رقمية ملموسة. اربط خبرتك مباشرة بالمشكلة التي تسعى الشركة لحلها من خلال هذا التعيين.",
        "In the second paragraph, pick the top two requirements from the job description and demonstrate how you delivered them in past roles with concrete metrics. Connect your experience directly to the problem the company wants to solve."
      ],
      [
        "يمكنك استخدام أداة 'توليد رسالة التقديم (Pitch)' المجانية في قسم أدوات التوظيف بموقعنا لإنشاء رسالة احترافية مخصصة باللغتين العربية والإنجليزية في ثوانٍ معدودة.",
        "You can use our free 'Application Pitch Generator' in the Career Tools section to craft a tailored professional cover note in Arabic or English within seconds."
      ]
    ]
  },
  {
    slug: "essential-career-skills-2026",
    title: [
      "أهم المهارات المطلوبة في سوق العمل لعام 2026 وكيف تطورها مجاناً",
      "Most In-Demand Career Skills in 2026 and How to Master Them for Free"
    ],
    desc: [
      "تعرف على مزيج المهارات التقنية والذكاء الاصطناعي والمهارات الشخصية التي تبحث عنها الشركات الكبرى اليوم.",
      "Discover the blend of technical, AI literacy, and soft skills that top employers are hiring for today."
    ],
    body: [
      [
        "يشهد سوق العمل العالمي تحولاً متسارعاً بفعل ثورة الذكاء الاصطناعي والأتمتة، مما جعل التطوير المستمر للمهارات ضرورة للبقاء في دائرة المنافسة. الشركات اليوم تبحث عن الموظف المرن الذي يجمع بين التخصص الدقيق والقدرة على توظيف الأدوات الرقمية الحديثة.",
        "The global job market is undergoing rapid transformation driven by AI and automation, making continuous upskilling essential to stay competitive. Employers today seek adaptable professionals who combine domain expertise with fluency in modern digital tools."
      ],
      [
        "تأتي مهارة 'توظيف أدوات الذكاء الاصطناعي في العمل' في صدارة المهارات المطلوبة في جميع التخصصات، وليس في البرمجة فقط. القدرة على استخدام الذكاء الاصطناعي لتسريع البحث، تحليل البيانات، صياغة التقارير، وتوليد الأفكار تضاعف إنتاجيتك اليومية.",
        "AI literacy and prompt engineering top the list of in-demand skills across all industries, not just software development. Knowing how to leverage AI tools to accelerate research, data analysis, reporting, and ideation multiplies daily productivity."
      ],
      [
        "مهارة تحليل البيانات واتخاذ القرارات المبنية على الأرقام أصبحت مطلوبة في التسويق، المبيعات، الموارد البشرية، والإدارة. إتقان برامج مثل Excel المتقدم، Power BI، أو Google Analytics يمنحك ميزة تنافسية قوية في أي شركة.",
        "Data literacy and data-driven decision-making are now required across marketing, sales, HR, and management. Mastering tools like Advanced Excel, Power BI, or Google Analytics gives you a strong competitive edge in any organization."
      ],
      [
        "يمكنك تعلم معظم هذه المهارات مجاناً عبر منصات عالمية مرموقة مثل Coursera و edX و Google Digital Garage و Microsoft Learn، وتطبيق ما تتعلمه في مشاريع عملية تضيفها فوراً إلى سيرتك الذاتية.",
        "You can master most of these skills for free through reputable global platforms like Coursera, edX, Google Digital Garage, and Microsoft Learn, applying what you learn in practical projects you can immediately add to your CV."
      ]
    ]
  }
  ,
  {
    slug: "compress-resize-cv-pdf-photo",
    title: [
      "كيف تقلل حجم ملف السيرة الذاتية وصورتك الشخصية دون فقدان الجودة للرفع على مواقع التوظيف؟",
      "How to Compress and Resize Your CV PDF and Profile Photo Without Losing Quality"
    ],
    desc: [
      "تعلم أسرع الطرق المجانية لضغط حجم ملفات PDF والصور لتتوافق مع قيود الحجم في بوابات التوظيف الإلكترونية.",
      "Learn the fastest free methods to compress PDF files and profile photos to meet strict file size limits on job portals."
    ],
    body: [
      [
        "تفرض معظم مواقع التوظيف وبوابات التقديم للشركات حداً أقصى لحجم الملفات المرفوعة يتراوح غالباً بين 1 و2 ميجابايت. وإذا تجاوز حجم سيرتك الذاتية أو صورتك الشخصية هذا الحد، فقد يرفض النظام طلبك تلقائياً.",
        "Most job boards and corporate application portals enforce a strict maximum upload limit, typically between 1MB and 2MB. If your CV PDF or profile photo exceeds this threshold, the portal may reject your submission automatically."
      ],
      [
        "السبب الرئيسي وراء تضخم حجم ملف السيرة الذاتية هو إدراج صور شخصية عالية الدقة ملتقطة بكاميرات حديثة يتجاوز حجمها عدة ميجابايت، أو دمج شهادات ممسوحة ضوئياً بدقة مبالغ فيها.",
        "The primary culprit behind bloated CV files is embedding high-resolution profile photos taken on modern smartphones or merging scanned certificates saved at unnecessarily high DPI."
      ],
      [
        "الحل المثالي يبدأ بضغط الصورة الشخصية قبل إضافتها إلى السيرة الذاتية. تقليل أبعاد الصورة إلى 400×400 بكسل وضبط جودة الضغط عند 75% يخفض حجمها من 4 ميجابايت إلى أقل من 60 كيلوبايت دون أي فرق ملحوظ للعين.",
        "The ideal solution starts with compressing your profile photo before inserting it into your CV. Resizing the image to 400x400 pixels and setting compression quality to 75% shrinks it from 4MB to under 60KB with zero visible loss."
      ],
      [
        "أما بالنسبة للشهادات والوثائق الداعمة، فتجنب حفظها كصور خام كبيرة الحجم، وحولها أولاً إلى ملفات PDF خفيفة ثم ادمجها في مستند واحد مرتب يسهل على مسؤول التوظيف تصفحه.",
        "For certificates and supporting documents, avoid saving them as large raw image files; convert them into lightweight PDFs first and merge them into a single organized file for easy recruiter review."
      ],
      [
        "استخدام أدوات الضغط التي تعمل داخل المتصفح مباشرة يحافظ على خصوصية مستنداتك الرسمية، فلا تحتاج إلى رفع شهاداتك أو بياناتك الشخصية إلى خوادم خارجية غير معروفة.",
        "Using browser-based compression utilities keeps your official documents completely private, eliminating the need to upload sensitive certificates or personal records to unknown third-party servers."
      ],
      [
        "بعد ضغط الملف، افتحه على شاشة الحاسوب والهاتف المحمول وقم بتكبير النصوص للتأكد من بقاء الحروف حادة وواضحة تماماً وخالية من التشويش.",
        "After compressing your file, open it on both desktop and mobile screens and zoom in on the text to verify that every letter remains crisp, sharp, and free of pixelation."
      ],
      [
        "تأكد أيضاً من أن اسم الملف النهائي قصير وخالٍ من الرموز الخاصة أو المسافات الطويلة، مثل 'Mohamed-Hassan-CV.pdf'، لضمان توافقه مع جميع أنظمة الخوادم.",
        "Also make sure the final file name is concise and free of special characters or long spaces, such as 'Sarah-Jenkins-CV.pdf', ensuring full compatibility across all server systems."
      ],
      [
        "الاحتفاظ بنسختين من سيرتك الذاتية — نسخة عالية الجودة للطباعة الورقية ونسخة مضغوطة خفيفة للتقديم الإلكتروني — يضمن لك الجاهزية التامة لأي موقف وظيفي.",
        "Keeping two versions of your CV—a high-resolution copy for physical printing and a lightweight compressed copy for online portals—ensures you are prepared for every hiring scenario."
      ],
      [
        "تذكر أن سرعة فتح ملفك لدى مسؤول التوظيف تعكس احترافيتك، فالملف الخفيف يفتح في أجزاء من الثانية حتى على اتصالات الإنترنت البطيئة.",
        "Remember that how quickly your file loads for a recruiter reflects your professionalism; a lightweight PDF opens instantaneously even on slower mobile connections."
      ],
      [
        "بتطبيق هذه الخطوات البسيطة، ستتجاوز عقبة حجم الملفات في ثوانٍ وتضمن وصول سيرتك الذاتية كاملة وبأفضل مظهر بصري ممكن.",
        "By following these straightforward steps, you will overcome upload size barriers in seconds and guarantee your CV arrives intact with optimal visual clarity."
      ]
    ]
  },
  {
    slug: "explain-employment-gaps-on-cv",
    title: [
      "كيف تشرح فترات الانقطاع عن العمل في السيرة الذاتية بذكاء دون التأثير على فرصك؟",
      "How to Explain Employment Gaps on Your CV Without Hurting Your Chances"
    ],
    desc: [
      "استراتيجيات احترافية للتعامل مع فترات التوقف الوظيفي وتحويلها إلى نقاط قوة تثبت تطورك المستمر.",
      "Professional strategies for addressing career breaks and framing them as periods of growth, learning, and resilience."
    ],
    body: [
      [
        "المرور بفترة انقطاع عن العمل الوظيفي الرسمي هو أمر طبيعي وشائع في المسار المهني لكثير من المحترفين، سواء كان ذلك بسبب الدراسة، الظروف العائلية، السفر، أو البحث عن فرصة أفضل.",
        "Experiencing a period away from formal employment is a natural and common part of many professionals' career journeys, whether due to further education, family care, relocation, or searching for the right fit."
      ],
      [
        "أكبر خطأ يقع فيه الباحث عن عمل هو محاولة إخفاء الفجوة الزمنية بالتلاعب في التواريخ؛ لأن مراجعة الخلفية الوظيفية ستكشف ذلك فوراً وتؤدي لفقدان الثقة.",
        "The biggest mistake job seekers make is attempting to hide an employment gap by altering dates, as background checks uncover discrepancies immediately and erode employer trust."
      ],
      [
        "الطريقة الذكية هي التعامل مع فترة الانقطاع بشفافية وثقة، وإبراز الأنشطة البناءة التي قمت بها خلال تلك الفترة لتطوير مهاراتك والحفاظ على جاهزيتك المهنية.",
        "The smart approach is addressing the break with honesty and confidence, highlighting constructive activities you pursued during that time to sharpen your skills and stay industry-ready."
      ],
      [
        "إذا كنت قد حصلت على دورات تدريبية معتمدة أو شهادات مهنية أثناء فترة التوقف، فاذكرها بوضوح في قسم التعليم والتطوير مع تواريخ إتمامها لإثبات استثمارك لوقتك.",
        "If you completed accredited courses or earned professional certifications during your break, list them prominently in your education section with completion dates to prove productive use of time."
      ],
      [
        "العمل الحر، الاستشارات المستقلة، أو التطوع في مشاريع مجتمعية خلال فترة الانقطاع يُعد خبرة عملية حقيقية تستحق أن تُدرج ضمن قسم الخبرات تحت مسمى 'مستشار مستقل' أو 'متطوع'.",
        "Freelancing, independent consulting, or volunteering on community projects during a break counts as genuine work experience and deserves a place in your experience section under 'Independent Consultant' or 'Volunteer'."
      ],
      [
        "يمكنك أيضاً استخدام تنسيق السنوات فقط (مثل 2023 – 2025) بدلاً من الشهور الدقيقة إذا كانت الفجوات قصيرة لا تتجاوز بضعة أشهر، فهذا يقلل من لفت الانتباه غير الضروري.",
        "You can also list employment dates by year only (such as 2023 – 2025) rather than exact months when gaps are brief, reducing unnecessary visual focus on short transitions."
      ],
      [
        "استخدم السيرة الذاتية الهجينة التي تسلط الضوء على مهاراتك وإنجازاتك في الجزء العلوي من الصفحة، بحيث يرى مسؤول التوظيف قيمتك المهنية قبل النظر إلى التسلسل الزمني.",
        "Consider a hybrid CV layout that spotlights your core skills and key accomplishments in the upper half of the page, ensuring recruiters see your value before scanning dates."
      ],
      [
        "في رسالة التقديم المصاحبة للسيرة الذاتية، يمكنك الإشارة بإيجاز وإيجابية في جملة واحدة إلى فترة التفرغ وتأكيد حماسك الكامل للعودة بقوة وإضافة قيمة حقيقية للفريق.",
        "In your accompanying cover letter, you can briefly and positively reference the break in one sentence while emphasizing your renewed energy and readiness to contribute to the team."
      ],
      [
        "عندما تُسأل عن فترة الانقطاع في المقابلة الشخصية، أجب باختصار وهدوء دون تبرير مبالغ فيه، ثم انتقل سريعاً للحديث عن مهاراتك وكيف ستخدم الشركة في هذا الدور.",
        "When asked about the gap during an interview, answer concisely and calmly without over-explaining, then smoothly pivot to discussing your skills and how you will help the company succeed."
      ],
      [
        "الشركات الحديثة تقدر النضج والمرونة والصدق؛ وعندما تعرض مسيرتك بثقة واحترافية، تتحول فترة الانقطاع من عائق محتمل إلى دليل على قدرتك على التكيف والنمو.",
        "Modern employers value maturity, resilience, and honesty; when presented with confidence, a career break transforms from a perceived obstacle into evidence of adaptability and growth."
      ]
    ]
  },
  {
    slug: "build-professional-portfolio-remote-workers",
    title: [
      "كيف تبني معرض أعمال احترافي (Portfolio) يجذب الشركات العالمية وعملاء العمل الحر؟",
      "Building a Strong Professional Portfolio for Freelancers and Remote Workers"
    ],
    desc: [
      "خطوات عملية لإنشاء معرض أعمال رقمي مقنع يثبت مهاراتك بالأدلة العملية ويضاعف فرص قبولك في الوظائف عن بُعد.",
      "Actionable steps to create a compelling digital portfolio that proves your capabilities with real work samples and lands remote roles."
    ],
    body: [
      [
        "في سوق العمل عن بُعد والعمل الحر، لم تعد السيرة الذاتية وحدها كافية لإقناع العملاء والشركات الدولية؛ بل أصبح معرض الأعمال (Portfolio) هو الدليل العملي الحاسم على جودة عملك.",
        "In the remote work and freelancing landscape, a CV alone is rarely enough to convince international clients and employers; a strong portfolio serves as tangible proof of your work quality."
      ],
      [
        "معرض الأعمال ليس حكراً على المصممين والمبرمجين فقط، بل يمكن للكتاب، المسوقين، المحاسبين، مديري المشاريع، ومترجمي النصوص بناء معارض أعمال قوية تعرض دراسات حالة حقيقية لإنجازاتهم.",
        "Portfolios are not limited to designers and developers; writers, marketers, accountants, project managers, and translators can all build persuasive portfolios showcasing real case studies."
      ],
      [
        "القاعدة الذهبية في بناء معرض الأعمال هي التركيز على الجودة لا الكمية. اختر أفضل 4 إلى 6 مشاريع أنجزتها بعناية فائقة بدلاً من حشو المعرض بعشرات النماذج المتوسطة المستوى.",
        "The golden rule of portfolio building is prioritizing quality over quantity. Curate your top 4 to 6 standout projects rather than cluttering your showcase with dozens of average samples."
      ],
      [
        "لكل مشروع تعرضه، لا تكتفِ بوضع صورة أو رابط فقط؛ بل اكتب قصة قصيرة توضح المشكلة التي واجهت العميل، الخطوات التي نفذتها لحلها، والنتيجة النهائية بالأرقام.",
        "For every featured project, go beyond posting a simple image or link; write a brief case study outlining the client's problem, the solution you executed, and the measurable outcome."
      ],
      [
        "إذا كنت في بداية مسيرتك ولا تمتلك مشاريع حقيقية بعد، يمكنك ابتكار مشاريع افتراضية واقعية تحاكي تحديات حقيقية في مجالك وتعرض من خلالها أسلوب تفكيرك ومهاراتك.",
        "If you are just starting out and lack paid client work, create realistic self-initiated projects that solve real industry problems to demonstrate your thought process and technical execution."
      ],
      [
        "احرص على إضافة شهادات وتوصيات حقيقية من عملاء أو مديرين سابقين بجانب مشاريعك، فالدليل الاجتماعي يعزز مصداقيتك ويزيل تردد أصحاب العمل الجدد.",
        "Include genuine testimonials and endorsements from past clients or managers alongside your work samples, as social proof builds trust and reduces hesitation for prospective employers."
      ],
      [
        "اجعل تصميم معرض أعمالك بسيطاً وسريع التصفح على الهواتف الذكية وأجهزة الحاسوب، مع وضع زر تواصل واضح ومباشر في كل صفحة لتسهيل طلب خدماتك أو دعوتك لمقابلة.",
        "Keep your portfolio layout clean, fast-loading, and mobile-friendly, placing a clear call-to-action button on every page so visitors can easily contact you or schedule an interview."
      ],
      [
        "اربط معرض أعمالك دائماً في رأس سيرتك الذاتية، في ملخص حسابك على لينكد إن، وفي نهاية رسائل التقديم التي ترسلها للشركات.",
        "Always link your portfolio prominently in your CV header, your LinkedIn summary, and the signature of every job application email you send."
      ],
      [
        "قم بتحديث معرض أعمالك كل ثلاثة أشهر بإضافة أحدث إنجازاتك واستبعاد الأعمال القديمة التي لم تعد تعبر عن مستواك المهني الحالي.",
        "Update your portfolio every quarter by adding your latest accomplishments and retiring older pieces that no longer reflect your current skill level."
      ],
      [
        "معرض الأعمال المتكامل يعمل كمسوّق شخصي لك على مدار الساعة، ويجذب إليك الفرص الوظيفية عالية القيمة من مختلف أنحاء العالم.",
        "A well-crafted portfolio acts as your 24/7 personal marketer, attracting high-value remote opportunities and international clients from around the globe."
      ]
    ]
  },
   {
    slug: "follow-up-after-job-interview-templates",
    title: [
      "كيف تتابع بعد مقابلة العمل: نماذج رسائل بريد إلكتروني احترافية تضمن لك الرد",
      "How to Follow Up After a Job Interview: Professional Email Templates That Get Replies"
    ],
    desc: [
      "تعلم التوقيت المثالي والأسلوب الراقي لإرسال رسالة متابعة بعد المقابلة الشخصية لتعزيز انطباعك الإيجابي لدى الشركة.",
      "Learn the ideal timing and polite etiquette for sending a post-interview follow-up email that reinforces your candidacy."
    ],
    body: [
      [
        "لا تنتهي مقابلة العمل بمجرد مغادرتك قاعة الاجتماعات أو إغلاق مكالمة الفيديو؛ بل إن رسالة المتابعة الاحترافية التي ترسلها بعد المقابلة قد تكون العامل الحاسم الذي يرجح كفتك على باقي المرشحين.",
        "A job interview does not end when you leave the meeting room or close the video call; a thoughtful follow-up email sent afterward can be the decisive factor that sets you apart from other candidates."
      ],
      [
        "التوقيت المثالي لإرسال رسالة الشكر والمتابعة الأولى هو خلال 24 ساعة من انتهاء المقابلة، حيث لا تزال تفاصيل نقاشكم حاضرة بوضوح في ذهن مسؤول التوظيف.",
        "The ideal window to send your initial thank-you and follow-up email is within 24 hours of the interview, while the details of your conversation remain fresh in the interviewer's mind."
      ],
      [
        "اجعل رسالتك قصيرة ومباشرة ولا تتجاوز ثلاث فقرات قصيرة. ابدأ بشكر المحاور على وقته واهتمامه، ثم أشر إلى نقطة محددة أعجبتك في النقاش حول أهداف الفريق أو المشروع.",
        "Keep your message concise and focused at no more than three short paragraphs. Open by thanking the interviewer for their time, then reference a specific topic you enjoyed discussing about the team's goals."
      ],
      [
        "استغل الفقرة الثانية لتأكيد القيمة التي ستضيفها للشركة، وذكّرهم بإيجاز بأهم مهارة أو خبرة لديك تحل التحدي الذي طرحوه أثناء المقابلة.",
        "Use the second paragraph to reinforce the value you bring to the company, briefly reminding them of a key skill or experience you have that solves a challenge mentioned during the interview."
      ],
      [
        "إذا مر أسبوع كامل بعد الموعد الذي حددته الشركة للرد دون أن تتلقى تحديثاً، يحق لك إرسال رسالة متابعة ثانية مهذبة تستفسر فيها بلطف عن مستجدات عملية التوظيف.",
        "If a full week passes beyond the timeline the company provided without an update, it is completely appropriate to send a polite second follow-up checking in on the hiring status."
      ],
      [
        "تجنب تماماً نبرة الاستعجال أو اللوم أو إرسال رسائل يومية متكررة؛ فالإلحاح المبالغ فيه يعطي انطباعاً سلبياً يضر بفرصك في القبول.",
        "Strictly avoid sounding impatient, demanding, or sending daily reminders; excessive persistence creates a negative impression that can hurt your candidacy."
      ],
      [
        "احرص على اختيار عنوان بريد إلكتروني واضح ومهني مثل 'شكر وتقدير – مقابلة وظيفة [اسم الوظيفة] – [اسمك الكامل]' ليسهل على مسؤول التوظيف العثور على رسالتك.",
        "Use a clear, professional subject line such as 'Thank You – [Job Title] Interview – [Your Full Name]' so the hiring manager can easily locate your email."
      ],
      [
        "إذا أجريت المقابلة مع أكثر من شخص في نفس اليوم، أرسل رسالة شكر مخصصة ومختلفة قليلاً لكل واحد منهم تشير إلى الجزء الذي ناقشته معه تحديداً.",
        "If you interviewed with multiple team members on the same day, send a tailored thank-you note to each person referencing the specific topic you discussed together."
      ],
      [
        "حتى لو لم يتم اختيارك للوظيفة هذه المرة، فإن الرد برسالة شكر راقية على الفرصة يترك باب التواصل مفتوحاً لوظائف مستقبلية قد تناسبك في نفس الشركة.",
        "Even if you are not selected for the role this time, replying with a gracious thank-you note keeps the door open for future opportunities at the same organization."
      ],
      [
        "المتابعة الذكية تعكس احترافيتك العالية، حسن تواصلك، وحماسك الحقيقي للانضمام إلى فريق العمل.",
        "Smart follow-up etiquette reflects high professionalism, strong communication skills, and genuine enthusiasm for joining the team."
      ]
    ]
  },
  {
    slug: "career-change-guide-rewrite-cv",
    title: [
      "دليل تغيير المسار المهني 2026: كيف تعيد صياغة سيرتك الذاتية عند الانتقال لمجال جديد؟",
      "Career Change Guide 2026: How to Rewrite Your CV When Switching Industries"
    ],
    desc: [
      "خطوات عملية لإبراز مهاراتك القابلة للنقل وإقناع أصحاب العمل بقدرتك على النجاح في تخصصك الجديد.",
      "Practical steps to highlight transferable skills and convince employers of your ability to succeed in a brand-new industry."
    ],
    body: [
      [
        "تغيير المسار المهني أصبح خطوة شائعة وصحية في سوق العمل الحديث، خاصة مع ظهور تخصصات تقنية ورقمية جديدة تمنح فرصاً أوسع للنمو الوظيفي والمادي.",
        "Changing career paths has become a common and healthy move in the modern job market, especially with emerging tech and digital fields offering broader growth and earning potential."
      ],
      [
        "التحدي الأكبر عند الانتقال لمجال جديد هو إقناع مسؤول التوظيف بأن خبراتك السابقة ذات قيمة، رغم أن المسميات الوظيفية مختلفة عن المجال الجديد.",
        "The biggest challenge when switching industries is convincing recruiters that your prior background holds real value, even though your past job titles differ from the new field."
      ],
      [
        "مفتاح النجاح هنا هو التركيز على 'المهارات القابلة للنقل' (Transferable Skills)، مثل مهارات إدارة المشاريع، التواصل الفعال، تحليل البيانات، حل المشكلات، وقيادة فرق العمل.",
        "The key to success lies in spotlighting 'Transferable Skills,' such as project management, effective communication, data analysis, problem-solving, and team leadership."
      ],
      [
        "ابدأ سيرتك الذاتية بملخص مهني قوي يربط بوضوح بين خلفيتك السابقة وتوجهك الجديد، ويوضح الدافع الحقيقي وراء هذا التحول والخطوات العملية التي اتخذتها للاستعداد له.",
        "Open your CV with a compelling career summary that connects your previous background with your new direction, explaining your motivation and the concrete steps you took to prepare."
      ],
      [
        "أبرز الكورسات المتخصصة، الشهادات الحديثة، أو المشاريع التطبيقية التي أنجزتها في المجال الجديد في مقدمة السيرة الذاتية لإثبات جديتك وكفاءتك العملية.",
        "Feature specialized courses, recent certifications, or practical projects completed in the new field near the top of your CV to prove your commitment and hands-on competence."
      ],
      [
        "عند كتابة نقاط خبراتك السابقة، أعد صياغتها باستخدام مصطلحات ولغة المجال الجديد، وركز على الإنجازات التي تخدم متطلبات الوظيفة المستهدفة.",
        "When describing past roles, rewrite your bullet points using the terminology of the new industry, emphasizing accomplishments that align with the target job requirements."
      ],
      [
        "استخدم التنسيق الهجين للسيرة الذاتية لأنه يجمع بين إبراز المهارات الجديدة في الأعلى والحفاظ على تسلسل الخبرات العملية في الأسفل بشكل متوازن.",
        "Adopt a hybrid CV structure that showcases your newly acquired skills at the top while maintaining a balanced chronological work history below."
      ],
      [
        "تعتبر رسالة التقديم (Cover Letter) أداة لا غنى عنها لمن يغيرون مسارهم المهني؛ لأنها تمنحك مساحة لسرد قصتك المهنية وإظهار شغفك بالمجال الجديد.",
        "A persuasive cover letter is indispensable for career changers, giving you the space to tell your story and convey genuine passion for your new profession."
      ],
      [
        "ابنِ شبكة علاقات مهنية في مجالك الجديد عبر منصة لينكد إن وشارك في المجتمعات المتخصصة لتتعرف على فرص العمل غير المعلنة وتحصل على توصيات داخلية.",
        "Build a professional network in your target industry on LinkedIn and engage in niche communities to uncover unadvertised roles and earn internal referrals."
      ],
      [
        "تذكر أن تنوع خلفيتك المهنية يمنحك منظورين مختلفين لحل المشكلات، وهو ما تبحث عنه الشركات المبتكرة التي تقدر التنوع الفكري والقدرة على التكيف.",
        "Remember that your diverse background equips you with unique problem-solving perspectives, which innovative companies actively seek and value."
      ]
    ]
  }
  ,
  {
    slug: "protect-cv-with-pdf-watermark",
    title: [
      "كيف تحمي سيرتك الذاتية وملفاتك بعلامة مائية (Watermark) قبل إرسالها للشركات؟",
      "How to Protect Your CV and PDF Documents with a Custom Watermark Before Sending"
    ],
    desc: [
      "تعرف على أهمية إضافة علامة مائية مخصصة لملفات PDF لحماية حقوقك الفكرية ومنع التلاعب ببياناتك المهنية.",
      "Learn why adding a custom watermark to your PDF documents protects your intellectual property and prevents unauthorized editing."
    ],
    body: [
      [
        "في عصر التوظيف الرقمي ومشاركة المستندات عبر البريد الإلكتروني ومنصات التواصل، أصبحت حماية ملفاتك الشخصية والمهنية ضرورة لا غنى عنها. سواء كنت ترسل سيرتك الذاتية أو نماذج من أعمالك السابقة، فإن إضافة علامة مائية شفافة تحفظ ملكيتك للمحتوى.",
        "In the era of digital recruitment and online document sharing, protecting your personal and professional files has become essential. Whether you are sending your CV or portfolio samples, adding a transparent watermark preserves your ownership."
      ],
      [
        "العلامة المائية النصية هي عبارة عن نص شبه شفاف يظهر في خلفية صفحات ملف PDF، مثل كلمة 'نسخة للمراجعة' أو اسمك الكامل أو اسم الشركة المرسل إليها الملف، مما يمنع أي جهة غير مصرح لها من نسخ المستند وإعادة استخدامه.",
        "A text watermark is a semi-transparent overlay placed behind the content of a PDF page, such as 'CONFIDENTIAL', your full name, or the recipient company's name, deterring unauthorized copying and reuse."
      ],
      [
        "من أبرز الفوائد العملية للعلامة المائية في السيرة الذاتية هي تتبع مصدر الملف. عندما تضع اسم الشركة أو التاريخ كعلامة مائية خفيفة قبل إرسال السيرة الذاتية، فإنك تضمن عدم تداول بياناتك الشخصية بشكل عشوائي.",
        "One of the most practical benefits of watermarking a CV is source tracking. Placing the target company's name or submission date as a subtle watermark prevents your personal data from being circulated randomly."
      ],
      [
        "لكي لا تؤثر العلامة المائية سلباً على سهولة قراءة السيرة الذاتية، يجب ضبط درجة الشفافية بين 15% و25% فقط، بحيث يظل النص الأساسي واضحاً تماماً لعين مسؤول التوظيف ولأنظمة الفرز الآلي.",
        "To ensure the watermark never interferes with CV readability, keep opacity between 15% and 25% so the main text remains crystal clear for both human recruiters and automated screening systems."
      ],
      [
        "الاعتماد على أدوات المعالجة المحلية داخل المتصفح يضمن بقاء ملفاتك الحساسة على جهازك دون رفعها لسيرفرات خارجية، مما يجمع بين السرعة والأمان الكامل.",
        "Relying on browser-based local processing tools keeps your sensitive files on your device without uploading them to external servers, combining instant speed with complete security."
      ]
    ]
  },
  {
    slug: "chronological-vs-functional-vs-hybrid-cv",
    title: [
      "الفرق بين السيرة الذاتية الزمنية والوظيفية والهجينة: أي تنسيق تختار في 2026؟",
      "Chronological vs. Functional vs. Hybrid CV: Which Resume Format Fits Your Career in 2026?"
    ],
    desc: [
      "مقارنة شاملة بين أشهر ثلاثة قوالب للسيرة الذاتية لمساعدتك في اختيار التنسيق الأنسب لمستوى خبرتك.",
      "A complete comparison of the three most popular resume formats to help you pick the best structure for your experience level."
    ],
    body: [
      [
        "اختيار التنسيق الصحيح للسيرة الذاتية يوجه عين مسؤول التوظيف فوراً نحو أقوى نقاط القوة لديك، بينما قد يخفي التنسيق الخاطئ إنجازاتك الحقيقية.",
        "Choosing the right CV format immediately guides a recruiter's eye toward your strongest assets, whereas the wrong structure can bury your best achievements."
      ],
      [
        "السيرة الذاتية الزمنية العكسية تركز على تسلسل خبراتك العملية بدءاً من أحدث وظيفة شغلتها، وهي التنسيق المفضل لدى 90% من الشركات وأنظمة الفرز الآلي.",
        "The Reverse-Chronological CV highlights your career progression starting from your most recent role backward, making it the preferred choice for 90% of employers and ATS software."
      ],
      [
        "السيرة الذاتية الوظيفية تضع مهاراتك وإنجازاتك التقنية في المقدمة مقسمة حسب التخصص، وتناسب من يغيرون مجال عملهم أو حديثي التخرج.",
        "The Functional CV places your core competencies and technical achievements at the top grouped by skill category, suiting career changers and recent graduates."
      ],
      [
        "السيرة الذاتية الهجينة تجمع بين إبراز المهارات في الجزء العلوي والحفاظ على تسلسل الخبرات العملية في الأسفل، وتُعد الخيار الذهبي للمتخصصين في التقنية والتسويق والعمل الحر.",
        "The Hybrid CV blends top-level skill highlights with a clean chronological work history below, standing out as the golden choice for tech, marketing, and remote professionals."
      ],
      [
        "حافظ دائماً على بساطة الخطوط وتجنب الجداول المعقدة لضمان قراءة سيرتك الذاتية بوضوح على جميع الأجهزة وأنظمة التوظيف.",
        "Always keep typography clean and avoid complex tables to guarantee your CV renders clearly across all devices and recruitment platforms."
      ]
    ]
  },
  {
    slug: "common-resume-mistakes-instant-rejection",
    title: [
      "أهم 12 خطأ شائعاً في السيرة الذاتية تسبب الرفض الفوري من الشركات وأنظمة ATS",
      "12 Common Resume Mistakes That Cause Instant Rejection by Recruiters and ATS"
    ],
    desc: [
      "اكتشف الأخطاء الخفية التي تدفع مسؤولي التوظيف لاستبعاد سيرتك الذاتية في ثوانٍ وتعلم كيفية تصحيحها فوراً.",
      "Uncover the hidden mistakes that cause hiring managers to discard your resume within seconds and learn how to fix them."
    ],
    body: [
      [
        "كثير من الكفاءات المتميزة تخسر فرصاً وظيفية رائعة بسبب أخطاء بسيطة في صياغة وتنسيق السيرة الذاتية تؤدي لاستبعادها قبل مرحلة المقابلة الشخصية.",
        "Many talented professionals lose great job opportunities due to avoidable resume writing and formatting errors that trigger rejection before the interview stage."
      ],
      [
        "وجود أخطاء إملائية أو استخدام بريد إلكتروني غير احترافي يعطي انطباعاً فورياً بعدم الاهتمام بالتفاصيل الدقيقة في العمل.",
        "Spelling typos or an unprofessional email address create an immediate impression of poor attention to detail."
      ],
      [
        "إرسال نفس السيرة الذاتية لجميع الوظائف دون تخصيص الكلمات المفتاحية يقلل من نسبة تطابق ملفك مع متطلبات الوظيفة في أنظمة الفرز الآلي.",
        "Sending the exact same generic resume to every job posting lowers your keyword match score inside applicant tracking systems."
      ],
      [
        "التركيز على سرد المهام اليومية الروتينية بدلاً من إبراز الإنجازات بالأرقام والنسب المئوية يضعف من قوة سيرتك الذاتية أمام المنافسين.",
        "Listing routine daily duties instead of highlighting measurable outcomes with numbers and percentages weakens your candidacy."
      ],
      [
        "تجنب الرسوم البيانية المعقدة والفقرات الطويلة المكتظة، واعتمد على نقاط مختصرة وواضحة تسهل القراءة السريعة في ثوانٍ.",
        "Avoid heavy graphic charts and dense walls of text, relying instead on crisp bullet points that support rapid scanning."
      ]
    ]
  },
  {
    slug: "calculate-net-salary-after-taxes",
    title: [
      "كيف تحسب صافي راتبك بدقة بعد الضرائب والتأمينات قبل توقيع عقد العمل؟",
      "How to Calculate Your Net Salary After Taxes and Deductions Before Signing a Job Offer"
    ],
    desc: [
      "دليل عملي لفهم الفرق بين الراتب الإجمالي وصافي الراتب الفعلي لتخطيط ميزانيتك واتخاذ قرارات مهنية سليمة.",
      "A practical guide to understanding the difference between gross and net salary so you can budget accurately and evaluate job offers."
    ],
    body: [
      [
        "الرقم المذكور في معظم عقود العمل هو الراتب الإجمالي قبل خصم الضرائب والتأمينات، وفهم الفرق بينه وبين صافي الراتب يحميك من المفاجآت المالية.",
        "The figure stated in most job contracts is Gross Salary before taxes and deductions; understanding the difference from Net Salary prevents financial surprises."
      ],
      [
        "صافي الراتب هو المبلغ الفعلي الذي يدخل حسابك البنكي شهرياً بعد خصم ضريبة الدخل، اشتراكات التأمينات الاجتماعية، وأي استقطاعات تأمينية أخرى.",
        "Net salary is the actual take-home amount deposited into your bank account each month after income tax, social security, and insurance deductions."
      ],
      [
        "في الوظائف عن بُعد بعملات أجنبية مثل الدولار أو اليورو، يجب احتساب رسوم التحويل البنكي وفروق أسعار الصرف لمعرفة دخلك الصافي بدقة.",
        "For remote roles paid in USD or EUR, factor in bank transfer fees and exchange spreads to calculate your true take-home income."
      ],
      [
        "استخدام حاسبة صافي الراتب قبل جلسة التفاوض يحدد لك الرقم الإجمالي المناسب الذي يجب طلبه لتحقيق أهدافك المالية.",
        "Using a net salary calculator prior to negotiation clarifies the exact gross figure you need to request to meet your financial goals."
      ],
      [
        "قارن دائماً بين العروض الوظيفية بناءً على صافي الدخل السنوي مضافاً إليه قيمة المزايا غير النقدية مثل التأمين الطبي وبدلات التدريب.",
        "Always compare competing job offers based on annual net income combined with non-cash perks like health insurance and training stipends."
      ]
    ]
  },
   {
    slug: "qr-code-on-cv-best-practices",
    title: [
      "استخدام رمز الاستجابة السريعة (QR Code) في السيرة الذاتية: متى يكون ميزة ومتى يضر؟",
      "Should You Add a QR Code to Your CV? Best Practices and Smart Uses in 2026"
    ],
    desc: [
      "تعرف على القواعد الذكية لإضافة رمز QR في سيرتك الذاتية لربطها بمعرض أعمالك أو حساب لينكد إن دون إرباك أنظمة الفرز.",
      "Learn the smart rules for adding a QR code to your resume to link your portfolio or LinkedIn profile without disrupting ATS screening."
    ],
    body: [
      [
        "إضافة رمز QR في السيرة الذاتية يربط النسخة المطبوعة بمعرض أعمالك الرقمي أو حساب لينكد إن بلمسة واحدة من كاميرا الهاتف.",
        "Adding a QR code to your CV connects a printed resume to your digital portfolio or LinkedIn profile with a single smartphone camera scan."
      ],
      [
        "تظهر فائدته الكبرى في معارض التوظيف والمقابلات المباشرة حيث يطلع مسؤول التوظيف على نسخة ورقية ويرغب في مشاهدة مشاريعك فوراً.",
        "Its biggest advantage shines at job fairs and in-person interviews where a recruiter holding a paper copy wants to view your projects immediately."
      ],
      [
        "عند التقديم عبر الإنترنت، ضع دائماً رابطاً نصياً قابلاً للنقر بجانب رمز QR لضمان توافق الملف مع جميع أنظمة الفرز الآلي.",
        "When applying online, always include a clickable text link alongside the QR code to ensure full compatibility with applicant tracking systems."
      ],
      [
        "اجعل حجم الرمز 2×2 سنتيمتر على الأقل بلون داكن على خلفية بيضاء نقية، واختبره بأكثر من هاتف قبل إرسال السيرة الذاتية.",
        "Keep the code at least 2x2 cm in dark ink on a pure white background, and test it on multiple smartphones before sending your CV."
      ],
      [
        "أضف عبارة توضيحية قصيرة تحت الرمز مثل 'امسح لمشاهدة معرض أعمالي' لتشجيع مسؤول التوظيف على مسحه.",
        "Add a brief caption below the code such as 'Scan to view my portfolio' to encourage hiring managers to scan it."
      ]
    ]
  },
  {
    slug: "write-powerful-professional-summary",
    title: [
      "كيف تكتب ملخصاً مهنياً (Professional Summary) يجذب مسؤول التوظيف في 6 ثوانٍ؟",
      "How to Write a Powerful Professional Summary That Hooks Recruiters in 6 Seconds"
    ],
    desc: [
      "تعلم صياغة الفقرة الافتتاحية الأهم في سيرتك الذاتية بأسلوب مقنع يبرز خبرتك وأهم إنجازاتك منذ اللحظة الأولى.",
      "Master the art of writing the most important opening paragraph on your CV to showcase your value and top achievements immediately."
    ],
    body: [
      [
        "الملخص المهني في أعلى السيرة الذاتية هو أول ما يقرأه مسؤول التوظيف، وهو الذي يحدد ما إذا كان سيكمل قراءة باقي الصفحة أم سينتقل للمرشح التالي.",
        "The professional summary at the top of your CV is the very first section a recruiter reads, determining whether they keep reading or move to the next candidate."
      ],
      [
        "المعادلة المثالية لملخص ناجح تتكون من 3 جمل مركزة: مسماك الوظيفي وسنوات خبرتك، أبرز مهارتين تتقنهما، وأهم إنجاز رقمي حققته.",
        "The winning formula for a summary consists of 3 focused sentences: your job title and years of experience, two core strengths, and your top quantified achievement."
      ],
      [
        "تجنب العبارات العامة المستهلكة مثل 'موظف مجتهد أبحث عن فرصة للنمو'، واستبدلها بوصف محدد للقيمة والنتائج التي تقدمها للشركة.",
        "Avoid generic clichés like 'hardworking team player seeking growth,' and replace them with concrete value and results you bring to the employer."
      ],
      [
        "أدرج الكلمات المفتاحية الأساسية من إعلان الوظيفة داخل الملخص المهني لرفع درجة تطابق سيرتك في أنظمة الفرز الآلي.",
        "Weave core keywords from the job posting naturally into your summary to boost your match score in applicant tracking systems."
      ],
      [
        "اجعل الملخص المهني مخصصاً لكل وظيفة تتقدم إليها؛ فتعديل سطرين فقط ليناسبا متطلبات الشركة يضاعف فرص دعوتك للمقابلة.",
        "Tailor your summary for every application; adjusting just two lines to align with a company's exact needs doubles your interview chances."
      ]
    ]
  }
];


