/* =========================================================
   projects.js — بيانات المشاريع المحتضنة
   لإضافة مشروع: انسخي أي سطر وعدّلي قيمه، والموقع يعرضه تلقائياً.

   cat:   tech = تقنية ومنصات · ai = ذكاء اصطناعي
          market = تجارة وخدمات · program = برامج الحاضنة
   logo:  من مجلد assets/images/projects
   shots: صور المشروع (اختياري) من مجلد assets/images/sites — تنعرض كاملة بدون قص
   url:   رابط الموقع (اختياري) — لازم يبدأ بـ https://
   ========================================================= */

window.HEEM_PROJECTS = [
  { id: "zyron", name: "زايرون", en: "ZYRON", cat: "tech", tag: "شركة تقنية",
    desc: "شركة تقنية سعودية تطوّر المواقع والتطبيقات وأنظمة الأعمال، وتقدّم خدمات التصميم والتسويق وحلولاً برمجية تدعم التحول الرقمي للشركات. وهي الشركة التي صممت هذا الموقع وطوّرته.",
    logo: "zyron.svg", shots: ["site-zyron.jpg"] },

  { id: "imtithal", name: "امتثال", en: "IMTITHAL", cat: "tech", tag: "منصة امتثال مؤسسي",
    desc: "منصة سحابية تنشئ ملفاً رقمياً لكل منشأة، وتتابع التراخيص والوثائق وتواريخ انتهائها، وتنبّه قبل التجديد، مع تقارير جاهزة وصلاحيات لكل شركة.",
    logo: null, shots: ["imtithal/dashboard.png", "imtithal/documents.png", "imtithal/reports.png", "imtithal/qr.png"] },

  { id: "diwan", name: "ديوان", en: "DIWAN ERP", cat: "tech", tag: "نظام أعمال ERP",
    desc: "نظام ERP سعودي للمحاسبة والمبيعات والمشتريات والمخزون والخزينة والتقارير، مع فوترة إلكترونية مبنية على متطلبات المرحلة الثانية من هيئة الزكاة والضريبة والجمارك.",
    logo: "diwan.png", shots: ["site-diwan.jpg"], url: "https://dewan.sa.mooo.com/" },

  { id: "qrai", name: "كيو آر AI", en: "QR AI", cat: "ai", tag: "رموز QR ذكية",
    desc: "منصة تقنية تقدّم حلولاً رقمية ذكية عبر رموز QR: رموز ديناميكية للعلامات التجارية مع تحليلات مباشرة للمسح والحملات، لتسهيل الوصول إلى المعلومات والخدمات.",
    logo: "qrai.png", shots: ["site-qrai.jpg"], url: "https://qrai.sa/" },

  { id: "sewar", name: "سوار AI", en: "SEWAR AI", cat: "ai", tag: "أساور ذكية NFC",
    desc: "منظومة أساور ذكية للتواصل اللاتلامسي عبر أي هاتف، للمدارس والفعاليات والمستشفيات والفنادق وضيوف الرحمن.",
    logo: "sewar.png", shots: ["site-sewar.jpg"], url: "https://www.sewarai.sa/" },

  { id: "qorb", name: "قُرب", en: "QORB", cat: "tech", tag: "ولاء رقمي",
    desc: "بطاقات ولاء رقمية بالأختام والمكافآت تُضاف مباشرة إلى Apple Wallet و Google Wallet، بلا تطبيق مستقل ولا بطاقات ورقية.",
    logo: "qorb.png", shots: ["site-qorb.jpg"], url: "https://qorbsa.com/" },

  { id: "mova", name: "موفا AI", en: "MOVA AI", cat: "ai", tag: "تنقل وأساطيل",
    desc: "منصة تستخدم الذكاء الاصطناعي لإدارة النقل والأساطيل، عبر تحليل الطلب وجدولة الرحلات وتحسين المسارات ومتابعة العمليات.",
    logo: "mova.png" },

  { id: "wiqaya", name: "وقاية AI", en: "WIQAYA AI", cat: "ai", tag: "امتثال ذكي",
    desc: "منصة ذكية تساعد المنشآت على تحديد متطلبات الامتثال ومتابعة التراخيص والالتزامات، للوقاية من المخالفات قبل وقوعها.",
    logo: "wiqaya.png" },

  { id: "mafsal", name: "مفصل AI", en: "MAFSAL AI", cat: "ai", tag: "تصميم خزائن ذكي",
    desc: "منصة تستخدم الذكاء الاصطناعي لمسح المساحات وتصميم الخزائن حسب الطلب، وربط التصميم بالتسعير والتصنيع والتركيب.",
    logo: "hub-mafsal.png" },

  { id: "stage", name: "ستيج AI", en: "STAGE AI", cat: "ai", tag: "طائرات مسيّرة ذكية",
    desc: "مشروع يطوّر حلول طائرات مسيّرة بالذكاء الاصطناعي للتصوير والفحص والتوصيل، مع تقنيات للطيران الذاتي وتحليل البيانات الجوية.",
    logo: "hub-stage.png" },

  { id: "darhub", name: "دار هب", en: "DARHUB", cat: "market", tag: "تمكين الأسر المنتجة",
    desc: "منصة رقمية سعودية تمكّن الأسر المنتجة والحرفيين عبر التدريب والتجارة الإلكترونية والتسويق والخدمات اللوجستية والدفع الرقمي، لدعم نمو مشاريعهم واستدامتها.",
    logo: "darhub.png" },

  { id: "ufoq", name: "أفق", en: "UFOQ", cat: "tech", tag: "شبكات مهنية",
    desc: "منصة رقمية تربط الخريجين السعوديين حول العالم بالجامعات والشركات والمستثمرين، لتعزيز فرص التوظيف والبحث والابتكار وريادة الأعمال.",
    logo: "ufoq.png" },

  { id: "rawafed", name: "روافد الخير", en: "RAWAFED AL KHAIR", cat: "market", tag: "نقل وخدمات لوجستية",
    desc: "منصة رقمية تربط الأفراد والشركات بمقدمي خدمات النقل، وتشمل نقل الحجاج والمعتمرين والشحن والتوصيل، مع حلول للحجز والتتبع وإدارة الرحلات.",
    logo: "hub-rawafed.png" },

  { id: "makkah", name: "مكة مدينة", en: "MAKKAH MADINA", cat: "market", tag: "تجارة B2B",
    desc: "منصة تجارة إلكترونية بين الشركات تربط المصانع والموردين السعوديين بالمشترين حول العالم.",
    logo: "makkah.png", shots: ["makkah-cover.jpg", "makkah-p02.jpg", "makkah-p03.jpg", "makkah-p05.jpg"] },

  { id: "mindspark", name: "مايند سبارك", en: "MINDSPARK", cat: "tech", tag: "NFC و RFID",
    desc: "شركة سعودية تبني حلولاً تقنية مدمجة بالذكاء الاصطناعي وتقنيات NFC و RFID.",
    logo: "mindspark.png", shots: ["mindspark-cover.jpg", "mind-stationery.jpg", "mind-sign.jpg"] },

  { id: "boood", name: "بُعد للتسويق", en: "BOOOD", cat: "market", tag: "وكالة تسويق",
    desc: "وكالة تبني الحضور الرقمي للعلامات التجارية بخطط وحملات تسويقية قابلة للتنفيذ والقياس.",
    logo: "bood.png", shots: ["site-boood.jpg"], url: "https://www.boood.sa/ar" },

  { id: "madni", name: "المدني للمعادن", en: "AL MADNI METALS", cat: "market", tag: "تجارة وتصدير",
    desc: "شركة في جدة لتجارة وتصدير خردة المعادن: الشراء والتجهيز والتصنيف وإدارة الشحن إلى الأسواق الدولية.",
    logo: "madni.png", shots: ["site-madni.jpg"], url: "https://scrap-three-green.vercel.app/" },

  { id: "jpf", name: "مصنع أوراق جدة", en: "JEDDAH PAPER FACTORY", cat: "market", tag: "صناعة",
    desc: "منشأة لصناعة الورق والمنتجات الورقية وحلول التعبئة والتغليف للأسواق المحلية والإقليمية.",
    logo: "jpf.png" },

  { id: "rabat", name: "رباط الخير", en: "RABAT AL KHAIR", cat: "market", tag: "تنسيق حدائق ومظلات",
    desc: "تنسيق الحدائق والجلسات الخارجية والمظلات والسواتر، بخبرة تتجاوز عشر سنوات في مختلف مناطق المملكة.",
    logo: "rabat.png" },

  { id: "offscript", name: "أوف سكربت", en: "OFF SCRIPT", cat: "program", tag: "برنامج ريادي من الحاضنة",
    desc: "برنامج ريادي تطبيقي من تطوير حاضنة هيم، ينمّي الكفاءات والسلوكيات الريادية من خلال تحديات وتجارب تجارية واقعية.",
    logo: "offscript.png", shots: ["offscript-cover.jpg"], url: "https://hub.heemglo.sa/off-script" }
];

/* المشاريع الثلاثة المعروضة بشكل مميز في قسم «في الواجهة» */
window.HEEM_SPOTLIGHT = ["zyron", "imtithal", "diwan"];
