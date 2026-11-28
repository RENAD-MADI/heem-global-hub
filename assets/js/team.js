/* =========================================================
   team.js — يبني بطاقات الفريق من data/team.js
   ========================================================= */

window.HTeam = (function () {
  "use strict";

  function card(m) {
    var li = document.createElement("li");
    li.className = "member" + (m.lead ? " member--lead" : "");
    li.setAttribute("data-reveal", "");

    var ph = document.createElement("div");
    ph.className = "member__photo";
    var av = document.createElement("span");
    av.className = "member__av"; av.textContent = m.name.charAt(0); av.setAttribute("aria-hidden", "true");
    ph.appendChild(av);
    if (m.photo && /^[\w-]+\.(jpe?g|png|webp)$/i.test(m.photo)) {
      var img = document.createElement("img");
      img.alt = m.name; img.loading = "lazy"; img.decoding = "async";
      // الصورة تبان بس إذا تحمّلت، وإلا يبقى الحرف الأول
      img.addEventListener("load", function () { ph.classList.add("has-photo"); });
      img.addEventListener("error", function () { img.remove(); });
      img.src = "assets/images/team/" + m.photo;
      ph.appendChild(img);
    }

    var name = document.createElement("b"); name.textContent = m.name;
    var role = document.createElement("small"); role.textContent = m.role;
    li.appendChild(ph); li.appendChild(name); li.appendChild(role);
    return li;
  }

  return {
    init: function () {
      var ul = document.getElementById("teamGrid");
      if (!ul) return;
      (window.HEEM_TEAM || []).forEach(function (m) { ul.appendChild(card(m)); });
    }
  };
})();
