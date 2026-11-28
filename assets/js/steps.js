/* =========================================================
   steps.js — آلية الحصول على الخدمات (١٠ خطوات تفاعلية)
   ========================================================= */

window.HSteps = (function () {
  "use strict";

  // النصوص من موقع الحاضنة الحالي hub.heemglo.sa
  var STEPS = [
    ["تقديم الطلب", "تقديم طلب الاستفادة من خلال المنصة أو التواصل معنا مباشرة."],
    ["اختيار الباقة", "اختيار الباقة المناسبة للمشروع ورفع البيانات الأساسية."],
    ["المراجعة والتقييم", "مراجعة الطلب من فريق هيم وتقييم نطاق الخدمة والاحتياج."],
    ["جلسة الانطلاق", "التواصل مع المستفيد وعقد جلسة أولية لتقييم المشروع وتحديد الأولويات."],
    ["تفعيل الخدمات", "تفعيل مساحة العمل المشتركة حسب الباقة المختارة والتجهيز للخدمات."],
    ["بدء التنفيذ", "بدء جلسات الإرشاد والاستشارات وتنفيذ المخرجات المتفق عليها."],
    ["التسليم والمراجعة", "تسليم الملفات والمخرجات ومراجعتها مع المستفيد."],
    ["المتابعة والدعم", "متابعة المستفيد وإرشاده خلال مدة الباقة."],
    ["إغلاق الطلب", "إغلاق الطلب بعد استكمال جميع الخدمات والمخرجات المتفق عليها."],
    ["النمو والتوسع", "دخول السوق السعودي وتطوير الأعمال واستمرار الدعم حسب الاحتياج."]
  ];

  var i = 0, dots, timer, manual = false;

  function render(n, user) {
    i = (n + STEPS.length) % STEPS.length;
    dots.forEach(function (d, k) {
      d.classList.toggle("is-active", k === i);
      d.classList.toggle("is-done", k < i);
      d.setAttribute("aria-current", k === i ? "step" : "false");
    });
    document.getElementById("stepNum").textContent = i + 1;
    document.getElementById("stepTitle").textContent = STEPS[i][0];
    document.getElementById("stepText").textContent = STEPS[i][1];
    document.getElementById("stepperFill").style.transform = "scaleX(" + (i / (STEPS.length - 1)) + ")";
    if (window.gsap) gsap.fromTo("#stepperPanel h3, #stepperPanel #stepText", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .45, stagger: .06, ease: "expo.out" });
    if (user) { manual = true; clearInterval(timer); } // لما الزائر يختار بنفسه نوقف التشغيل التلقائي
  }

  return {
    init: function () {
      var ol = document.getElementById("stepperDots");
      if (!ol) return;
      STEPS.forEach(function (s, k) {
        var li = document.createElement("li");
        var b = document.createElement("button");
        b.type = "button"; b.textContent = k + 1; b.dataset.step = k;
        b.setAttribute("aria-label", "الخطوة " + (k + 1) + ": " + s[0]);
        li.appendChild(b); ol.appendChild(li);
      });
      dots = Array.prototype.slice.call(ol.querySelectorAll("button"));
      ol.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) render(+b.dataset.step, true); });
      document.getElementById("stepPrev").addEventListener("click", function () { render(i - 1, true); });
      document.getElementById("stepNext").addEventListener("click", function () { render(i + 1, true); });
      render(0);

      // تشغيل تلقائي لما يكون القسم ظاهر
      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduce && "IntersectionObserver" in window) {
        new IntersectionObserver(function (en) {
          clearInterval(timer);
          if (en[0].isIntersecting && !manual) timer = setInterval(function () { render(i + 1); }, 3200);
        }, { threshold: .5 }).observe(document.getElementById("stepper"));
      }
    }
  };
})();
