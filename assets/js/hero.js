/* =========================================================
   hero.js — مشهد الغلاف: شعار هيم ينفصل لست طبقات مع التمرير
   كل طبقة = مرحلة من مراحل الاحتضان (مثل «العرض المفكك» للمنتجات)
   ========================================================= */

window.HHero = (function () {
  "use strict";

  var stage, layers, labels, lines, emblem;
  var mq = window.matchMedia("(max-width: 860px)");
  function isMobile() { return mq.matches; }

  function intro() {
    // دخول الطبقات بعد شاشة التحميل
    // (نحرّك y و opacity فقط؛ z محجوز لمشهد التمرير)
    gsap.from(layers, { y: function (i) { return (i % 2 ? 1 : -1) * (160 + i * 30); }, opacity: 0, duration: 1.6, stagger: .08, ease: "expo.out" });
    gsap.from("[data-hero-in]", { yPercent: 110, opacity: 0, duration: 1.2, stagger: .09, ease: "expo.out", delay: .15 });
  }

  // المسافة بين الطبقات تتناسب مع حجم الشعار
  function spread() { return stage.offsetWidth * (isMobile() ? 0.15 : 0.13); }

  // يرسم خطوط التوصيل من كل عنوان إلى طبقته
  function drawLines(alpha) {
    if (isMobile() || !lines) return;
    var box = lines.getBoundingClientRect();
    var out = "";
    labels.forEach(function (li) {
      // نقيس الشكل نفسه داخل الطبقة (بعد التحويل ثلاثي الأبعاد)
      var shape = layers[+li.dataset.for].querySelector("svg > *");
      var r = shape.getBoundingClientRect(), l = li.getBoundingClientRect();
      var ax = r.right - r.width * 0.2 - box.left, ay = r.top + r.height * 0.5 - box.top;
      var bx = l.left - box.left - 6, by = l.top + l.height / 2 - box.top;
      out += '<line x1="' + ax.toFixed(1) + '" y1="' + ay.toFixed(1) + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '"/>' +
             '<circle cx="' + ax.toFixed(1) + '" cy="' + ay.toFixed(1) + '" r="3.5"/>';
    });
    lines.innerHTML = out; // أرقام محسوبة فقط، بدون أي نص من المستخدم
    lines.style.opacity = alpha;
  }

  function scrollScene() {
    var labelP = { v: 0 };

    var tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: "#hero", start: "top top", end: "bottom bottom", scrub: 1,
        invalidateOnRefresh: true
      },
      // نرسم الخطوط مع كل إطار يتحرك فيه المشهد
      onUpdate: function () { drawLines(labelP.v); }
    });

    // ١) النص يطلع لفوق، والشعار ينتقل للوسط
    tl.to(".hero__copy", { y: -120, opacity: 0, duration: .22 }, 0)
      .to(".scroll-hint", { opacity: 0, duration: .08 }, 0)
      .to(stage, {
        // الجوال: وسط الشاشة فوق العناوين · الكمبيوتر: يسار العناوين
        x: function () {
          var r = emblem.getBoundingClientRect();
          return window.innerWidth * (isMobile() ? 0.5 : 0.42) - (r.left + r.width / 2);
        },
        y: function () {
          if (!isMobile()) return 0;
          var r = emblem.getBoundingClientRect();
          return window.innerHeight * 0.42 - (r.top + r.height / 2);
        },
        duration: .3
      }, .02);

    // ٢) الشعار يميل ويتفكك لطبقات
    tl.to(stage, { rotationX: 58, rotation: -38, scale: function () { return isMobile() ? .8 : .86; }, duration: .3 }, .12)
      .to(layers, { z: function (i) { return (2.5 - i) * spread(); }, "--glass": 1, duration: .32, stagger: .01 }, .2)
      .to(".hero__glow", { scale: 1.3, opacity: .7, duration: .4 }, .1);

    // ٣) العناوين والخطوط
    tl.fromTo(labels, { opacity: 0, x: function () { return isMobile() ? 0 : 40; } }, { opacity: 1, x: 0, duration: .12, stagger: .025, immediateRender: false }, .44)
      .to(labelP, { v: 1, duration: .15 }, .46)
      .to("#heroCaption", { opacity: 1, y: 0, duration: .1 }, .66);

    // ٤) لمسة أخيرة: الطبقات تدور شوي قبل ما نطلع من القسم
    tl.to(stage, { rotation: -26, duration: .3 }, .7);

    gsap.set("#heroCaption", { y: 20 });
  }

  // ميلان خفيف مع حركة الماوس
  function mouse() {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    var ry = gsap.quickTo(stage, "rotationY", { duration: 1.2, ease: "power3.out" });
    window.addEventListener("pointermove", function (e) {
      ry((e.clientX / window.innerWidth - .5) * 22);
    }, { passive: true });
  }

  return {
    init: function () {
      stage = document.getElementById("emblemStage");
      emblem = document.getElementById("emblem");
      if (!stage || !window.gsap) return;
      layers = gsap.utils.toArray("#emblemStage .layer");
      labels = gsap.utils.toArray("#explodeLabels li");
      lines = document.getElementById("explodeLines");
      gsap.set(stage, { transformPerspective: 0 });
      scrollScene();
      mouse();
    },
    intro: intro
  };
})();
