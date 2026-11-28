/* =========================================================
   interactions.js — حركات وتفاعل الصفحات الداخلية:
   ١) العناوين تطلع كلمة كلمة          ٢) توهج ذهبي يتبع الماوس على البطاقات
   ٣) رأس الصفحة: كلمة كبيرة تتحرك + صورة تميل مع الماوس
   ٤) البطاقات تنفتح كالمروحة          ٥) خطوات تنور مع التمرير وخط تقدم
   ٦) مدار أوف سكربت (قسم مثبّت)       ٧) فتح ناعم للأسئلة وجدول المقارنة
   تُستدعى قبل animations.js عشان تشيل data-reveal من العناصر اللي لها حركة خاصة
   ========================================================= */

window.HFx = (function () {
  "use strict";

  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var mobile = window.matchMedia("(max-width: 860px)").matches;
  function $$(s, root) { return Array.prototype.slice.call((root || document).querySelectorAll(s)); }

  /* ---------- ١) العناوين كلمة كلمة ---------- */
  function splitWords(el) {
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    var nodes = [], n;
    while ((n = walker.nextNode())) if (n.nodeValue.trim()) nodes.push(n);
    nodes.forEach(function (t) {
      var gold = t.parentNode.closest && t.parentNode.closest(".gold-text");
      var frag = document.createDocumentFragment();
      t.nodeValue.split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
        var w = document.createElement("span"); w.className = "sw";
        var i = document.createElement("span"); i.className = "sw__i" + (gold ? " gold-text" : "");
        i.textContent = part; w.appendChild(i); frag.appendChild(w);
      });
      t.parentNode.replaceChild(frag, t);
    });
    return el.querySelectorAll(".sw__i");
  }
  function headings() {
    $$(".page-banner h1, .intro-title, main .h2:not(.hero__title)").forEach(function (h) {
      if (h.closest(".hero")) return;
      h.removeAttribute("data-reveal"); h.removeAttribute("data-in");
      var words = splitWords(h);
      var inHero = !!h.closest(".page-banner, .page-intro");
      gsap.from(words, {
        yPercent: 110, duration: 1, stagger: .035, ease: "expo.out", delay: inHero ? .25 : 0,
        scrollTrigger: inHero ? null : { trigger: h, start: "top 86%" }
      });
    });
  }

  /* ---------- ٢) توهج يتبع الماوس ---------- */
  function glow() {
    if (!fine) return;
    var sel = ".feat, .path, .tier, .member, .timeline li, .vmv article, .skills6 li, .ccard, .howinfo__card, .tracks4 li, .loop5 li, .stat, .philosophy__list li";
    $$(sel).forEach(function (c) {
      if (getComputedStyle(c).position === "static") c.style.position = "relative";
      var s = document.createElement("span"); s.className = "glow-spot"; s.setAttribute("aria-hidden", "true");
      c.appendChild(s);
    });
    document.addEventListener("pointermove", function (e) {
      var c = e.target.closest && e.target.closest(sel); if (!c) return;
      var r = c.getBoundingClientRect();
      c.style.setProperty("--mx", (e.clientX - r.left) + "px");
      c.style.setProperty("--my", (e.clientY - r.top) + "px");
    }, { passive: true });
  }

  /* ---------- ٣) رأس الصفحة: الصورة تظهر بهدوء (بدون قص ولا تكبير) ---------- */
  function pageHero() {
    var media = document.querySelector(".page-intro__media");
    if (media) gsap.from(media, { y: 40, opacity: 0, duration: 1.3, ease: "expo.out", delay: .2 });
  }

  /* ---------- ٤) البطاقات تنفتح كالمروحة ---------- */
  function fans() {
    $$(".paths, .tiers, .vmv, .features, .loop5").forEach(function (g) {
      var kids = $$(":scope > *", g);
      kids.forEach(function (k) { k.removeAttribute("data-reveal"); });
      var mid = (kids.length - 1) / 2;
      // في الصفحات الداخلية القوائم صفوف مفتوحة: تدخل وحدة وحدة من الجنب بدل المروحة
      if (document.body.classList.contains("is-inner") && g.matches(".paths, .features, .vmv")) {
        gsap.from(kids, { x: -50, opacity: 0, duration: 1, stagger: .09, ease: "expo.out", clearProps: "transform,opacity", scrollTrigger: { trigger: g, start: "top 84%" } });
        return;
      }
      gsap.from(kids, {
        // على الجوال البطاقات تحت بعض: نكتفي بالطلوع بدون دوران عشان ما تطلع برا الشاشة
        y: 90, opacity: 0, rotate: function (i) { return mobile ? 0 : (i - mid) * -5; }, rotateY: function (i) { return mobile ? 0 : (i - mid) * 12; },
        transformOrigin: "50% 100%", transformPerspective: 900, duration: 1.2, stagger: .08, ease: "expo.out", clearProps: "transform,opacity",
        scrollTrigger: { trigger: g, start: "top 82%" }
      });
    });
  }

  /* ---------- ٥) خطوات تنور مع التمرير ---------- */
  function steps() {
    // خطوات التأسيس والمهارات والفلسفة: كل عنصر ينور لما يوصل نص الشاشة
    $$(".timeline > li, .skills6 > li, .philosophy__list > li").forEach(function (li) {
      ScrollTrigger.create({ trigger: li, start: "top 70%", end: "bottom 30%", toggleClass: { targets: li, className: "is-lit" } });
    });
    // الأيام الـ١٢: خط ذهبي يمتلي، والأيام تنور بالترتيب
    $$(".days__list").forEach(function (ol) {
      var items = $$("li", ol);
      ScrollTrigger.create({
        trigger: ol, start: "top 70%", end: "bottom 60%", scrub: true,
        onUpdate: function (st) {
          ol.style.setProperty("--p", st.progress.toFixed(3));
          var k = Math.round(st.progress * items.length);
          items.forEach(function (li, j) { li.classList.toggle("is-lit", j < k); });
        }
      });
    });

  }

  /* ---------- ٦) مدار أوف سكربت ---------- */
  function orbit() {
    var sec = document.getElementById("loop"); if (!sec || mobile) return;
    var list = sec.querySelector(".loop5"); if (!list) return;
    var data = $$("li", list).map(function (li) { return { n: li.querySelector("b").textContent, t: li.querySelector("h3").textContent, p: li.querySelector("p").textContent }; });

    var wrap = document.createElement("div"); wrap.className = "orbit"; wrap.setAttribute("aria-hidden", "true");
    var ring = document.createElement("div"); ring.className = "orbit__ring";
    var R = 42;
    var svg = '<svg viewBox="0 0 100 100" class="orbit__svg"><circle cx="50" cy="50" r="' + R + '" class="orbit__track"/><circle cx="50" cy="50" r="' + R + '" class="orbit__prog" id="orbitProg" pathLength="100"/></svg>';
    ring.innerHTML = svg; // أرقام ثابتة فقط
    data.forEach(function (d, i) {
      var a = (i / data.length) * Math.PI * 2 - Math.PI / 2;
      var node = document.createElement("span"); node.className = "orbit__node";
      node.style.left = (50 + R * Math.cos(a)) + "%"; node.style.top = (50 + R * Math.sin(a)) + "%";
      var b = document.createElement("b"); b.textContent = d.n;
      var s = document.createElement("small"); s.textContent = d.t;
      node.appendChild(b); node.appendChild(s); ring.appendChild(node);
    });
    var center = document.createElement("div"); center.className = "orbit__center";
    center.innerHTML = '<svg viewBox="0 0 100 100"><use href="#emblem-lines"/></svg>';
    ring.appendChild(center);

    var panel = document.createElement("div"); panel.className = "orbit__panel";
    var pn = document.createElement("p"); pn.className = "orbit__n";
    var pt = document.createElement("h3"); var pp = document.createElement("p"); pp.className = "orbit__p";
    var hint = document.createElement("p"); hint.className = "orbit__hint"; hint.textContent = "مرّر لتنتقل بين مراحل الدورة";
    panel.appendChild(pn); panel.appendChild(pt); panel.appendChild(pp); panel.appendChild(hint);
    wrap.appendChild(ring); wrap.appendChild(panel);
    list.parentNode.insertBefore(wrap, list);
    list.classList.add("loop5--sr"); // القائمة الأصلية تبقى لقارئ الشاشة

    var nodes = $$(".orbit__node", ring), cur = -1;
    function set(i) {
      if (i === cur) return; cur = i;
      nodes.forEach(function (n, k) { n.classList.toggle("is-on", k === i); n.classList.toggle("is-done", k < i); });
      pn.textContent = data[i].n + " / 0" + data.length; pt.textContent = data[i].t; pp.textContent = data[i].p;
      gsap.fromTo([pt, pp], { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .5, stagger: .06, ease: "expo.out" });
    }
    set(0);
    ScrollTrigger.create({
      // نثبّت المدار نفسه في وسط الشاشة (مو القسم كامل) عشان ما ينقص
      trigger: wrap, start: "center 54%", end: "+=" + (data.length * 55) + "%", pin: true, scrub: true,
      onUpdate: function (st) {
        var i = Math.min(data.length - 1, Math.floor(st.progress * data.length));
        set(i);
        document.getElementById("orbitProg").style.strokeDashoffset = (100 - st.progress * 100).toFixed(2);
        ring.style.setProperty("--rot", (-st.progress * 360 / data.length * (data.length - 1)).toFixed(1) + "deg");
      }
    });
  }

  /* ---------- ٧) فتح ناعم ---------- */
  function details() {
    $$(".faq details, details.compare").forEach(function (d) {
      d.addEventListener("toggle", function () {
        if (!d.open) return;
        var body = d.querySelector("p, .compare__wrap");
        if (body) gsap.from(body, { height: 0, opacity: 0, duration: .5, ease: "power3.out", clearProps: "height,opacity" });
        var rows = d.querySelectorAll("tbody tr");
        if (rows.length) gsap.from(rows, { x: 30, opacity: 0, duration: .5, stagger: .05, ease: "power3.out", clearProps: "transform,opacity" });
        if (window.ScrollTrigger) setTimeout(function () { ScrollTrigger.refresh(); }, 520);
      });
    });
    // كلمة المؤسسين تنور كلمة كلمة مثل الجملة التعريفية
    var q = document.querySelector(".founders blockquote > p:first-child");
    if (q) { q.setAttribute("data-words", ""); q.classList.add("statement--light"); }
  }

  return {
    init: function () {
      if (!window.gsap || !window.ScrollTrigger) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      headings(); glow(); pageHero(); fans(); steps(); orbit(); details();
    }
  };
})();
