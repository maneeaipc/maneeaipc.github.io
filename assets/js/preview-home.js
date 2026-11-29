/* معاينة الرئيسية — كاتالوج هادئ («أقسام المنصة» حُذفت وحلّت محلها «ماذا تحتاج الآن؟») */
(function () {
  var T = function (p) { return MANEE.t(p); };
  var $ = function (id) { return document.getElementById(id); };
  var byId = {}; (window.MANEE_DATA ? MANEE_DATA.sections : []).forEach(function (s) { byId[s.id] = s; });
  /* ===== الكاتالوج ===== */
  var ITEMS = [
    { k: 'camp', ic: 'radar', href: 'awareness/', t: ['اليوم العالمي للسل', 'World TB Day'], d: ['حملة الاحتياطات الهوائية والكشف المبكر', 'Airborne precautions & early detection campaign'] },
    { k: 'course', ic: 'hand', href: 'academy/#hh', t: ['مسار نظافة الأيدي', 'Hand Hygiene track'], d: ['10 دقائق · اختبار وشهادة', '10 min · quiz & certificate'] },
    { k: 'res', ic: 'book', href: 'knowledge/', t: ['دليل السلامة الحيوية — WHO', 'WHO Laboratory Biosafety Manual'], d: ['الإصدار الرابع · مرجع خارجي', '4th edition · external reference'] },
    { k: 'course', ic: 'shield', href: 'academy/#ppe', t: ['مسار معدات الحماية الشخصية', 'PPE track'], d: ['12 دقيقة · اللبس والخلع الآمن', '12 min · safe donning & doffing'] },
    { k: 'res', ic: 'lab', href: 'lab/spot-the-risk/', t: ['تحدي «اكتشف الخطر»', 'Spot the Risk challenge'], d: ['مختبر تفاعلي · 90 ثانية', 'Interactive lab · 90 seconds'] },
    { k: 'camp', ic: 'spark', href: 'awareness/', t: ['أسبوع التوعية بمقاومة المضادات', 'World AMR Awareness Week'], d: ['حملة الاستخدام الرشيد للمضادات', 'Prudent antimicrobial use campaign'] },
    { k: 'course', ic: 'rounds', href: 'academy/#sharps', t: ['مسار سلامة الأدوات الحادة', 'Sharps Safety track'], d: ['8 دقائق · الوقاية من الوخز', '8 min · needlestick prevention'] },
    { k: 'res', ic: 'megaphone', href: 'awareness/', t: ['بطاقات توعوية جاهزة', 'Ready awareness cards'], d: ['تحميل PNG بهوية مَنيـع', 'Download PNG with MANEEA identity'] }
  ];
  var KIND = { camp: ['حملة', 'Campaign'], course: ['دورة', 'Course'], res: ['مورد', 'Resource'] };
  var idx = 0, playing = true, hold = false, timer;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function perView() { return innerWidth < 640 ? 1 : innerWidth < 980 ? 2 : 3; }
  function maxIdx() { return Math.max(0, ITEMS.length - perView()); }
  function renderCat() {
    if (!$('catTrack')) return;
    $('catTrack').innerHTML = ITEMS.map(function (it) {
      return '<a class="cslide k-' + it.k + '" href="' + it.href + '"><span class="ck">' + T(KIND[it.k]) + '</span><span class="ci">' + maneeIcon(it.ic) + '</span><b>' + T(it.t) + '</b><small>' + T(it.d) + '</small></a>';
    }).join('');
    move();
  }
  function move() {
    var track = $('catTrack'), first = track.children[0]; if (!first) return;
    if (idx > maxIdx()) idx = 0;
    var target = track.children[idx], shift = Math.abs(target.offsetLeft - first.offsetLeft), rtl = document.documentElement.dir === 'rtl';
    track.style.transform = 'translateX(' + (rtl ? shift : -shift) + 'px)';
    $('catDots').innerHTML = Array.from({ length: maxIdx() + 1 }, function (_, i) { return '<button aria-label="' + (i + 1) + '" class="' + (i === idx ? 'on' : '') + '" data-i="' + i + '"></button>'; }).join('');
  }
  function go(d) { idx = (idx + d + maxIdx() + 1) % (maxIdx() + 1); move(); }
  function setPlay(v) {
    playing = v; var b = $('catPlay'); b.setAttribute('aria-pressed', !v);
    b.setAttribute('aria-label', v ? T(['إيقاف الحركة', 'Pause']) : T(['تشغيل الحركة', 'Play']));
    b.innerHTML = v ? '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="7" y="6" width="3.5" height="12" rx="1"/><rect x="13.5" y="6" width="3.5" height="12" rx="1"/></svg>' : '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l10.5-6.5Z"/></svg>';
  }
  if ($('catTrack')) {
    $('catPrev').addEventListener('click', function () { go(-1); });
    $('catNext').addEventListener('click', function () { go(1); });
    $('catPlay').addEventListener('click', function () { setPlay(!playing); });
    $('catDots').addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (b) { idx = +b.dataset.i; move(); } });
    var cs = $('catalog');
    cs.addEventListener('mouseenter', function () { hold = true; }); cs.addEventListener('mouseleave', function () { hold = false; });
    cs.addEventListener('focusin', function () { hold = true; }); cs.addEventListener('focusout', function () { hold = false; });
    setPlay(!reduce);
    timer = setInterval(function () { if (playing && !hold && !document.hidden) go(1); }, 7000);
    addEventListener('resize', move);
  }
  function all() { renderCat(); }
  document.addEventListener('manee:lang', all);
  document.addEventListener('DOMContentLoaded', all);
})();

