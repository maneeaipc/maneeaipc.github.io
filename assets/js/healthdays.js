/* مَنيـع — الأيام الصحية العالمية (مصدر واحد للرئيسية وصفحة التوعية) */
(function () {
  function iipw(y) { var d = new Date(y, 9, 1); while (d.getDay() !== 0) d.setDate(d.getDate() + 1); d.setDate(d.getDate() + 14); return [d, new Date(y, 9, d.getDate() + 6)]; }
  window.HEALTH_DAYS = [
    { ic: 'radar', f: function (y) { return [new Date(y, 2, 24)]; }, t: ['اليوم العالمي للسل', 'World TB Day'], c: ['حملة: الاحتياطات الهوائية والكشف المبكر', 'Campaign: airborne precautions & early detection'] },
    { ic: 'shield', f: function (y) { return [new Date(y, 3, 24), new Date(y, 3, 30)]; }, t: ['الأسبوع العالمي للتحصين', 'World Immunization Week'], c: ['حملة: تطعيم العاملين الصحيين', 'Campaign: health-worker vaccination'] },
    { ic: 'lab', f: function (y) { var d = new Date(y, 3, 30); while (d.getDay() !== 6) d.setDate(d.getDate() - 1); return [new Date(y, 3, d.getDate() - 6), d]; }, t: ['أسبوع مهنيي المختبرات الطبية', 'Medical Laboratory Professionals Week'], c: ['حملة: سلامة المختبر وتقدير فرق المختبرات', 'Campaign: lab safety & celebrating lab teams'] },
    { ic: 'hand', f: function (y) { return [new Date(y, 4, 5)]; }, t: ['اليوم العالمي لنظافة الأيدي', 'World Hand Hygiene Day'], c: ['حملة: اللحظات الخمس وتدقيق الالتزام', 'Campaign: 5 Moments & compliance audit'] },
    { ic: 'biohazard', f: function (y) { return [new Date(y, 8, 13)]; }, t: ['اليوم العالمي للإنتان', 'World Sepsis Day'], c: ['حملة: الوقاية من العدوى تقي من الإنتان', 'Campaign: preventing infection prevents sepsis'] },
    { ic: 'rounds', f: function (y) { return [new Date(y, 8, 17)]; }, t: ['اليوم العالمي لسلامة المرضى', 'World Patient Safety Day'], c: ['حملة: ثقافة الإبلاغ والتعلم', 'Campaign: reporting & learning culture'] },
    { ic: 'hand', f: function (y) { return [new Date(y, 9, 15)]; }, t: ['اليوم العالمي لغسل اليدين', 'Global Handwashing Day'], c: ['حملة: توعية الزوار والمراجعين', 'Campaign: visitor & public awareness'] },
    { ic: 'spark', f: iipw, t: ['الأسبوع الدولي للوقاية من العدوى', 'International Infection Prevention Week'], c: ['حملة: أسبوع مَنيـع للتوعية والمسابقات', 'Campaign: MANEEA week of awareness & challenges'] },
    { ic: 'lab', f: function (y) { return [new Date(y, 10, 18), new Date(y, 10, 24)]; }, t: ['الأسبوع العالمي للتوعية بمقاومة مضادات الميكروبات', 'World AMR Awareness Week'], c: ['حملة: الاستخدام الرشيد للمضادات', 'Campaign: prudent antimicrobial use'] }
  ];
  window.HD_MONTHS = [['يناير', 'Jan'], ['فبراير', 'Feb'], ['مارس', 'Mar'], ['أبريل', 'Apr'], ['مايو', 'May'], ['يونيو', 'Jun'], ['يوليو', 'Jul'], ['أغسطس', 'Aug'], ['سبتمبر', 'Sep'], ['أكتوبر', 'Oct'], ['نوفمبر', 'Nov'], ['ديسمبر', 'Dec']];
  /* يعيد المناسبات القادمة مرتبة: الجارية أولًا ثم الأقرب */
  window.healthDays = function (today) {
    today = new Date(today || Date.now()); today.setHours(0, 0, 0, 0);
    return HEALTH_DAYS.map(function (e, i) {
      var y = today.getFullYear(), r = e.f(y), end = r[1] || r[0];
      if (end < today) { r = e.f(y + 1); end = r[1] || r[0]; }
      return { i: i, e: e, s: r[0], end: end, now: r[0] <= today && today <= end, days: Math.round((r[0] - today) / 864e5) };
    }).sort(function (a, b) { return a.s - b.s; });
  };
})();
