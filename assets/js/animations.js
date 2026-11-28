/* =========================================================
   animations.js — حركات التمرير لكل الأقسام بعد الغلاف
   ========================================================= */

window.HAnim = (function () {
  "use strict";

  var isMobile = window.matchMedia("(max-width: 860px)").matches;

  // كل صفحة فيها أقسام مختلفة: نشغّل الحركة بس إذا العنصر موجود
  function has(sel) { return !!document.querySelector(sel); }

  /* شريط التقدم أعلى الصفحة */
  function progress() {
    gsap.to("#progressBar", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: .3 } });
  }

  /* ظهور العناصر */
  function reveal() {
    ScrollTrigger.batch("[data-reveal]", {
      start: "top 88%", once: true,
      onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 1, stagger: .09, ease: "expo.out" }); }
    });
  }

  /* الجملة التعريفية: الكلمات تنور وحدة وحدة */
  function words() {
    document.querySelectorAll("[data-words]").forEach(function (p) {
      var parts = p.textContent.trim().split(/\s+/);
      p.textContent = "";
      parts.forEach(function (w, i) {
        var s = document.createElement("span"); s.className = "w"; s.textContent = w;
        p.appendChild(s);
        if (i < parts.length - 1) p.appendChild(document.createTextNode(" "));
      });
      var spans = p.querySelectorAll(".w");
      ScrollTrigger.create({
        trigger: p, start: "top 78%", end: "bottom 45%", scrub: true,
        onUpdate: function (st) {
          var n = Math.round(st.progress * spans.length);
          spans.forEach(function (s, i) { s.classList.toggle("is-on", i < n); });
        }
      });
    });
  }

  /* العدادات */
  function counters() {
    document.querySelectorAll("[data-count]").forEach(function (b) {
      var o = { v: 0 }, to = +b.dataset.count, suf = b.dataset.suffix || "";
      ScrollTrigger.create({
        trigger: b, start: "top 90%", once: true,
        onEnter: function () {
          gsap.to(o, { v: to, duration: 2, ease: "power3.out", onUpdate: function () { b.textContent = Math.round(o.v) + suf; } });
        }
      });
    });
    if (has(".stats")) gsap.from(".stat", { y: 60, opacity: 0, duration: 1, stagger: .1, ease: "expo.out", scrollTrigger: { trigger: ".stats", start: "top 85%" } });
  }

  /* الرحلة: تمرير أفقي داخل قسم مثبّت */
  function journey() {
    var sec = document.getElementById("journey");
    var track = document.getElementById("journeyTrack");
    if (!sec || !track) return;
    var stages = track.querySelectorAll(".stage");
    var meter = document.getElementById("journeyStep");
    var path = document.getElementById("journeyPath");
    var dist = function () { return Math.max(0, track.scrollWidth - window.innerWidth); };

    // طول القسم = طول المسافة الأفقية + شاشة
    var setH = function () { sec.style.height = (dist() + window.innerHeight * 1.1) + "px"; };
    setH();
    ScrollTrigger.addEventListener("refreshInit", setH);

    var len = path.getTotalLength();
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });

    gsap.timeline({
      scrollTrigger: {
        trigger: sec, start: "top top", end: "bottom bottom", scrub: .6, invalidateOnRefresh: true,
        onUpdate: function (st) {
          var i = Math.min(stages.length - 1, Math.floor(st.progress * stages.length));
          meter.textContent = (i + 1 < 10 ? "0" : "") + (i + 1);
          stages.forEach(function (s, k) { s.classList.toggle("is-active", k <= i); });
        }
      }
    })
      // الصفحة عربية: البطاقات تبدأ من اليمين، فنحرك المسار لليمين
      .to(track, { x: function () { return dist(); }, ease: "none" }, 0)
      .to(".journey__path", { x: function () { return dist(); }, ease: "none" }, 0)
      .to(path, { strokeDashoffset: 0, ease: "none" }, 0);

    gsap.from(stages, { y: 80, opacity: 0, rotate: -3, duration: 1, stagger: .06, ease: "expo.out", scrollTrigger: { trigger: sec, start: "top 70%" } });
  }

  /* بطاقات «في الواجهة»: كل بطاقة تصغر شوي لما تغطيها اللي بعدها */
  function stack() {
    var cards = gsap.utils.toArray(".feature");
    if (!cards.length) return;
    cards.forEach(function (c, i) {
      if (i === cards.length - 1 || isMobile) return; // على الجوال ما فيه تكديس
      gsap.fromTo(c, { scale: 1, filter: "brightness(1)" }, {
        scale: .92 + i * .02, filter: "brightness(.94)", ease: "none",
        scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top " + (90 + i * 16) + "px", scrub: true }
      });
    });
    gsap.from(cards, { y: 120, opacity: 0, duration: 1.2, stagger: .15, ease: "expo.out", scrollTrigger: { trigger: "#spotlightStack", start: "top 85%" } });
  }

  /* المعرض: القائمة تدخل وحدة وحدة، وشاشة المعاينة تطلع من تحت */
  function showcase() {
    if (!has("#projectList")) return;
    gsap.from("#projectList .pitem", { x: 40, opacity: 0, duration: .8, stagger: .035, ease: "expo.out", clearProps: "transform,opacity", scrollTrigger: { trigger: "#projectList", start: "top 85%" } });
    gsap.from(".showcase__body > .viewer", { y: 80, opacity: 0, duration: 1.1, ease: "expo.out", clearProps: "transform", scrollTrigger: { trigger: ".showcase__body", start: "top 80%" } });
  }

  /* أوف سكربت: الشريط النصي يتحرك مع التمرير */
  function offscript() {
    if (has(".parallax-text")) gsap.utils.toArray(".parallax-text").forEach(function (t) {
      gsap.fromTo(t, { xPercent: -10 }, { xPercent: 25, ease: "none", scrollTrigger: { trigger: t, start: "top bottom", end: "bottom top", scrub: true } });
    });
    if (!has(".os-marquee__track")) return;
    gsap.fromTo(".os-marquee__track", { xPercent: -10 }, { xPercent: 25, ease: "none", scrollTrigger: { trigger: ".offscript", start: "top bottom", end: "bottom top", scrub: true } });
    if (has(".os-loop")) gsap.from(".os-loop li", { y: 30, opacity: 0, duration: .7, stagger: .08, ease: "back.out(2)", scrollTrigger: { trigger: ".os-loop", start: "top 88%" } });
  }

  /* منظومة هيم: الشعارات تدخل بدوران خفيف */
  function holding() {
    if (!has(".eco")) return;
    // نشيل data-reveal منها لأن لها حركة خاصة، وإلا ممكن ترجع مخفية بعد ما تخلص الحركة
    document.querySelectorAll(".eco__item[data-reveal]").forEach(function (e) { e.removeAttribute("data-reveal"); });
    gsap.fromTo(".eco__item", { y: 60, rotateY: -25, opacity: 0 }, { y: 0, rotateY: 0, opacity: 1, duration: 1, stagger: .08, ease: "expo.out", clearProps: "transform", scrollTrigger: { trigger: ".eco", start: "top 85%" } });
  }

  /* الشعار في قسم الدعوة يدور مع التمرير */
  function cta() {
    if (!has(".cta")) return;
    gsap.fromTo(".cta__mark", { rotate: -90, scale: .6 }, { rotate: 0, scale: 1, ease: "none", scrollTrigger: { trigger: ".cta", start: "top bottom", end: "center center", scrub: true } });
    gsap.from(".cta__title", { y: 24, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".cta", start: "top 70%" } });
  }

  /* الصور تطلع بهدوء مع التمرير (بدون تكبير عشان ما تنقص أطرافها) */
  function media() {
    gsap.utils.toArray("[data-parallax] img").forEach(function (img) {
      // fromTo بقيمة نهائية صريحة: الصورة لازم تنتهي ظاهرة (opacity 1) مهما كانت حالتها قبل
      gsap.fromTo(img.parentNode, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: img.parentNode, start: "top 88%" } });
    });
  }

  /* دخول رأس الصفحة (الصفحات الداخلية) */
  function pageIn() {
    if (!has(".page-banner")) return;
    gsap.from(".page-banner .crumbs", { y: 20, opacity: 0, duration: .9, ease: "expo.out" });
    gsap.from(".page-intro__text > *:not(.intro-title)", { y: 30, opacity: 0, duration: 1, stagger: .07, ease: "expo.out", delay: .25 });

  }

  /* شريط الشركاء: ننسخ الشعارات عشان يدور بلا انقطاع */
  function marquee() {
    document.querySelectorAll("[data-marquee] .marquee__track").forEach(function (t) {
      Array.prototype.slice.call(t.children).forEach(function (n) {
        var c = n.cloneNode(true); c.setAttribute("aria-hidden", "true");
        if (c.tagName === "A") c.setAttribute("tabindex", "-1");
        t.appendChild(c);
      });
    });
  }

  return {
    init: function () {
      marquee();
      if (!window.gsap || !window.ScrollTrigger) return;
      gsap.registerPlugin(ScrollTrigger);
      progress(); reveal(); words(); counters(); journey(); stack(); showcase(); offscript(); holding(); cta(); media();
    },
    pageIn: function () { if (window.gsap) pageIn(); },
    isMobile: isMobile
  };
})();
