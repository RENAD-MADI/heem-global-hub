/* =========================================================
   config.js — روابط وبيانات التواصل (عدّليها هنا فقط)
   كل الروابط لازم تبدأ بـ https://
   البيانات مأخوذة من موقع الحاضنة الحالي hub.heemglo.sa
   ========================================================= */

window.HEEM_CONFIG = {
  platform: "https://hub.heemglo.sa/assess",    // «قيّم مشروعك» و«ابدأ رحلتك»
  register: "https://hub.heemglo.sa/auth/register",
  login:    "https://hub.heemglo.sa/auth/login",
  holding:  "https://heemglobal.com/",          // هيم جلوبال القابضة
  offscript:"https://hub.heemglo.sa/off-script",
  privacy:  "https://hub.heemglo.sa/privacy",
  terms:    "https://hub.heemglo.sa/terms",
  email:    "info@hub.heemglo.sa",
  phone:    "+966 53 715 6379",
  whatsapp: "966537156379",                     // أرقام فقط
  city:     "جدة، حي السامر، شارع السامر",

  // أرقام التواصل (تظهر بدون أسماء). label اختياري للتنظيم هنا فقط. الرقم الفاضي ما يظهر.
  // whatsapp: true = يطلع جنبه زر واتساب
  phones: [
    { label: "التواصل العام",        number: "+966 53 715 6379", whatsapp: true },
    { label: "المدير العام",          number: "", whatsapp: false },
    { label: "خدمة العملاء",          number: "+966 55 842 7999", whatsapp: true },   // رقم نجمة
    { label: "الشراكات والاستثمار",   number: "+966 50 371 3999", whatsapp: true }    // رقم عبدالعزيز
  ],

  // البيانات النظامية (تظهر أسفل الفوتر). الحقل الفاضي ما يظهر.
  // من شهادة السجل التجاري (وزارة التجارة) وترخيص حاضنة الأعمال (منشآت)
  legal: {
    name:    "حاضنة هيم العالمية — إحدى منشآت شركة هيم جلوبال القابضة",
    cr:      "7054472498",   // الرقم الوطني الموحد للسجل التجاري
    license: "1834",         // رقم ترخيص حاضنة الأعمال من منشآت
    licenseCheck: "https://ep.monshaat.gov.sa/ar/validate"   // التحقق من الترخيص
  },

  // زر «الإبلاغ عن فساد» — البوابة الوطنية الرسمية
  reportCorruption: "https://my.gov.sa/ar/content/report-corruption",

  // تعرّف على السعودية (الفوتر)
  saudi: [
    { label: "رؤية السعودية 2030",   url: "https://www.vision2030.gov.sa/ar/" },
    { label: "عيشها",                 url: "https://enjoy.sa/" },
    { label: "استثمر في السعودية",   url: "https://www.investsaudi.sa/ar/" },
    { label: "جودة الحياة",           url: "https://www.vision2030.gov.sa/ar/" },
    { label: "صنع في السعودية",       url: "https://saudimade.sa/" },
    { label: "روح السعودية",          url: "https://www.visitsaudi.com/ar" },
    { label: "نزاهة",                 url: "https://nazaha.gov.sa/" },
    { label: "تنمية",                 url: "https://tanmiah.gov.sa/ar" },
    { label: "المسؤولية الاجتماعية",  url: "https://csr.sdp.gov.sa/" }
  ],

  social: {
    instagram: "https://www.instagram.com/heem_hub",
    x:         "https://x.com/heem_hub",
    tiktok:    "https://www.tiktok.com/@heem_hub",
    snapchat:  "https://snapchat.com/t/04tDjNNO",
    linkedin:  "https://www.linkedin.com/in/heem-hub-28189343a"
  },

  // الشركة المنفذة للموقع (يظهر في الفوتر)
  builder: { name: "زايرون", en: "ZYRON Technology Company", url: "" }
};