/* القوائم المنسدلة في الهيدر: نقر للمس + إغلاق بالضغط خارجها أو Esc */
(function () {
  var dds = document.querySelectorAll('.nv-dd'); if (!dds.length) return;
  function closeAll(except) { dds.forEach(function (d) { if (d !== except) { d.classList.remove('open'); d.querySelector('button').setAttribute('aria-expanded', 'false'); } }); }
  dds.forEach(function (d) {
    d.querySelector('button').addEventListener('click', function (e) { e.stopPropagation(); var o = !d.classList.contains('open'); closeAll(d); d.classList.toggle('open', o); this.setAttribute('aria-expanded', o); });
  });
  document.addEventListener('click', function () { closeAll(null); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(null); });
})();

/* معلومة وسؤال اليوم: تبويبان على الجوال بدل بطاقتين تحت بعض */
(function () {
  var d = document.querySelector('#daily .daily'); if (!d || d.children.length < 2) return;
  var cards = [].slice.call(d.children), T = function (p) { return MANEE.t(p); };
  var bar = document.createElement('div'); bar.className = 'dtabs'; bar.setAttribute('role', 'tablist');
  var L = [['معلومة اليوم', 'Fact of the day'], ['سؤال اليوم', 'Question of the day']];
  function draw() { bar.innerHTML = L.map(function (l, i) { return '<button type="button" role="tab" data-t="' + i + '" aria-selected="' + cards[i].classList.contains('on') + '"' + (cards[i].classList.contains('on') ? ' class="on"' : '') + '>' + T(l) + '</button>'; }).join(''); }
  cards[0].classList.add('on'); d.classList.add('tabbed'); d.parentNode.insertBefore(bar, d); draw();
  bar.addEventListener('click', function (e) { var b = e.target.closest('[data-t]'); if (!b) return; cards.forEach(function (c, i) { c.classList.toggle('on', i === +b.dataset.t); c.classList.add('in'); }); draw(); });
  document.addEventListener('manee:lang', draw);
})();
/* تقدّمي (من هذا المتصفح فقط): مسارات الأكاديمية، والشهادات، وسلسلة سؤال اليوم، والمقاطع المشاهدة */
(function () {
  var el = document.getElementById('myProg'); if (!el) return;
  var T = function (p) { return MANEE.t(p); };
  function get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function draw() {
    var L = get('manee-learn') || {}, q = get('manee-qod') || {}, w = get('manee-watched') || [], ids = Object.keys(L);
    var pass = ids.filter(function (k) { return L[k].pass; }).length, cert = ids.filter(function (k) { return L[k].cert; }).length;
    if (!ids.length && !q.streak && !w.length) { el.hidden = true; return; }
    el.hidden = false;
    el.innerHTML = '<b>' + T(['تقدّمك:', 'Your progress:']) + '</b>' +
      '<a href="academy/"><i>' + pass + '</i>' + T(['مسارات مكتملة', 'tracks completed']) + '</a>' +
      (cert ? '<a href="academy/"><i>' + cert + '</i>' + T(['شهادات', 'certificates']) + '</a>' : '') +
      '<a href="awareness/"><i>' + (q.streak || 0) + '</i>' + T(['أيام متتالية', 'day streak']) + '</a>' +
      (w.length ? '<a href="awareness/#vids"><i>' + w.length + '</i>' + T(['مقاطع شاهدتها', 'videos watched']) + '</a>' : '') +
      '<small>' + T(['محفوظ في هذا المتصفح فقط', 'Saved in this browser only']) + '</small>';
  }
  draw(); document.addEventListener('manee:lang', draw);
})();
