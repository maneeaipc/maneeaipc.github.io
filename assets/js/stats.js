/* مَنيـع — جمع الإحصاءات (أساس لوحة قياس الأثر في المرحلة الرابعة).
   بلا بيانات شخصية ولا ملفات تعريف ارتباط: الصفحة، ونطاق المصدر فقط، واللغة، ونوع الجهاز، والحدث.
   يرسل إلى خادم مَنيـع (MANEE_API → track) بطريقة لا تؤخر الصفحة (sendBeacon)، ويُفصل التجريبي عن الفعلي عبر MANEE_SITE.env.
   الاستخدام من أي صفحة: manee_track('lesson', { id: 'hh', step: 3 }) — الأحداث المسموحة: view, search, lesson, quiz, cert, video, share, qod, review. */
(function () {
  try { if (window.self !== window.top) return; } catch (e) { return; }
  var api = window.MANEE_API;
  // المعاينة المحلية لا ترسل شيئًا (إلا مع ?track=1 للاختبار)
  if (!api || (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && !/[?&]track=1/.test(location.search))) { window.manee_track = function () {}; return; }
  var env = (window.MANEE_SITE && MANEE_SITE.env) || 'demo';
  var ref = ''; try { var r = document.referrer && new URL(document.referrer); ref = r && r.host !== location.host ? r.host : ''; } catch (e) {}
  var base = { env: env, p: location.pathname.replace(/index\.html$/, '') + location.hash, r: ref, l: (window.MANEE && MANEE.lang) || 'ar', m: matchMedia('(max-width:700px)').matches ? 1 : 0 };
  window.manee_track = function (e, d) {
    try {
      var o = {}; for (var k in base) o[k] = base[k]; o.e = e; if (d) o.d = d; o.l = (window.MANEE && MANEE.lang) || o.l;
      var body = JSON.stringify({ fn: 'track', args: [o] });
      if (navigator.sendBeacon) navigator.sendBeacon(api, new Blob([body], { type: 'text/plain;charset=utf-8' }));
      else fetch(api, { method: 'POST', body: body, keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' } });
    } catch (e) {}
  };
  // زيارة الصفحة (مرة لكل تحميل)
  if (document.readyState === 'complete') manee_track('view'); else addEventListener('load', function () { manee_track('view'); });
})();
