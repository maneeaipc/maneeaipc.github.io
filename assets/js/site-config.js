/* مَنيـع — إعدادات مركزية للتواصل.
   ضع الرقم والبريد هنا فقط، وتتحدّث روابط tel: و mailto: تلقائيًا في الشريط العلوي.
   مثال: phone: '+966500000000', email: 'ipc@example.sa' */
/* رابط خادم التقييمات (Google Apps Script → Deploy → Web app → رابط /exec).
   يبقى فارغًا حتى النشر؛ في المعاينة المحلية فقط يُستخدم خادم تجريبي على المنفذ 8813. */
window.MANEE_API = 'https://script.google.com/macros/s/AKfycbzxikyEYusY0SKJ1OtPCnDNkUtsXMtGY8xgkBfW2gFkIiCfKPIZrimLEZpETvmyY56d/exec'; // خادم مَنيـع على maneeaipc@gmail.com (نُشر 27 نوفمبر 2026)
if (!window.MANEE_API && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) window.MANEE_API = 'http://localhost:8813/exec';
/* اختبار محلي فقط: ?mock=1 يوجّه المعاينة للخادم التجريبي (8813) بدل الخادم الحقيقي، و?mock=0 يلغيه */
(function () {
  if (!/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;
  try { var m = /[?&]mock=([01])/.exec(location.search); if (m) sessionStorage.setItem('manee-mock', m[1]); if (sessionStorage.getItem('manee-mock') === '1') window.MANEE_API = 'http://localhost:8813/exec'; } catch (e) {}
})();

/* صورة رئيس القسم: ضع الملف في assets/img/official/leader.jpg ثم غيّر القيمة إلى true
   (تبقى false حتى لا يطلب المتصفح ملفًا غير موجود فيظهر خطأ 404). */
window.MANEE_LEADER_PHOTO = true;

/* بيانات التواصل (مؤقتة — تُعدَّل هنا فقط وتتحدّث في كل الموقع).
   phone: الهاتف الثابت، ext: التحويلة (يتصل بها تلقائيًا من الجوال)، mobile: الجوال، email: البريد. */
window.MANEE_CONTACT = {
  phone: '012 698 9115',
  ext: '5555',
  mobile: '050 605 0808',
  email: 'maneeaipc@gmail.com',
  whatsapp: '966506050808'   // رقم واتساب دولي بلا + (يفتح wa.me في نافذة جديدة)
};
/* الإعدادات المركزية للانتقال الرسمي لاحقًا: النطاق ووضع البيانات (demo = تجريبي يمكن تصفيره، live = فعلي) */
window.MANEE_SITE = { origin: 'https://maneeaipc.github.io/', env: 'demo' };
/* روابط الاتصال: رقم سعودي دولي، والتحويلة بعد فاصلة (انتظار قصير ثم الطلب تلقائيًا) */
window.MANEE_TEL = function (num, ext) {
  var d = String(num || '').replace(/[^\d+]/g, ''); if (!d) return '';
  if (d.charAt(0) === '0') d = '+966' + d.slice(1);
  return 'tel:' + d + (ext ? ',' + String(ext).replace(/\D/g, '') : '');
};

(function () {
  var C = window.MANEE_CONTACT || {};
  function setup() {
    var lang = (window.MANEE && MANEE.lang) || 'ar';
    [['#ciPhone,[data-ci="phone"]', MANEE_TEL(C.phone, C.ext) || MANEE_TEL(C.mobile)], ['#ciMail,[data-ci="mail"]', C.email ? 'mailto:' + C.email : ''], ['[data-ci="wa"]', C.whatsapp ? 'https://wa.me/' + String(C.whatsapp).replace(/\D/g, '') : '']].forEach(function (p) {
      document.querySelectorAll(p[0]).forEach(function (a) {
      var tip = a.getAttribute('data-tip-' + lang) || a.getAttribute('data-tip-ar');
      if (!tip) { if (p[1]) a.href = p[1]; return; } // بطاقات الصفحة (لها نصها الظاهر) تأخذ الرابط فقط
      if (p[1] && /phone/.test(p[0]) && C.phone) tip += ': ' + C.phone + (C.ext ? (lang === 'en' ? ' ext. ' : ' تحويلة ') + C.ext : '');
      else if (p[1] && /mail/.test(p[0]) && C.email) tip += ': ' + C.email;
      a.setAttribute('aria-label', tip); a.setAttribute('data-tip', tip);
      if (p[1]) { a.href = p[1]; a.removeAttribute('aria-disabled'); }
      else { a.href = '#'; a.setAttribute('aria-disabled', 'true'); }
      });
    });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.ci-btn[aria-disabled="true"]'); if (a) e.preventDefault();
  });
  document.addEventListener('DOMContentLoaded', setup);
  document.addEventListener('manee:lang', setup);
})();

/* إغلاق أي إجابة/تفاصيل مفتوحة بالضغط خارجها أو بزر Esc */
(function () {
  function closeAll(except) { document.querySelectorAll('details[open]').forEach(function (d) { if (d !== except) d.removeAttribute('open'); }); }
  document.addEventListener('click', function (e) { closeAll(e.target.closest && e.target.closest('details')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(null); });
})();
