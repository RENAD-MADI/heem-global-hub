/* =========================================================
   layout.js — الأجزاء المشتركة بين كل الصفحات:
   رموز SVG، شاشة التحميل، الهيدر والقائمة، الفوتر، عارض الصور،
   وستارة الانتقال بين الصفحات.
   أي تعديل على القائمة أو الفوتر يكون هنا فقط ويطبّق على كل الصفحات.
   (القوالب نصوص ثابتة من الموقع نفسه، ما فيها أي بيانات من الزائر)
   ========================================================= */

window.HLayout = (function () {
  "use strict";

  // صفحات الموقع بالترتيب
  var PAGES = [
    { id: "home",     href: "index.html",    label: "الرئيسية" },
    { id: "about",    href: "about.html",    label: "عن الحاضنة" },
    { id: "services", href: "services.html", label: "خدماتنا" },
    { id: "program",  href: "program.html",  label: "برنامج الاحتضان" },
    { id: "projects", href: "projects.html", label: "الشركات المحتضنة" },
    { id: "offscript",href: "offscript.html",label: "أوف سكربت" },
    { id: "contact",  href: "contact.html",  label: "تواصل معنا" }
  ];

  var DEFS =
    '<svg class="sr-defs" aria-hidden="true" focusable="false"><defs>' +
      '<linearGradient id="gold" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="100"><stop offset="0" stop-color="#e3bf80"/><stop offset=".5" stop-color="#c4955a"/><stop offset="1" stop-color="#a87b40"/></linearGradient>' +
      '<g id="emblem-lines" fill="none" stroke="url(#gold)"><rect x="1.75" y="1.75" width="96.5" height="96.5" stroke-width="3.5"/><rect x="6.6" y="6.6" width="86.8" height="86.8" stroke-width="1.8"/><path d="M45.9 15.6 A34.7 34.7 0 0 0 45.9 84.4" stroke-width="9.8"/><path d="M54.1 15.6 A34.7 34.7 0 0 1 54.1 84.4" stroke-width="9.8"/><path d="M18 50 H45.9 M54.1 50 H82" stroke-width="10"/></g>' +
      '<symbol id="i-instagram" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor"/></symbol>' +
      '<symbol id="i-x" viewBox="0 0 24 24"><path d="M4 4l16 16M20 4L4 20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>' +
      '<symbol id="i-tiktok" viewBox="0 0 24 24"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.6 2.4 4.5 5 4.8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></symbol>' +
      '<symbol id="i-snapchat" viewBox="0 0 24 24"><path d="M12 3c3 0 5 2.2 5 5v2.5l2 .8-1.6 1.4c.8 1.8 2 2.8 3.6 3.2-1.4 1-2.8.9-3.6 1.4-.5.9-.4 1.7-1.6 1.7-1.2 0-2-.9-3.8-.9s-2.6.9-3.8.9c-1.2 0-1.1-.8-1.6-1.7-.8-.5-2.2-.4-3.6-1.4 1.6-.4 2.8-1.4 3.6-3.2L5 11.3l2-.8V8c0-2.8 2-5 5-5z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></symbol>' +
      '<symbol id="i-linkedin" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 10v7M8 7v.01M12 17v-7m0 3c0-2 4-3 4 0v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></symbol>' +
      '<symbol id="i-whatsapp" viewBox="0 0 24 24"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 9.5c.3 2.2 2.3 4.2 4.5 4.6l1.2-1.1 1.6.9c-.4 1.3-1.6 1.6-2.6 1.3C11 14.4 9.5 12.9 8.8 10.2c-.3-1 0-2.2 1.3-2.6l.9 1.6z" fill="currentColor"/></symbol>' +
      '<symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.8"/></symbol>' +
      '<symbol id="i-phone" viewBox="0 0 24 24"><path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></symbol>' +
      '<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 8v5M12 16v.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>' +
      '<symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/></symbol>' +
    '</defs></svg>';

  var MARK = '<svg class="brand__mark" viewBox="0 0 100 100" aria-hidden="true"><use href="#emblem-lines"/></svg>';

  function navLinks(current) {
    return PAGES.map(function (p) {
      return '<a href="' + p.href + '"' + (p.id === current ? ' class="is-active" aria-current="page"' : "") + ">" + p.label + "</a>";
    }).join("");
  }

  function header(current) {
    return '<header class="header" id="header">' +
      '<a class="brand" href="index.html" aria-label="حاضنة هيم العالمية — الرئيسية">' + MARK +
        '<span class="brand__text"><b>HEEM<i>GLOBAL HUB</i></b><small>حاضنة هيم العالمية</small></span></a>' +
      '<nav class="nav" id="nav" aria-label="القائمة الرئيسية">' + navLinks(current) +
        '<a class="nav__report" data-link="corruption" href="contact.html" target="_blank" rel="noopener noreferrer">الإبلاغ عن فساد</a></nav>' +
      '<a class="btn btn--gold btn--sm magnetic header__cta" data-link="platform" href="contact.html" target="_blank" rel="noopener noreferrer"><span>قيّم مشروعك</span></a>' +
      '<button class="burger" id="burger" type="button" aria-label="فتح القائمة" aria-expanded="false" aria-controls="nav"><span></span><span></span></button>' +
    "</header>";
  }

  function footer() {
    return '<footer class="footer"><div class="container">' +
      '<div class="footer__grid">' +
        '<div class="footer__brand">' + MARK + "<div>" +
          '<p class="footer__name"><b>حاضنة هيم العالمية</b><small>BUSINESS INCUBATOR &amp; GROWTH PLATFORM</small></p>' +
          '<p class="footer__about">حاضنة أعمال ومنصة نمو تساعد المشاريع المحلية والدولية على دخول السوق السعودي. إحدى شركات <a data-link="holding" href="about.html" target="_blank" rel="noopener noreferrer">هيم جلوبال القابضة</a>.</p>' +
          '<ul class="socials socials--sm" aria-label="تابعنا">' +
            '<li><a data-social="instagram" href="contact.html" target="_blank" rel="noopener noreferrer" aria-label="انستقرام"><svg aria-hidden="true"><use href="#i-instagram"/></svg></a></li>' +
            '<li><a data-social="x" href="contact.html" target="_blank" rel="noopener noreferrer" aria-label="إكس"><svg aria-hidden="true"><use href="#i-x"/></svg></a></li>' +
            '<li><a data-social="tiktok" href="contact.html" target="_blank" rel="noopener noreferrer" aria-label="تيك توك"><svg aria-hidden="true"><use href="#i-tiktok"/></svg></a></li>' +
            '<li><a data-social="snapchat" href="contact.html" target="_blank" rel="noopener noreferrer" aria-label="سناب شات"><svg aria-hidden="true"><use href="#i-snapchat"/></svg></a></li>' +
            '<li><a data-social="linkedin" href="contact.html" target="_blank" rel="noopener noreferrer" aria-label="لينكدإن"><svg aria-hidden="true"><use href="#i-linkedin"/></svg></a></li>' +
          "</ul></div></div>" +
        '<nav class="footer__col" aria-label="صفحات الموقع"><h3>الموقع</h3>' + PAGES.slice(1, 6).map(function (p) { return '<a href="' + p.href + '">' + p.label + "</a>"; }).join("") + "</nav>" +
        '<nav class="footer__col" aria-label="خطوتك القادمة"><h3>خطوتك القادمة</h3>' +
          '<a href="program.html#packages">الباقات</a><a href="program.html#how">آلية البدء</a>' +
          '<a data-link="platform" href="contact.html" target="_blank" rel="noopener noreferrer">قيّم مشروعك</a>' +
          '<a data-link="login" href="contact.html" target="_blank" rel="noopener noreferrer">تسجيل الدخول</a></nav>' +
        '<nav class="footer__col" aria-label="تعرّف على السعودية"><h3>تعرّف على السعودية</h3><div class="footer__saudi" id="footerSaudi"></div></nav>' +
        '<div class="footer__col"><h3>تواصل معنا</h3>' +
          '<a data-link="email" href="contact.html" data-fill="email"></a>' +
          '<ul class="footer__phones" data-phones></ul>' +
          '<span data-fill="city"></span></div>' +
      "</div>" +
      '<div class="footer__legal" id="footerLegal" hidden></div>' +
      '<div class="footer__bottom">' +
        '<p class="footer__copy">© <span id="year"></span> حاضنة هيم العالمية. جميع الحقوق محفوظة. · <a data-link="privacy" href="index.html" target="_blank" rel="noopener noreferrer">سياسة الخصوصية</a> · <a data-link="terms" href="index.html" target="_blank" rel="noopener noreferrer">الشروط والأحكام</a></p>' +
        '<a class="report-btn" data-link="corruption" href="contact.html" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true"><use href="#i-shield"/></svg><span>الإبلاغ عن فساد</span></a>' +
        '<a class="builder" id="builder" href="index.html" rel="noopener noreferrer"><span>صُمّم وطُوّر هذا الموقع بواسطة</span>' +
          '<img src="assets/images/brand/zyron-logo.svg" alt="زايرون — ZYRON Technology Company" width="150" height="40" loading="lazy"></a>' +
      "</div></div></footer>";
  }

  var CHROME_TOP =
    '<div class="loader" id="loader" aria-hidden="true"><svg class="loader__mark" viewBox="0 0 100 100"><use href="#emblem-lines"/></svg><div class="loader__count"><span id="loaderCount">0</span>%</div></div>' +
    '<div class="curtain" id="curtain" aria-hidden="true"><svg viewBox="0 0 100 100"><use href="#emblem-lines"/></svg></div>' +
    '<div class="cursor" aria-hidden="true"><span class="cursor__dot"></span><span class="cursor__ring"><b class="cursor__label"></b></span></div>' +
    '<div class="progress" aria-hidden="true"><span id="progressBar"></span></div>' +
    '<a class="report-tab" data-link="corruption" href="contact.html" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true"><use href="#i-shield"/></svg><span>الإبلاغ عن فساد</span></a>';

  var LIGHTBOX =
    '<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="عرض الصورة كاملة" hidden>' +
    '<button class="lightbox__close" type="button" data-close aria-label="إغلاق">✕</button><figure class="lightbox__fig" id="lightboxFig"></figure></div>';

  /* هل هذي أول زيارة في هذي الجلسة؟ (شاشة التحميل الكاملة تطلع مرة وحدة بس) */
  function firstVisit() {
    try {
      if (sessionStorage.getItem("heem-visited")) return false;
      sessionStorage.setItem("heem-visited", "1");
    } catch (e) { /* التخزين ممنوع: نعرض شاشة التحميل */ }
    return true;
  }

  /* الانتقال بين الصفحات: الستارة تغطي ثم ننتقل */
  function transitions() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest("a[href]");
      if (!a || a.target === "_blank" || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
      var href = a.getAttribute("href");
      if (!/^[a-z-]+\.html(#[\w-]+)?$/i.test(href)) return; // صفحات الموقع فقط
      var here = location.pathname.split("/").pop() || "index.html";
      if (href.split("#")[0] === here) return; // نفس الصفحة: يتكفل به التمرير الناعم
      e.preventDefault();
      var c = document.getElementById("curtain");
      if (!window.gsap || !c) { location.href = href; return; }
      gsap.set(c, { display: "grid" });
      gsap.fromTo(c, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: .6, ease: "expo.inOut", onComplete: function () { location.href = href; } });
    });
    // لو رجع الزائر بزر الرجوع والصفحة محفوظة، نشيل الستارة
    window.addEventListener("pageshow", function (e) {
      var c = document.getElementById("curtain");
      if (e.persisted && c) c.style.display = "none";
    });
  }

  return {
    PAGES: PAGES,
    /* تُستدعى أول شي: تبني الأجزاء المشتركة */
    build: function () {
      var page = document.body.dataset.page || "home";
      if (page !== "home") document.body.classList.add("is-inner"); // تصميم الصفحات الداخلية (inner.css)
      document.body.insertAdjacentHTML("afterbegin", DEFS + CHROME_TOP + header(page));
      var main = document.querySelector("main");
      main.insertAdjacentHTML("afterend", footer() + LIGHTBOX);
      this.first = firstVisit();
      if (!this.first) document.getElementById("loader").remove();
      transitions();
    },
    /* دخول الصفحة: شاشة التحميل أول مرة، وبعدها الستارة ترتفع بسرعة */
    enter: function (done) {
      var c = document.getElementById("curtain");
      if (this.first || !window.gsap) { if (c) c.remove(); return done(true); }
      gsap.set(c, { display: "grid", clipPath: "inset(0 0 0% 0)" });
      gsap.to(c, { clipPath: "inset(0 0 100% 0)", duration: .7, ease: "expo.inOut", delay: .05, onComplete: function () { gsap.set(c, { display: "none" }); } });
      done(false);
    }
  };
})();
