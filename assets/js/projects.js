/* =========================================================
   projects.js — يبني عرض المشاريع من data/projects.js
   ١) «في الواجهة»: بطاقات كبيرة تتكدّس، والصورة كاملة بدون قص
   ٢) المعرض: قائمة المشاريع + شاشة معاينة (صور كاملة ومعرض مصغرات)
   ٣) عارض الصورة بالحجم الكامل
   كل النصوص تنحط بـ textContent، فما فيه أي HTML ينحقن في الصفحة
   ========================================================= */

window.HProjects = (function () {
  "use strict";

  var IMG = "assets/images/";
  var list = window.HEEM_PROJECTS || [];
  var byId = {};
  list.forEach(function (p) { byId[p.id] = p; });
  var current = null;

  // نقبل فقط روابط https الكاملة
  function safeUrl(u) {
    try { var x = new URL(u); return x.protocol === "https:" ? x.href : null; } catch (e) { return null; }
  }
  function host(u) { try { return new URL(u).host.replace(/^www\./, ""); } catch (e) { return ""; } }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function img(src, alt, cls) {
    var i = el("img", cls);
    i.src = src; i.alt = alt || ""; i.loading = "lazy"; i.decoding = "async";
    return i;
  }
  function shotSrc(s) { return IMG + "sites/" + s; }

  // شعار المشروع، أو اسمه بخط ذهبي إذا ما عنده شعار (مثل امتثال)
  function logoNode(p, wordCls) {
    if (p.logo) return img(IMG + "projects/" + p.logo, p.name + " — " + p.en);
    return el("span", wordCls, p.name);
  }

  /* ---------- ١) في الواجهة ---------- */
  function spotlight() {
    var wrap = document.getElementById("spotlightStack");
    if (!wrap) return;
    var themes = ["", "feature--dark", "feature--sand"];
    (window.HEEM_SPOTLIGHT || []).forEach(function (id, i) {
      var p = byId[id]; if (!p) return;
      var card = el("article", "feature " + themes[i % 3]);
      card.style.setProperty("--i", i);

      var info = el("div", "feature__info");
      info.appendChild(el("p", "feature__num", "0" + (i + 1) + " — في الواجهة"));
      // المشروع اللي ما له شعار (امتثال) يكفيه الاسم بالخط الذهبي
      if (p.logo) { var lg = el("div", "feature__logo"); lg.appendChild(logoNode(p)); info.appendChild(lg); }
      info.appendChild(el("h3", "feature__name" + (p.logo ? "" : " feature__name--word gold-text"), p.name));
      info.appendChild(el("span", "feature__tag", p.tag));
      info.appendChild(el("p", "feature__desc", p.desc));
      var more = el("button", "btn " + (i === 1 ? "btn--gold" : "btn--dark"));
      more.type = "button"; more.dataset.show = p.id;
      more.appendChild(el("span", null, "اعرض المشروع"));
      var ar = el("i", "arrow", "←"); ar.setAttribute("aria-hidden", "true"); more.appendChild(ar);
      info.appendChild(more);
      if (p.id === "zyron") info.appendChild(el("p", "feature__badge", "✦ الشركة المنفذة لهذا الموقع"));

      // الصورة كاملة داخل إطار متصفح، وتنفتح بالحجم الكامل عند الضغط
      var media = el("button", "feature__media");
      media.type = "button"; media.dataset.zoom = shotSrc(p.shots[0]); media.dataset.cursor = "تكبير";
      media.setAttribute("aria-label", "عرض صورة " + p.name + " بالحجم الكامل");
      var bar = el("span", "feature__browser"); bar.setAttribute("aria-hidden", "true");
      bar.appendChild(el("i")); bar.appendChild(el("i")); bar.appendChild(el("i"));
      media.appendChild(bar);
      // بطاقات الواجهة تتكدّس فوق بعض، فنحمّل صورها فوراً بدل التحميل مع التمرير
      var shot = img(shotSrc(p.shots[0]), "واجهة " + p.name); shot.loading = "eager";
      media.appendChild(shot);

      card.appendChild(info); card.appendChild(media);
      wrap.appendChild(card);
    });
  }

  /* ---------- ٢) المعرض ---------- */
  var catName = { tech: "تقنية ومنصات", ai: "ذكاء اصطناعي", market: "تجارة وخدمات", program: "برامج الحاضنة" };

  function buildList() {
    var ol = document.getElementById("projectList");
    if (!ol) return;
    list.forEach(function (p, i) {
      var li = el("li", "pitem");
      li.dataset.cat = p.cat;
      var b = el("button", "pitem__btn");
      b.type = "button"; b.dataset.id = p.id;
      b.setAttribute("aria-controls", "viewer");
      b.appendChild(el("span", "pitem__n", (i + 1 < 10 ? "0" : "") + (i + 1)));
      var t = el("span", "pitem__t");
      t.appendChild(el("b", null, p.name));
      t.appendChild(el("small", null, p.tag));
      b.appendChild(t);
      var lg = el("span", "pitem__logo"); lg.appendChild(logoNode(p, "pitem__word")); b.appendChild(lg);
      li.appendChild(b);
      // للجوال: المعاينة تنفتح تحت المشروع نفسه
      li.appendChild(el("div", "pitem__slot"));
      ol.appendChild(li);
    });
  }

  function setMedia(p, idx) {
    var fig = document.getElementById("viewerMedia");
    fig.replaceChildren();
    fig.classList.toggle("is-logo", !p.shots);
    if (p.shots) {
      var b = el("button", "viewer__zoom");
      b.type = "button"; b.dataset.zoom = shotSrc(p.shots[idx]); b.dataset.cursor = "تكبير";
      b.setAttribute("aria-label", "عرض الصورة بالحجم الكامل");
      var big = img(shotSrc(p.shots[idx]), "صورة من " + p.name); big.loading = "eager"; // صورة المعاينة الحالية
      b.appendChild(big);
      fig.appendChild(b);
    } else {
      var box = el("div", "viewer__logobox");
      box.appendChild(logoNode(p, "viewer__word"));
      box.appendChild(el("span", "viewer__cat", catName[p.cat] || ""));
      fig.appendChild(box);
    }
    var th = document.getElementById("viewerThumbs");
    th.querySelectorAll("button").forEach(function (x, k) { x.classList.toggle("is-active", k === idx); });
  }

  function show(id, animate) {
    var p = byId[id]; if (!p) return;
    current = id;
    var viewer = document.getElementById("viewer");
    var apply = function () {
      document.getElementById("viewerUrl").textContent = p.url ? host(p.url) : p.en.toLowerCase();
      var th = document.getElementById("viewerThumbs");
      th.replaceChildren();
      th.hidden = !(p.shots && p.shots.length > 1);
      (p.shots || []).forEach(function (s, k) {
        var b = el("button", "viewer__thumb"); b.type = "button"; b.dataset.shot = k;
        b.setAttribute("aria-label", "الصورة " + (k + 1));
        b.appendChild(img(shotSrc(s), ""));
        th.appendChild(b);
      });
      setMedia(p, 0);
      var lg = document.getElementById("viewerLogo"); lg.replaceChildren();
      if (p.logo) lg.appendChild(img(IMG + "projects/" + p.logo, ""));
      lg.hidden = !p.logo;
      document.getElementById("viewerTag").textContent = p.tag + " · " + (catName[p.cat] || "");
      document.getElementById("viewerName").textContent = p.name;
      document.getElementById("viewerEn").textContent = p.en;
      document.getElementById("viewerDesc").textContent = p.desc;
      var a = document.getElementById("viewerLink"), u = safeUrl(p.url);
      a.hidden = !u; if (u) a.href = u;
    };

    document.querySelectorAll("#projectList .pitem__btn").forEach(function (b) {
      var on = b.dataset.id === id;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });

    // الجوال: ننقل شاشة المعاينة تحت المشروع المختار
    var mobile = window.matchMedia("(max-width: 860px)").matches;
    var btn = document.querySelector('#projectList .pitem__btn[data-id="' + id + '"]');
    if (mobile && btn) btn.parentNode.querySelector(".pitem__slot").appendChild(viewer);
    else if (!mobile) document.querySelector(".showcase__body").appendChild(viewer);

    if (animate && window.gsap) {
      gsap.to(viewer, { opacity: 0, y: 14, duration: .18, ease: "power2.in", onComplete: function () {
        apply();
        gsap.to(viewer, { opacity: 1, y: 0, duration: .5, ease: "expo.out" });
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      } });
    } else apply();
  }

  function events() {
    var listEl = document.getElementById("projectList");
    if (!listEl) return;
    listEl.addEventListener("click", function (e) {
      var b = e.target.closest(".pitem__btn"); if (b) show(b.dataset.id, true);
    });
    // معاينة سريعة عند مرور الماوس (الكمبيوتر فقط)
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      var t;
      listEl.addEventListener("mouseover", function (e) {
        var b = e.target.closest(".pitem__btn"); if (!b || b.dataset.id === current) return;
        clearTimeout(t); t = setTimeout(function () { show(b.dataset.id, true); }, 140);
      });
    }
    document.getElementById("viewerThumbs").addEventListener("click", function (e) {
      var b = e.target.closest(".viewer__thumb"); if (b) setMedia(byId[current], +b.dataset.shot);
    });

    // أزرار «اعرض المشروع» في بطاقات الواجهة
    document.addEventListener("click", function (e) {
      var s = e.target.closest("[data-show]"); if (!s) return;
      setFilter("all");
      show(s.dataset.show, false);
      var target = document.getElementById("showcase");
      if (window.__lenis) window.__lenis.scrollTo(target, { offset: -20, duration: 1.4 });
      else target.scrollIntoView({ behavior: "smooth" });
    });
  }

  /* ---------- التصفية ---------- */
  function setFilter(f) {
    var bar = document.getElementById("filters");
    bar.querySelectorAll("button").forEach(function (x) {
      var on = x.dataset.filter === f; x.classList.toggle("is-active", on); x.setAttribute("aria-selected", on ? "true" : "false");
    });
    var shown = [];
    document.querySelectorAll("#projectList .pitem").forEach(function (li) {
      var ok = f === "all" || li.dataset.cat === f;
      li.hidden = !ok;
      if (ok) shown.push(li);
    });
    document.getElementById("showCount").textContent = shown.length;
    return shown;
  }
  function filters() {
    var bar = document.getElementById("filters");
    if (!bar) return;
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-filter]"); if (!b) return;
      var shown = setFilter(b.dataset.filter);
      if (shown.length) show(shown[0].querySelector(".pitem__btn").dataset.id, true);
      if (window.gsap) gsap.fromTo(shown, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: .45, stagger: .03, ease: "power3.out", clearProps: "transform" });
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });
  }

  /* ---------- دليل الشركات المحتضنة: بطاقات + بحث + تصفية ---------- */
  var CATS = { tech: "تقنية ومنصات", ai: "ذكاء اصطناعي", market: "تجارة وخدمات وصناعة" };
  function norm(t) { return String(t || "").toLowerCase().replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي"); }
  function directory() {
    var grid = document.getElementById("dirGrid"); if (!grid) return;
    var q = document.getElementById("dirSearch"), chips = document.getElementById("dirChips"), count = document.getElementById("dirCount"), empty = document.getElementById("dirEmpty");
    var cos = list.filter(function (p) { return p.cat !== "program"; });
    cos.forEach(function (p) {
      var card = el("article", "co");
      card.dataset.cat = p.cat;
      card.dataset.text = norm([p.name, p.en, p.tag, p.desc, CATS[p.cat]].join(" "));
      var head = el("div", "co__head");
      var logo = el("div", "co__logo" + (p.logo ? "" : " co__logo--word")); logo.appendChild(logoNode(p, "co__word")); head.appendChild(logo);
      var names = el("div", "co__names"); names.appendChild(el("h3", "", p.name)); names.appendChild(el("p", "co__en", p.en)); head.appendChild(names);
      card.appendChild(head);
      var meta = el("ul", "co__meta");
      meta.appendChild(el("li", "", p.tag));
      meta.appendChild(el("li", "co__cat", CATS[p.cat] || ""));
      if (p.stage) meta.appendChild(el("li", "co__stage", p.stage));
      card.appendChild(meta);
      card.appendChild(el("p", "co__desc", p.desc));
      var foot = el("div", "co__foot"), u = safeUrl(p.url);
      if (u) { var a = el("a", "more", "الموقع الرسمي "); a.href = u; a.target = "_blank"; a.rel = "noopener noreferrer"; a.appendChild(el("i", "", "↗")); foot.appendChild(a); foot.appendChild(el("span", "co__host", host(u))); }
      else { var b = el("a", "more", "عرض المشروع "); b.href = "#showcase"; b.dataset.show = p.id; b.appendChild(el("i", "", "←")); foot.appendChild(b); }
      card.appendChild(foot);
      grid.appendChild(card);
    });
    var cat = "all";
    function apply() {
      var t = norm(q && q.value.trim()), n = 0;
      grid.querySelectorAll(".co").forEach(function (c) {
        var ok = (cat === "all" || c.dataset.cat === cat) && (!t || c.dataset.text.indexOf(t) > -1);
        c.hidden = !ok; if (ok) n++;
      });
      if (count) count.textContent = n;
      if (empty) empty.hidden = n > 0;
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    }
    if (q) q.addEventListener("input", apply);
    if (chips) chips.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-cat]"); if (!b) return;
      cat = b.dataset.cat;
      chips.querySelectorAll("button").forEach(function (x) { var on = x === b; x.classList.toggle("is-active", on); x.setAttribute("aria-pressed", on); });
      apply();
    });
    // «عرض المشروع»: يفتح المشروع في العارض تحت
    grid.addEventListener("click", function (e) {
      var a = e.target.closest("[data-show]"); if (!a) return;
      show(a.dataset.show, false);
    });
    apply();
  }

  /* ---------- ٣) عارض الصورة بالحجم الكامل ---------- */
  var lb, lastFocus;
  function openZoom(src) {
    lastFocus = document.activeElement;
    var fig = document.getElementById("lightboxFig");
    fig.replaceChildren(img(src, "الصورة بالحجم الكامل"));
    lb.hidden = false;
    document.documentElement.classList.add("modal-open");
    if (window.__lenis) window.__lenis.stop();
    if (window.gsap) gsap.fromTo(fig, { opacity: 0, scale: .94 }, { opacity: 1, scale: 1, duration: .5, ease: "expo.out" });
    lb.querySelector(".lightbox__close").focus();
  }
  function closeZoom() {
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    document.documentElement.classList.remove("modal-open");
    if (window.__lenis) window.__lenis.start();
    if (lastFocus) lastFocus.focus();
  }
  function lightbox() {
    lb = document.getElementById("lightbox");
    if (!lb) return;
    document.addEventListener("click", function (e) {
      var z = e.target.closest("[data-zoom]");
      if (z) return openZoom(z.dataset.zoom);
      if (!lb.hidden && (e.target === lb || e.target.closest("[data-close]") || e.target.closest(".lightbox__fig"))) closeZoom();
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeZoom(); });
  }

  return {
    safeUrl: safeUrl,
    init: function () {
      spotlight(); buildList(); filters(); events(); lightbox(); directory();
      if (list.length && document.getElementById("viewer")) show(list[0].id, false);
      // إذا تغيّر المقاس (جوال ↔ كمبيوتر) نرجّع المعاينة لمكانها الصحيح
      window.matchMedia("(max-width: 860px)").addEventListener("change", function () { if (current) show(current, false); });
    }
  };
})();
