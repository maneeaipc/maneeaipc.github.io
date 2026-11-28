/* الرئيسية — بطاقة تقويم مربعة لمناسبات الوقاية من العدوى
   ورقة تقويم: الشهر في الأعلى، رقم اليوم كبير، الاسم والحملة، «بعد N يومًا»،
   أسهم للتنقل بين مناسبات السنة، وزر «أضف لتقويمي» (ملف .ics يعمل مع الجوال وOutlook وGoogle). */
(function () {
  var box = document.getElementById('hdFeat'); if (!box || !window.healthDays) return;
  var T = function (p) { return MANEE.t(p); };
  var en = function () { return MANEE.lang === 'en'; };
  var list = healthDays(), i = 0;
  // عبارة «بعد كم يوم» بقواعد العدد العربية
  function when(x) {
    if (x.now) return T(['جارية الآن', 'Happening now']);
    var n = x.days;
    if (n === 0) return T(['اليوم', 'Today']);
    if (n === 1) return T(['غدًا', 'Tomorrow']);
    if (en()) return 'In ' + n + ' days';
    var m = n % 100;
    return 'بعد ' + (n === 2 ? 'يومين' : (m >= 3 && m <= 10) ? n + ' أيام' : n + ' يومًا');
  }
  function day(x) { return x.end > x.s ? (x.s.getMonth() === x.end.getMonth() ? x.s.getDate() + '–' + x.end.getDate() : x.s.getDate() + '+') : String(x.s.getDate()); }
  function month(x) { return T(HD_MONTHS[x.s.getMonth()]) + ' ' + x.s.getFullYear(); }
  var arrow = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>'; };
  function render() {
    var x = list[i], hot = x.now || x.days <= 0, prevD = en() ? 'm15 6-6 6 6 6' : 'm9 6 6 6-6 6', nextD = en() ? 'm9 6 6 6-6 6' : 'm15 6-6 6 6 6';
    box.className = 'hd-card rv in' + (hot ? ' hot' : '');
    box.innerHTML =
      '<div class="hc-top"><button type="button" class="hc-nav" data-d="-1" aria-label="' + T(['المناسبة السابقة', 'Previous']) + '"' + (i === 0 ? ' disabled' : '') + '>' + arrow(prevD) + '</button>' +
        '<span>' + month(x) + '</span>' +
        '<button type="button" class="hc-nav" data-d="1" aria-label="' + T(['المناسبة التالية', 'Next']) + '"' + (i === list.length - 1 ? ' disabled' : '') + '>' + arrow(nextD) + '</button></div>' +
      '<div class="hc-body" aria-live="polite">' +
        '<span class="hc-ic">' + maneeIcon(x.e.ic) + '</span>' +
        '<b class="hc-day">' + day(x) + '</b>' +
        '<strong class="hc-name">' + T(x.e.t) + '</strong>' +
        '<small class="hc-camp">' + T(x.e.c) + '</small>' +
        '<span class="hc-when">' + when(x) + '</span>' +
        '<span class="hc-dots" aria-hidden="true">' + list.map(function (_, k) { return '<i' + (k === i ? ' class="on"' : '') + '></i>'; }).join('') + '</span>' +
      '</div>' +
      '<button type="button" class="hc-add" data-ics>' + maneeIcon('calendar') + '<span>' + T(['أضف لتقويمي', 'Add to my calendar']) + '</span></button>';
  }
  // ملف تقويم .ics للمناسبة المعروضة
  function ics(x) {
    var f = function (d) { return d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2); };
    var end = new Date(x.end); end.setDate(end.getDate() + 1);
    var esc = function (s) { return String(s).replace(/[\\,;]/g, '\\$&'); };
    var site = location.origin + location.pathname.replace(/[^/]*$/, '');
    var body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//MANEEA//Health days//AR', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
      'UID:maneea-' + x.i + '-' + f(x.s) + '@maneea', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z',
      'DTSTART;VALUE=DATE:' + f(x.s), 'DTEND;VALUE=DATE:' + f(end),
      'SUMMARY:' + esc(T(x.e.t)), 'DESCRIPTION:' + esc(T(x.e.c) + ' — ' + T(['مَنيـع · المنصة الرقمية للوقاية ومكافحة العدوى', 'MANEEA · Digital Platform for Infection Prevention & Control']) + ' ' + site),
      'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc(T(x.e.t)), 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar;charset=utf-8' }));
    a.download = 'maneea-' + f(x.s) + '.ics';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  box.addEventListener('click', function (e) {
    var n = e.target.closest('.hc-nav'); if (n && !n.disabled) { i = Math.max(0, Math.min(list.length - 1, i + +n.dataset.d)); render(); return; }
    if (e.target.closest('[data-ics]')) ics(list[i]);
  });
  // سحب باللمس على الجوال للتنقل
  var sx = null;
  box.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (e) {
    if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) < 40) return; var step = (dx < 0) === en() ? 1 : -1;
    i = Math.max(0, Math.min(list.length - 1, i + step)); render();
  });
  document.addEventListener('manee:lang', render);
  render();
})();
