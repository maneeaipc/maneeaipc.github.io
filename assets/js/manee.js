/* مَنيـع — السلوك العام: اللغة، الافتتاحية، القوائم، الأقسام، الحركات */
(function () {
  var M = window.MANEE = window.MANEE || {};
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  M.lang = store.get('manee-lang') === 'en' ? 'en' : 'ar';
  M.t = function (pair) { return M.lang === 'en' ? pair[1] : pair[0]; };

  M.applyLang = function () {
    var en = M.lang === 'en', html = document.documentElement;
    html.lang = M.lang; html.dir = en ? 'ltr' : 'rtl';
    document.querySelectorAll('[data-en]').forEach(function (el) {
      if (el.dataset.ar === undefined) el.dataset.ar = el.innerHTML;
      el.innerHTML = en ? el.dataset.en : el.dataset.ar;
    });
    var lb = document.querySelector('#langBtn span'); if (lb) lb.textContent = en ? 'العربية' : 'English';
    document.dispatchEvent(new Event('manee:lang'));
  };

  function renderTicker() {
    var el = document.getElementById('ticker'); if (!el || !window.MANEE_DATA || !MANEE_DATA.ticker) return;
    var items = MANEE_DATA.ticker.map(function (p) { return '<span>' + M.t(p) + '</span>'; }).join('');
    el.innerHTML = items + items; // نسختان لحركة لا نهائية
  }
  function renderMods() {
    var pub = document.getElementById('modsPublic'), sec = document.getElementById('modsSecured');
    if (!pub || !window.MANEE_DATA) return;
    var st = { live: ['متاح', 'Live'], soon: ['قريبًا', 'Soon'], future: ['مستقبلًا', 'Future'] };
    pub.innerHTML = ''; sec.innerHTML = '';
    MANEE_DATA.sections.forEach(function (s) {
      var L = s[M.lang], b = document.createElement(s.href ? 'a' : 'button');
      b.className = 'mod rv in' + (s.access === 'secured' ? ' sec' : '');
      if (s.href) b.href = s.href; else b.type = 'button';
      b.innerHTML = '<span class="st ' + s.status + '">' + M.t(st[s.status]) + '</span><span class="mi">' + maneeIcon(s.icon) + '</span><span class="txt"><b>' + L[0] + '</b><p>' + L[1] + '</p></span>';
      if (!s.href) b.addEventListener('click', function () { openModal(s); });
      b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); b.style.setProperty('--mx', (e.clientX - r.left) + 'px'); b.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
      (s.access === 'secured' ? sec : pub).appendChild(b);
    });
  }
  function openModal(s) {
    var m = document.getElementById('modal'), L = s[M.lang];
    document.getElementById('mIc').innerHTML = maneeIcon(s.icon);
    document.getElementById('mT').textContent = L[0];
    document.getElementById('mD').textContent = L[1] + ' ' + M.t(['هذا القسم ضمن المراحل القادمة وسيُطوَّر بعد اعتماد المرحلة الأولى.', 'This section is planned for upcoming phases after Phase 1 approval.']);
    var lock = document.getElementById('mLock');
    lock.hidden = s.access !== 'secured';
    lock.innerHTML = maneeIcon('lock') + M.t(['نظام إداري — يتطلب تسجيل دخول وصلاحيات وحماية للبيانات', 'Administrative system — requires sign-in, permissions and data protection']);
    m.classList.add('open'); document.getElementById('mClose').focus();
  }
  function renderFact() {
    var f = document.getElementById('fact'); if (!f || !window.MANEE_DATA) return;
    var list = MANEE_DATA.facts, i = new Date().getDate() % list.length; f.textContent = M.t(list[i]);
  }
  function renderAll() { renderTicker(); renderMods(); renderFact(); }

  document.addEventListener('DOMContentLoaded', function () {
    // الشعارات الرسمية: تظهر تلقائيًا عند إضافة ملفاتها إلى assets/img/official/ دون أي تعديل عليها
    document.querySelectorAll('[data-logo]').forEach(function (slot) {
      if (/leader\.jpg$/.test(slot.dataset.logo) && !window.MANEE_LEADER_PHOTO) return;
      var img = new Image();
      img.onload = function () { img.alt = slot.title || ''; slot.innerHTML = ''; slot.appendChild(img); slot.classList.add('has-img'); };
      img.onerror = function () { var fb = slot.dataset.fallback; if (fb && img.src.indexOf(fb) < 0) { slot.dataset.fallback = ''; img.src = fb; } };
      img.src = slot.dataset.logo;
    });
    // الافتتاحية
    var sp = document.getElementById('splash');
    if (sp) { var hide = function () { sp.classList.add('out'); }; setTimeout(hide, 3300); sp.addEventListener('click', hide); }
    // اللغة
    document.addEventListener('manee:lang', renderAll);
    M.applyLang();
    var lb = document.getElementById('langBtn');
    if (lb) lb.addEventListener('click', function () { M.lang = M.lang === 'en' ? 'ar' : 'en'; store.set('manee-lang', M.lang); M.applyLang(); });
    // الهيدر
    var hdr = document.getElementById('hdr');
    if (hdr) addEventListener('scroll', function () { hdr.classList.toggle('scrolled', scrollY > 10); }, { passive: true });
    // القائمة الجانبية
    var dr = document.getElementById('drawer');
    if (dr) {
      var tog = function (o) { dr.classList.toggle('open', o); };
      document.getElementById('burger').addEventListener('click', function () { tog(true); });
      dr.addEventListener('click', function (e) { if (e.target === dr || e.target.closest('a,.x')) tog(false); });
      addEventListener('keydown', function (e) { if (e.key === 'Escape') tog(false); });
    }
    // النافذة
    var m = document.getElementById('modal');
    if (m) {
      var close = function () { m.classList.remove('open'); };
      document.getElementById('mClose').addEventListener('click', close);
      var mx = document.getElementById('mX'); if (mx) mx.addEventListener('click', close);
      m.addEventListener('click', function (e) { if (e.target === m) close(); });
      addEventListener('keydown', function (e) { if (e.key === 'Escape') { close(); if (dr) dr.classList.remove('open'); } });
    }
    // بطاقات أهداف المبادرة: على الجوال سحب أفقي مع تقدّم تلقائي ونقاط
    var gc = document.getElementById('gcards'), gd = document.getElementById('gdots');
    if (gc && gd) {
      var cards = [].slice.call(gc.children), gi = 0, gHold = false, gSeen = false;
      gd.innerHTML = cards.map(function () { return '<i></i>'; }).join('');
      var dots = [].slice.call(gd.children);
      var mobile = function () { return getComputedStyle(gc).display === 'flex'; };
      var sync = function () {
        var r = gc.getBoundingClientRect(), mid = r.left + r.width / 2, best = 0, bd = 1e9;
        cards.forEach(function (c, k) { var b = c.getBoundingClientRect(), d = Math.abs(b.left + b.width / 2 - mid); if (d < bd) { bd = d; best = k; } });
        gi = best; dots.forEach(function (d, k) { d.classList.toggle('on', k === gi); });
      };
      gc.addEventListener('scroll', function () { clearTimeout(gc._t); gc._t = setTimeout(sync, 80); }, { passive: true });
      ['touchstart', 'mouseenter'].forEach(function (ev) { gc.addEventListener(ev, function () { gHold = true; }, { passive: true }); });
      ['touchend', 'mouseleave'].forEach(function (ev) { gc.addEventListener(ev, function () { setTimeout(function () { gHold = false; }, 3000); }, { passive: true }); });
      if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { gSeen = en[0].isIntersecting; }, { threshold: .6 }).observe(gc);
      var reduceG = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduceG) setInterval(function () {
        if (!mobile() || gHold || !gSeen || document.hidden) return;
        var next = cards[(gi + 1) % cards.length], r = gc.getBoundingClientRect(), b = next.getBoundingClientRect();
        gc.scrollBy({ left: (b.left + b.width / 2) - (r.left + r.width / 2), behavior: 'smooth' });
      }, 4000);
      sync();
    }    // ظهور تدريجي
    var els = document.querySelectorAll('.rv:not(.in)');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { threshold: .12 });
      els.forEach(function (el) { io.observe(el); });
    } else els.forEach(function (el) { el.classList.add('in'); });
  });
})();
