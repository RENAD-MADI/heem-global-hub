/* =========================================================
   main.js — التشغيل: الأجزاء المشتركة، التمرير الناعم، ثم الحركات
   ========================================================= */

(function () {
  "use strict";

  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lenis = null;

  // الهيدر والفوتر وغيرها (مشتركة بين كل الصفحات)
  window.HLayout.build();

  // المحتوى والتفاعلات تشتغل حتى لو المكتبات ما تحملت
  window.HProjects.init();
  window.HSteps.init();
  window.HTeam.init();
  window.HContact.init();
  window.HUI.init();

  if (!window.gsap || !window.ScrollTrigger) { root.classList.remove("is-loading"); return; }
  gsap.registerPlugin(ScrollTrigger);

  // التمرير الناعم مربوط بساعة GSAP
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ duration: 1.15, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }, smoothWheel: true });
    lenis.stop();
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.addEventListener("refresh", function () { lenis.resize(); });
  }

  if (!reduce) window.HHero.init();
  window.HFx.init();   // حركات الصفحات الداخلية (قبل HAnim)
  window.HAnim.init();

  function start() {
    root.classList.remove("is-loading");
    if (lenis) lenis.start();
    if (!reduce) window.HHero.intro();
    window.HAnim.pageIn();
    ScrollTrigger.refresh();
    // رابط فيه # لقسم معيّن (مثل program.html#packages)
    if (location.hash && /^#[\w-]+$/.test(location.hash)) {
      var t = document.querySelector(location.hash);
      if (t) setTimeout(function () { lenis ? lenis.scrollTo(t, { offset: -90, immediate: true }) : t.scrollIntoView(); }, 60);
    }
  }

  window.HLayout.enter(function (first) {
    if (!first) return start();

    // أول زيارة: شاشة التحميل بعداد يمشي مع تحميل الخط
    var loader = document.getElementById("loader");
    var count = document.getElementById("loaderCount");
    var o = { v: 0 };
    var counter = gsap.to(o, { v: 90, duration: 1.6, ease: "power2.out", onUpdate: function () { count.textContent = Math.round(o.v); } });

    function done() {
      counter.kill();
      gsap.to(o, {
        v: 100, duration: .4, onUpdate: function () { count.textContent = Math.round(o.v); },
        onComplete: function () {
          gsap.to(loader, { clipPath: "inset(0 0 100% 0)", duration: 1, ease: "expo.inOut", onComplete: function () { loader.remove(); } });
          start();
        }
      });
    }

    // ننتظر الخط (والحد الأدنى لرسم الشعار)، وبحد أقصى ٣ ثواني
    var started = Date.now(), fired = false;
    function go() {
      if (fired) return; fired = true;
      setTimeout(done, Math.max(0, 1300 - (Date.now() - started)));
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go);
    else window.addEventListener("load", go);
    setTimeout(go, 3000);
  });
})();
