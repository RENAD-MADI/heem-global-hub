/* =========================================================
   contact.js — نموذج «راسلنا» في صفحة التواصل
   ما فيه خادم ولا قاعدة بيانات: النموذج يجهّز رسالة واتساب
   ويفتحها، فما تنحفظ بيانات الزائر في أي مكان.
   ========================================================= */

window.HContact = (function () {
  "use strict";

  var MAX = { name: 80, phone: 20, message: 1000 };

  function clean(v, max) {
    return String(v || "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
  }

  return {
    init: function () {
      var form = document.getElementById("contactForm");
      if (!form) return;
      var note = document.getElementById("formNote");

      // اختيار الاحتياج من الرابط (مثل contact.html?need=formation)
      try {
        var need = new URLSearchParams(location.search).get("need");
        var sel = form.elements.need;
        if (need && sel.querySelector('option[value="' + need.replace(/[^\w-]/g, "") + '"]')) sel.value = need;
      } catch (e) { /* رابط غير متوقع: نتجاهله */ }

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var c = window.HEEM_CONFIG || {};
        var wa = String(c.whatsapp || "").replace(/\D/g, "");
        var name = clean(form.elements.name.value, MAX.name);
        var phone = clean(form.elements.phone.value, MAX.phone);
        var needTxt = form.elements.need.options[form.elements.need.selectedIndex].text;
        var msg = clean(form.elements.message.value, MAX.message);

        if (!name || !msg) {
          note.textContent = "فضلاً اكتب اسمك ورسالتك.";
          note.className = "form__note is-error";
          (name ? form.elements.message : form.elements.name).focus();
          return;
        }
        if (!wa) { note.textContent = "رقم الواتساب غير مضاف بعد."; note.className = "form__note is-error"; return; }

        var text = "مرحباً حاضنة هيم،\n" +
          "الاسم: " + name + "\n" +
          (phone ? "الجوال: " + phone + "\n" : "") +
          "الاحتياج: " + needTxt + "\n\n" + msg;
        window.open("https://wa.me/" + wa + "?text=" + encodeURIComponent(text), "_blank", "noopener,noreferrer");
        note.textContent = "فتحنا لك واتساب والرسالة جاهزة، اضغط إرسال هناك.";
        note.className = "form__note is-ok";
      });
    }
  };
})();
