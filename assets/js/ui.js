/* =========================================================
   ui.js — الروابط من config.js، الهيدر، القائمة، المؤشر،
   الأزرار المغناطيسية، وميلان البطاقات
   ========================================================= */

window.HUI = (function () {
  "use strict";

  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* الروابط وبيانات التواصل من config.js */
  function links() {
    var c = window.HEEM_CONFIG || {};
    var safe = window.HProjects ? window.HProjects.safeUrl : function () { return null; };
    var digits = function (s) { return String(s || "").replace(/\D/g, ""); };
    var map = {
      platform: safe(c.platform),
      register: safe(c.register),
      login: safe(c.login),
      holding: safe(c.holding),
      offscript: safe(c.offscript),
      privacy: safe(c.privacy),
      terms: safe(c.terms),
      whatsapp: digits(c.whatsapp) ? "https://wa.me/" + digits(c.whatsapp) : null,
      email: /^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i.test(c.email || "") ? "mailto:" + c.email : null,
      phone: digits(c.phone) ? "tel:+" + digits(c.phone) : null,
      corruption: safe(c.reportCorruption)
    };
    document.querySelectorAll("[data-link]").forEach(function (a) {
      var u = map[a.dataset.link];
      if (u) a.href = u;
      else { a.removeAttribute("href"); a.setAttribute("aria-disabled", "true"); }
      // روابط البريد والجوال تفتح في نفس الصفحة
      if (/^(mailto|tel):/.test(u || "")) a.removeAttribute("target");
    });
    document.querySelectorAll("[data-fill]").forEach(function (n) { n.textContent = c[n.dataset.fill] || ""; });

    // حسابات التواصل الاجتماعي: اللي ما له رابط يختفي
    document.querySelectorAll("[data-social]").forEach(function (a) {
      var u = safe((c.social || {})[a.dataset.social]);
      if (u) a.href = u; else a.parentNode.remove();
    });

    footerExtras(c, safe, digits);

    var y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();

    // الشركة المنفذة: رابطها إذا موجود، وإلا يبقى شعار بدون رابط
    var b = document.getElementById("builder"), bu = c.builder && safe(c.builder.url);
    if (b) { if (bu) { b.href = bu; b.target = "_blank"; } else b.removeAttribute("href"); }
  }

  /* الفوتر: روابط «تعرّف على السعودية» + أرقام التواصل + البيانات النظامية (كلها نصوص آمنة) */
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  function footerExtras(c, safe, digits) {
    var box = document.getElementById("footerSaudi");
    if (box) (c.saudi || []).forEach(function (l) {
      var u = safe(l.url); if (!u) return;
      var a = el("a", "", l.label); a.href = u; a.target = "_blank"; a.rel = "noopener noreferrer"; box.appendChild(a);
    });
    document.querySelectorAll("[data-phones]").forEach(function (ul) { (c.phones || []).forEach(function (p) {
      var d = digits(p.number); if (!d) return;
      var li = el("li");
      var call = el("a", "", p.number); call.href = "tel:+" + d; call.dir = "ltr";
      li.appendChild(call);
      if (p.whatsapp) {
        var w = el("a", "footer__wa"); w.href = "https://wa.me/" + d; w.target = "_blank"; w.rel = "noopener noreferrer";
        w.setAttribute("aria-label", "واتساب " + p.number);
        w.innerHTML = '<svg aria-hidden="true"><use href="#i-whatsapp"/></svg>'; // أيقونة ثابتة فقط
        li.appendChild(w);
      }
      ul.appendChild(li);
    }); });
    // صفحة التواصل: قائمة الأرقام تظهر لما يكون فيه أكثر من رقم
    document.querySelectorAll("[data-phones-box]").forEach(function (bx) { bx.hidden = bx.querySelectorAll("li").length < 2; });
    var lg = document.getElementById("footerLegal"), L = c.legal || {};
    if (lg) {
      [["", L.name], ["الرقم الوطني الموحد (السجل التجاري)", L.cr], ["رقم ترخيص حاضنة الأعمال (منشآت)", L.license]].forEach(function (r) {
        if (!r[1]) return;
        var sp = el("span"); if (r[0]) sp.appendChild(el("small", "", r[0] + ": ")); sp.appendChild(el("b", "", r[1])); lg.appendChild(sp);
      });
      var chk = safe(L.licenseCheck);
      if (chk && L.license) { var v = el("a", "footer__verify", "التحقق من الترخيص ↗"); v.href = chk; v.target = "_blank"; v.rel = "noopener noreferrer"; lg.appendChild(v); }
      lg.hidden = !lg.children.length;
    }
  }

  /* الهيدر: خلفية بعد أول تمرير، ويختفي مع النزول ويرجع مع الطلوع */
  function header() {
    var h = document.getElementById("header"), last = 0;
    var onScroll = function () {
      var y = window.scrollY;
      h.classList.toggle("is-scrolled", y > 20);
      h.classList.toggle("is-hidden", y > last && y > 600 && !document.getElementById("nav").classList.contains("is-open"));
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* قائمة الجوال + التمرير الناعم لروابط الأقسام */
  function menu() {
    var btn = document.getElementById("burger"), nav = document.getElementById("nav");
    var set = function (open) {
      nav.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
    };
    btn.addEventListener("click", function () { set(!nav.classList.contains("is-open")); });

    document.addEventListener("click", function (e) {
      var a = e.target.closest("a[href^='#']"); if (!a) return;
      var id = a.getAttribute("href"), t = id.length > 1 ? document.querySelector(id) : document.body;
      if (!t) return;
      e.preventDefault(); set(false);
      if (window.__lenis) window.__lenis.scrollTo(t, { offset: id === "#top" ? 0 : -10, duration: 1.6 });
      else t.scrollIntoView({ behavior: "smooth" });
    });
  }

  /* المؤشر المخصص */
  function cursor() {
    if (!fine || !window.gsap) return;
    var c = document.querySelector(".cursor"); if (!c) return;
    var dot = c.querySelector(".cursor__dot"), ring = c.querySelector(".cursor__ring"), label = c.querySelector(".cursor__label");
    var dx = gsap.quickTo(dot, "x", { duration: .1 }), dy = gsap.quickTo(dot, "y", { duration: .1 });
    var rx = gsap.quickTo(ring, "x", { duration: .45, ease: "power3" }), ry = gsap.quickTo(ring, "y", { duration: .45, ease: "power3" });
    window.addEventListener("pointermove", function (e) { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); }, { passive: true });
    document.addEventListener("pointerover", function (e) {
      var v = e.target.closest("[data-cursor]");
      var h = e.target.closest("a, button, [role=button]");
      c.classList.toggle("is-view", !!v);
      c.classList.toggle("is-hover", !v && !!h);
      label.textContent = v ? v.dataset.cursor : "";
    });
  }

  /* أزرار مغناطيسية */
  function magnetic() {
    if (!fine || !window.gsap) return;
    document.querySelectorAll(".magnetic").forEach(function (m) {
      var x = gsap.quickTo(m, "x", { duration: .6, ease: "elastic.out(1, .4)" }), y = gsap.quickTo(m, "y", { duration: .6, ease: "elastic.out(1, .4)" });
      m.addEventListener("pointermove", function (e) {
        var r = m.getBoundingClientRect();
        x((e.clientX - r.left - r.width / 2) * .3); y((e.clientY - r.top - r.height / 2) * .4);
      });
      m.addEventListener("pointerleave", function () { x(0); y(0); });
    });
  }

  /* ميلان ثلاثي الأبعاد للبطاقات */
  function tilt() {
    if (!fine || !window.gsap) return;
    document.addEventListener("pointermove", function (e) {
      var t = e.target.closest("[data-tilt]"); if (!t) return;
      var r = t.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      gsap.to(t, { rotationY: px * 10, rotationX: -py * 10, transformPerspective: 900, duration: .5, ease: "power2.out" });
    }, { passive: true });
    document.addEventListener("pointerout", function (e) {
      var t = e.target.closest("[data-tilt]");
      if (t && !t.contains(e.relatedTarget)) gsap.to(t, { rotationY: 0, rotationX: 0, duration: .8, ease: "elastic.out(1, .5)" });
    });
  }

  /* أماكن الصور: إذا الصورة لسا ما انضافت يظهر بدلها نمط ذهبي أنيق بدل صورة مكسورة */
  function slots() {
    document.querySelectorAll(".slot img").forEach(function (img) {
      var empty = function () { img.parentNode.classList.add("is-empty"); img.remove(); };
      if (img.complete && img.naturalWidth === 0) empty();
      else img.addEventListener("error", empty);
    });
  }

  /* لما تتحمّل أي صورة (خصوصاً الصور اللي تتحمل مع التمرير) يتغير طول الصفحة،
     فنعيد حساب مواقع حركات التمرير عشان ما يختفي أو يتأخر أي عنصر */
  function imgRefresh() {
    var t;
    document.addEventListener("load", function (e) {
      if (!e.target || e.target.tagName !== "IMG" || !window.ScrollTrigger) return;
      clearTimeout(t); t = setTimeout(function () { ScrollTrigger.refresh(); }, 200);
    }, true);
  }

  return { init: function () { links(); header(); menu(); cursor(); magnetic(); tilt(); slots(); imgRefresh(); } };
})();
