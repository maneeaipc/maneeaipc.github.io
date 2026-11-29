/* مَنيـع — الشريط العلوي: البحث الشامل والمستجدات (مكوّن واحد لكل الصفحات).
   المستجدات من assets/js/updates.js · البحث من assets/js/search-index.js (يُولَّد بأداة work/manee-tools/build-search.mjs) ويُحمَّل عند أول فتح. */
(function () {
  var s = document.currentScript && document.currentScript.src || '';
  var B = s.replace(/assets\/js\/topbar\.js.*$/, '');
  var tools = document.getElementById('tbTools'); if (!tools) return;
  var T = function (p) { return (window.MANEE && MANEE.lang === 'en') ? p[1] : p[0]; };
  var store = { get: function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  var load = function (src, cb) { var x = document.createElement('script'); x.src = B + src; x.onload = cb; document.head.appendChild(x); };

  var css = document.createElement('style');
  css.textContent =
    '.strip{border-bottom:1px solid rgba(230,199,122,.35)}' +
    '.tb-tools{display:flex;align-items:center;gap:8px}' +
    '.tb-btn{position:relative;display:grid;place-items:center;width:34px;height:34px;border-radius:50%;border:1px solid rgba(230,199,122,.5);background:transparent;color:#E6C77A;cursor:pointer;transition:.2s}' +
    '.tb-btn:hover,.tb-btn[aria-expanded=true]{background:#E6C77A;color:#0A1C36}.tb-btn svg{width:17px;height:17px}' +
    '.tb-dot{position:absolute;top:3px;inset-inline-end:3px;width:9px;height:9px;border-radius:50%;background:#7FD8C3;box-shadow:0 0 0 2px #0A1C36}' +
    /* لوحة المستجدات */
    '.tb-pop{position:fixed;z-index:85;top:52px;inset-inline-end:max(12px,calc((100vw - 1200px)/2));width:min(380px,calc(100vw - 24px));max-height:min(70vh,520px);overflow:auto;border-radius:18px;background:#fff;border:1px solid rgba(230,199,122,.45);box-shadow:0 24px 60px -24px rgba(10,28,54,.55);animation:up .25s ease}' +
    '.tb-pop[hidden]{display:none}.tb-hd{position:sticky;top:0;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 14px;background:#fff;border-bottom:1px solid #E3EAF1}' +
    '.tb-hd b{color:#0A1C36}.tb-hd button{border:0;background:none;color:#1E8C74;font:600 .78rem inherit;font-family:inherit;cursor:pointer}' +
    '.tb-it{display:flex;gap:10px;padding:11px 14px;text-decoration:none;color:#0A1C36;border-bottom:1px solid #F0F3F6}.tb-it:hover{background:#F4F8FB}' +
    '.tb-it i{flex:none;width:8px;height:8px;margin-top:7px;border-radius:50%;background:#7FD8C3}.tb-it.seen i{background:transparent;box-shadow:inset 0 0 0 1px #C9D5DF}' +
    '.tb-it b{display:block;font-size:.88rem;line-height:1.5;font-weight:600}.tb-it small{display:flex;gap:8px;margin-top:2px;color:#6B7A8C;font-size:.74rem}' +
    '.tb-it small span{padding:0 7px;border-radius:99px;background:#EEF7F4;color:#1E6F5C}' +
    /* البحث */
    '.tb-srch{position:fixed;inset:0;z-index:90;display:grid;align-items:start;justify-items:center;padding:70px 12px 12px;background:rgba(6,16,32,.6);backdrop-filter:blur(4px)}.tb-srch[hidden]{display:none}' +
    '.tb-sbox{width:min(640px,100%);max-height:calc(100vh - 90px);display:flex;flex-direction:column;border-radius:20px;background:#fff;box-shadow:0 30px 80px -30px rgba(0,0,0,.6);overflow:hidden;animation:up .25s ease}' +
    '.tb-sin{display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid #E3EAF1}.tb-sin svg{width:20px;height:20px;color:#C9A14A;flex:none}' +
    '.tb-sin input{flex:1;border:0;outline:0;font:500 1rem inherit;font-family:inherit;color:#0A1C36;background:none}.tb-sin button{border:0;background:#F0F3F6;border-radius:8px;padding:4px 9px;font:600 .74rem inherit;font-family:inherit;color:#6B7A8C;cursor:pointer}' +
    '.tb-res{overflow:auto;padding:6px 0}.tb-r{display:block;padding:10px 16px;text-decoration:none;color:#0A1C36}.tb-r:hover,.tb-r.on{background:#F4F8FB}' +
    '.tb-r b{display:block;font-size:.92rem;line-height:1.5}.tb-r p{margin:2px 0 0;color:#6B7A8C;font-size:.8rem;line-height:1.6}.tb-r mark{background:#FBEFC8;color:inherit;border-radius:3px}' +
    '.tb-r small{display:inline-block;margin-bottom:2px;padding:0 7px;border-radius:99px;background:#EEF7F4;color:#1E6F5C;font-size:.7rem}' +
    '.tb-empty{padding:18px 16px;color:#6B7A8C;font-size:.88rem}';
  document.head.appendChild(css);

  /* ===== المستجدات ===== */
  var newsBtn = document.getElementById('tbNews'), dot = newsBtn.querySelector('.tb-dot');
  var pop = document.createElement('div'); pop.className = 'tb-pop'; pop.hidden = true; pop.setAttribute('role', 'dialog'); document.body.appendChild(pop);
  var seen = store.get('manee-upd-seen') || [];
  function list() { return (window.MANEE_UPDATES || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }); }
  function dmy(d) { var p = d.split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
  function refreshDot() { dot.hidden = !list().some(function (u) { return seen.indexOf(u.id) < 0; }); }
  function drawNews() {
    var C = window.MANEE_UPDATE_CATS || {};
    pop.innerHTML = '<div class="tb-hd"><b>' + T(['المستجدات', 'Updates']) + '</b><button type="button" data-all>' + T(['تحديد الكل كمقروء', 'Mark all as read']) + '</button></div>' +
      list().map(function (u) {
        return '<a class="tb-it' + (seen.indexOf(u.id) >= 0 ? ' seen' : '') + '" href="' + B + u.u + '" data-id="' + u.id + '"><i aria-hidden="true"></i><span><b>' + T(u.t) + '</b><small><span>' + T(C[u.cat] || [u.cat, u.cat]) + '</span>' + dmy(u.date) + '</small></span></a>';
      }).join('');
  }
  function markSeen(id) { if (seen.indexOf(id) < 0) { seen.push(id); store.set('manee-upd-seen', seen); } refreshDot(); }
  function openNews(o) { pop.hidden = !o; newsBtn.setAttribute('aria-expanded', o); if (o) drawNews(); }
  newsBtn.addEventListener('click', function (e) { e.stopPropagation(); if (window.MANEE_UPDATES) openNews(pop.hidden); else load('assets/js/updates.js', function () { openNews(true); refreshDot(); }); });
  pop.addEventListener('click', function (e) {
    if (e.target.closest('[data-all]')) { list().forEach(function (u) { if (seen.indexOf(u.id) < 0) seen.push(u.id); }); store.set('manee-upd-seen', seen); refreshDot(); drawNews(); return; }
    var a = e.target.closest('.tb-it'); if (a) markSeen(a.dataset.id);
  });
  document.addEventListener('click', function (e) { if (!pop.hidden && !pop.contains(e.target) && e.target !== newsBtn) openNews(false); });
  /* المحتوى المعتمد من بوابة السفراء (المنشور فقط) يُضاف للمستجدات تلقائيًا — مخزّن 30 دقيقة في المتصفح */
  window.manee_published = function (cb) {
    var env = (window.MANEE_SITE && MANEE_SITE.env) || 'demo', api = window.MANEE_API, k = 'manee-ct-pub-' + env, c = store.get(k);
    if (c && Date.now() - c.t < 18e5 && c.api === api) return cb(c.d);
    if (!api) return cb([]);
    fetch(api, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn: 'getPublished', args: [env] }) })
      .then(function (r) { return r.json(); }).then(function (j) { var d = j && j.ok && Array.isArray(j.result) ? j.result : []; store.set(k, { t: Date.now(), api: api, d: d }); cb(d); }, function () { cb(c ? c.d : []); });
  };
  load('assets/js/updates.js', function () {
    refreshDot();
    manee_published(function (d) {
      if (!d.length || !window.MANEE_UPDATES) return;
      var have = {}; MANEE_UPDATES.forEach(function (u) { have[u.id] = 1; });
      d.forEach(function (x) { if (!have['ct-' + x.id]) MANEE_UPDATES.push({ id: 'ct-' + x.id, date: x.date, cat: 'amb', t: [x.title, x.titleEn || x.title], u: 'ambassadors/#' + x.id }); });
      if (window.MANEE_UPDATE_CATS && !MANEE_UPDATE_CATS.amb) MANEE_UPDATE_CATS.amb = ['من السفراء', 'From ambassadors'];
      refreshDot(); if (!pop.hidden) drawNews();
    });
  });

  /* ===== البحث الشامل ===== */
  var sBtn = document.getElementById('tbSearch');
  var ov = document.createElement('div'); ov.className = 'tb-srch'; ov.hidden = true; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
  ov.innerHTML = '<div class="tb-sbox"><div class="tb-sin">' + sBtn.innerHTML + '<input type="search" id="tbQ" autocomplete="off"><button type="button" data-x>Esc</button></div><div class="tb-res" id="tbRes" role="listbox"></div></div>';
  document.body.appendChild(ov);
  var q = ov.querySelector('#tbQ'), res = ov.querySelector('#tbRes'), sel = -1;
  // تطبيع عربي: إزالة التشكيل والتطويل وتوحيد الألف والياء والتاء المربوطة
  function norm(x) { return String(x || '').toLowerCase().replace(/[ً-ٰٟـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/\s+/g, ' ').trim(); }
  function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  // تمييز أول تطابق لكل كلمة (يتجاوز التشكيل بمطابقة حرفًا بحرف بعد التطبيع)
  function hl(text, terms) {
    var src = String(text), out = '', i = 0, marks = [];
    var N = [], map = []; for (var k = 0; k < src.length; k++) { var c = norm(src[k]); if (c) { N.push(c); map.push(k); } }
    var ns = N.join('');
    terms.forEach(function (w) { var a = w.replace(/^(وال|بال|فال|ال)/, '').replace(/[هيا]$/, ''); var p = ns.indexOf(w.length > 2 ? w : a); if (p < 0 && a.length >= 2) { p = ns.indexOf(a); w = a; } if (p >= 0) marks.push([map[p], map[Math.min(p + w.length - 1, map.length - 1)] + 1]); });
    marks.sort(function (x, y) { return x[0] - y[0]; }).forEach(function (m) { if (m[0] < i) return; out += esc(src.slice(i, m[0])) + '<mark>' + esc(src.slice(m[0], m[1])) + '</mark>'; i = m[1]; });
    return out + esc(src.slice(i));
  }
  var IDX = null;
  function prep() { IDX = (window.MANEE_SEARCH || []).map(function (e) { return { e: e, n: norm(e.t[0] + ' ' + e.t[1] + ' ' + (e.k || '') + ' ' + (e.x || '')), h: norm(e.t[0] + ' ' + e.t[1]) }; }); }
  function search() {
    var raw = q.value.trim(), terms = norm(raw).split(' ').filter(Boolean); sel = -1;
    if (!terms.length) { res.innerHTML = '<p class="tb-empty">' + T(['اكتب كلمة للبحث في الدروس والسياسات والأسئلة والإرشادات…', 'Type to search lessons, policies, questions and guidance…']) + '</p>'; return; }
    // صيغ الكلمة: بدون «ال» وبدون التاء المربوطة/الهاء الأخيرة، لتطابق «الابرة» مع «إبر» مثلًا
    var vars = terms.map(function (w) {
      var a = w.replace(/^(وال|بال|فال|ال)/, ''), v = [w, a, a.replace(/[هيا]$/, ''), w.replace(/[هيا]$/, '')];
      return v.filter(function (x, i) { return x.length >= 2 && v.indexOf(x) === i; });
    });
    var hits = IDX.map(function (r) {
      var sc = 0, got = 0;
      vars.forEach(function (vs) { for (var j = 0; j < vs.length; j++) { if (r.n.indexOf(vs[j]) >= 0) { got++; sc += (r.h.indexOf(vs[j]) >= 0 ? 3 : 1) * (j ? .8 : 1); return; } } });
      return got ? { r: r, sc: sc, got: got } : null;
    }).filter(Boolean).sort(function (a, b) { return (b.got - a.got) || (b.sc - a.sc); });
    var best = hits.length ? hits[0].got : 0; hits = hits.filter(function (h) { return h.got === best; }).slice(0, 30);
    res.innerHTML = hits.length ? hits.map(function (h, i) {
      var e = h.r.e, snip = T(e.d || ['', '']);
      return '<a class="tb-r" role="option" href="' + B + e.u + '" data-i="' + i + '"><small>' + esc(T(e.s)) + '</small><b>' + hl(T(e.t), terms) + '</b>' + (snip ? '<p>' + hl(snip.slice(0, 150), terms) + '</p>' : '') + '</a>';
    }).join('') : '<p class="tb-empty">' + T(['لا توجد نتائج. جرّب كلمة أخرى.', 'No results. Try another word.']) + '</p>';
    // يُسجَّل البحث بعد توقف الكتابة (لا مع كل حرف)
    clearTimeout(search.t); search.t = setTimeout(function () { if (window.manee_track && raw.length > 1) manee_track('search', { q: raw.slice(0, 60), n: hits.length }); }, 1500);
  }
  function openSearch() {
    ov.hidden = false; document.documentElement.style.overflow = 'hidden'; q.placeholder = T(['ابحث في مَنيـع…', 'Search MANEEA…']);
    var go = function () { if (!IDX) prep(); search(); q.focus(); };
    if (window.MANEE_SEARCH) go(); else { res.innerHTML = '<p class="tb-empty">…</p>'; load('assets/js/search-index.js', go); }
  }
  function closeSearch() { ov.hidden = true; document.documentElement.style.overflow = ''; sBtn.focus(); }
  sBtn.addEventListener('click', openSearch);
  q.addEventListener('input', search);
  ov.addEventListener('click', function (e) { if (e.target === ov || e.target.closest('[data-x]')) closeSearch(); if (e.target.closest('.tb-r')) { ov.hidden = true; document.documentElement.style.overflow = ''; } });
  q.addEventListener('keydown', function (e) {
    var items = res.querySelectorAll('.tb-r'); if (!items.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; items.forEach(function (x, i) { x.classList.toggle('on', i === sel); }); items[sel].scrollIntoView({ block: 'nearest' }); }
    if (e.key === 'Enter') { e.preventDefault(); (items[sel] || items[0]).click(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (!ov.hidden) closeSearch(); if (!pop.hidden) openNews(false); }
    if (e.key === '/' && ov.hidden && !/input|textarea|select/i.test((document.activeElement || {}).tagName || '')) { e.preventDefault(); openSearch(); }
  });
  /* ===== المشاركة: رابط مباشر + رمز QR (مكتبة محلية qrcode-generator تُحمَّل عند الحاجة) =====
     manee_share(رابط اختياري, عنوان اختياري) — بلا رابط تُشارك الصفحة الحالية مع القسم المفتوح (#) */
  var shBtn = document.createElement('button'); shBtn.type = 'button'; shBtn.className = 'tb-btn'; shBtn.id = 'tbShare'; shBtn.dataset.tip = 'مشاركة الصفحة|Share this page';
  shBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>';
  tools.insertBefore(shBtn, tools.firstChild);
  css.textContent += '.tb-sh{position:fixed;inset:0;z-index:91;display:grid;place-items:center;padding:12px;background:rgba(6,16,32,.6);backdrop-filter:blur(4px)}.tb-sh[hidden]{display:none}' +
    '.tb-shb{position:relative;width:min(360px,100%);padding:22px 20px 18px;border-radius:20px;background:#fff;text-align:center;box-shadow:0 30px 80px -30px rgba(0,0,0,.6);animation:up .25s ease}' +
    '.tb-shb h3{margin:0 0 4px;color:#0A1C36;font-size:1.05rem}.tb-shb>p{margin:0 0 12px;color:#6B7A8C;font-size:.82rem;line-height:1.6}' +
    '.tb-qr{display:inline-block;padding:10px;border-radius:14px;border:1px solid rgba(201,161,74,.5);background:#fff}.tb-qr svg,.tb-qr img{display:block;width:180px;height:180px}' +
    '.tb-url{margin:12px 0;padding:8px 10px;border-radius:10px;background:#F4F8FB;color:#0A1C36;font-size:.74rem;direction:ltr;word-break:break-all;text-align:left}' +
    '.tb-sha{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.tb-sha button,.tb-sha a{flex:1 1 30%;padding:8px 10px;border-radius:99px;border:1px solid #DCEAE4;background:#fff;color:#0A1C36;font:600 .8rem inherit;font-family:inherit;cursor:pointer;text-decoration:none}' +
    '.tb-sha button:hover,.tb-sha a:hover{border-color:#C9A14A}.tb-sha .wa{background:#1E9E6A;border-color:#1E9E6A;color:#fff}' +
    '.tb-shx{position:absolute;top:10px;inset-inline-end:10px;width:30px;height:30px;border:0;border-radius:50%;background:#F0F3F6;color:#6B7A8C;font-size:1.1rem;cursor:pointer}';
  var sh = document.createElement('div'); sh.className = 'tb-sh'; sh.hidden = true; sh.setAttribute('role', 'dialog'); sh.setAttribute('aria-modal', 'true'); document.body.appendChild(sh);
  function liveUrl(u) {
    // الرابط العام دائمًا (حتى من المعاينة المحلية)، وبلا معاملات الفريق مثل ?preview
    var origin = (window.MANEE_SITE && MANEE_SITE.origin) || B, a = document.createElement('a'); a.href = u || location.href;
    var rel = a.href.indexOf(B) === 0 ? a.href.slice(B.length) : a.pathname.replace(/^\//, '') + a.hash;
    return origin + rel.replace(/index\.html/, '').replace(/\?[^#]*/, '');
  }
  function drawQr(box, url) {
    var q = qrcode(0, 'M'); q.addData(unescape(encodeURIComponent(url))); q.make();
    box.innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
    var svg = box.querySelector('svg'); if (svg) { svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'QR'); [].forEach.call(svg.querySelectorAll('path'), function (p) { p.setAttribute('fill', '#0A1C36'); }); }
  }
  window.manee_share = function (u, title) {
    var url = liveUrl(u), ttl = title || document.title;
    sh.innerHTML = '<div class="tb-shb"><button class="tb-shx" data-x aria-label="' + T(['إغلاق', 'Close']) + '">×</button><h3>' + T(['مشاركة', 'Share']) + '</h3><p>' + esc(ttl) + '</p><div class="tb-qr" id="tbQr"></div><div class="tb-url">' + esc(url) + '</div><div class="tb-sha">' +
      '<button type="button" data-c>' + T(['نسخ الرابط', 'Copy link']) + '</button><a class="wa" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(ttl + '\n' + url) + '">' + T(['واتساب', 'WhatsApp']) + '</a>' +
      (navigator.share ? '<button type="button" data-n>' + T(['مشاركة…', 'More…']) + '</button>' : '') + '</div></div>';
    sh.hidden = false; document.documentElement.style.overflow = 'hidden'; sh.querySelector('[data-x]').focus();
    var box = document.getElementById('tbQr');
    if (window.qrcode) drawQr(box, url); else load('assets/js/vendor/qrcode.min.js', function () { drawQr(box, url); });
    sh.onclick = function (e) {
      if (e.target === sh || e.target.closest('[data-x]')) { sh.hidden = true; document.documentElement.style.overflow = ''; return; }
      var c = e.target.closest('[data-c]');
      if (c) { (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { c.textContent = T(['تم النسخ ✓', 'Copied ✓']); }, function () { prompt(T(['انسخ الرابط:', 'Copy the link:']), url); }); }
      if (e.target.closest('[data-n]')) navigator.share({ title: ttl, url: url }).catch(function () {});
      if (c || e.target.closest('.wa,[data-n]')) { if (window.manee_track) manee_track('share', { u: url.slice(-80) }); }
    };
  };
  shBtn.addEventListener('click', function () { manee_share(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sh.hidden) { sh.hidden = true; document.documentElement.style.overflow = ''; shBtn.focus(); } });

  // تسميات الأزرار حسب اللغة
  function labels() { [sBtn, newsBtn, shBtn].forEach(function (b) { var p = (b.dataset.tip || '').split('|'); b.setAttribute('aria-label', T(p)); b.title = T(p); }); if (!pop.hidden) drawNews(); }
  document.addEventListener('manee:lang', labels); labels();
})();
