/* مَنيـع — زر «شاهد» صغير يفتح مقاطع من مصادر رسمية في نافذة (لا يُحمَّل المقطع إلا عند الضغط)
   الاستخدام: <button class="vbtn" data-vids="KEY1,KEY2"></button>  والمفاتيح معرّفة في VIDEOS أدناه.
   كل المقاطع موثّقة من القناة الرسمية لناشرها (تحقق: صفحة WHO للمقاطع + oEmbed يوتيوب، 27 نوفمبر 2026).
   ملاحظة: الأزرار التي تُضاف ديناميكيًا تُفعَّل باستدعاء window.maneeVid() بعد إضافتها. */
(function () {
  // مقاطع قصيرة ومباشرة فقط (تحقق: oEmbed يوتيوب + بحث القناة الرسمية، 27 نوفمبر 2026). sec = المدة بالثواني
  var VIDEOS = {
    rub: { id: 'ZnSjFr6J9HI', src: 'WHO', sec: 79, t: ['كيف تفرك يديك بالمطهر الكحولي؟', 'How to handrub with an alcohol-based formulation'] },
    labppe: { id: 'YFrRe16qgUE', src: 'CDC', sec: 309, t: ['لبس وخلع معدات الحماية في المختبرات السريرية', 'Donning and doffing PPE in clinical laboratories'] },
    bscPrep: { id: '3vF5ZJi462Q', src: 'CDC', sec: 356, t: ['كابينة السلامة الحيوية: التحضير قبل العمل', 'Biological safety cabinet: preparing for work'] },
    bscUse: { id: 'KSH_aaQSNyE', src: 'CDC', sec: 250, t: ['كابينة السلامة الحيوية: الاستخدام الآمن', 'Biological safety cabinet: safe use'] },
    pahoPack: { id: 'GJK9FRT4lXM', src: 'PAHO', sec: 379, t: ['تغليف العينات ونقلها (التغليف الثلاثي)', 'Specimen packaging (triple packaging)'] },
    bscDone: { id: 'ZrD3BPYwwG8', src: 'CDC', sec: 300, t: ['إنهاء العمل في كابينة السلامة والتخلص من النفايات', 'Completing work in a BSC and disposing of waste'] },
    bscSpill: { id: 'xaDny8vGkyg', src: 'CDC', sec: 175, t: ['تنظيف انسكاب داخل كابينة السلامة الحيوية', 'Cleaning up a spill in a biological safety cabinet'] },
    gmpp3: { id: 'yqX8hhzX7xU', src: 'WHO', sec: 358, t: ['الممارسات المخبرية الجيدة: الأدوات الحادة', 'Good Microbiological Practices and Procedures: Sharps'] },
    m5: { id: 'Gh1M-my68lE', src: 'KSA', sec: 145, t: ['اللحظات الخمس لنظافة اليدين', 'The 5 moments of hand hygiene'] }
  };
  var mm = function (s) { return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); };
  var SRC = { WHO: ['منظمة الصحة العالمية — القناة الرسمية', 'World Health Organization — official channel'], CDC: ['مراكز مكافحة الأمراض والوقاية منها (CDC) — القناة الرسمية', 'US Centers for Disease Control and Prevention (CDC) — official channel'], KSA: ['قناة الوقاية ومكافحة العدوى — السعودية', 'Infection Prevention and Control — KSA'], PAHO: ['منظمة الصحة للبلدان الأمريكية (المكتب الإقليمي لمنظمة الصحة العالمية) — القناة الرسمية', 'Pan American Health Organization (WHO regional office) — official channel'] };
  var SN = { WHO: ['منظمة الصحة العالمية', 'WHO'], CDC: ['CDC', 'CDC'], KSA: ['مكافحة العدوى — السعودية', 'IPC — KSA'], PAHO: ['PAHO/WHO', 'PAHO/WHO'] };
  var T = function (p) { return (window.MANEE && MANEE.lang === 'en') ? p[1] : p[0]; };
  var css = document.createElement('style');
  css.textContent =
    '.vbtn{display:inline-flex;align-items:center;gap:5px;margin-inline-start:8px;padding:3px 10px 3px 8px;border-radius:99px;border:1px solid #CDEBE1;background:#EAF7F3;color:#1E7F5C;font:600 .74rem/1.6 inherit;font-family:inherit;cursor:pointer;vertical-align:middle;transition:.2s;white-space:nowrap}' +
    '.vbtn:hover{background:#1E7F5C;color:#fff;border-color:#1E7F5C}.vbtn svg{width:12px;height:12px;flex:none}.vbtn i{font-style:normal;opacity:.75;font-weight:500}' +
    '.vdlg{position:fixed;inset:0;z-index:95;display:grid;place-items:center;padding:16px;background:rgba(6,16,32,.72);backdrop-filter:blur(6px)}.vdlg[hidden]{display:none}' +
    '.vbox{position:relative;width:min(860px,100%);background:#0A1C36;border-radius:20px;overflow:hidden;box-shadow:0 30px 80px -30px rgba(0,0,0,.7);animation:up .35s ease}' +
    '.vbox .vx{position:absolute;top:10px;inset-inline-end:10px;z-index:2;width:38px;height:38px;border-radius:50%;border:1px solid rgba(230,199,122,.5);background:rgba(10,28,54,.8);color:#E6C77A;cursor:pointer;display:grid;place-items:center}' +
    '.vbox .vx:hover{background:#E6C77A;color:#0A1C36}.vbox .vx svg{width:18px;height:18px}' +
    '.vhead{padding:16px 60px 12px 18px;color:#fff}[dir=rtl] .vhead{padding:16px 18px 12px 60px}.vhead b{display:block;font-size:1.02rem;line-height:1.5}.vhead small{color:#9FB1C8}' +
    '.vparts{display:flex;flex-wrap:wrap;gap:6px;padding:0 18px 12px}.vparts button{padding:5px 12px;border-radius:99px;border:1px solid rgba(255,255,255,.18);background:transparent;color:#DCE6F2;font:500 .8rem inherit;font-family:inherit;cursor:pointer}' +
    '.vparts button.on{background:#E6C77A;color:#0A1C36;border-color:#E6C77A}' +
    '.vframe{position:relative;aspect-ratio:16/9;background:#000}.vframe iframe{position:absolute;inset:0;width:100%;height:100%;border:0}' +
    '.vnote{padding:10px 18px 14px;color:#9FB1C8;font-size:.78rem}.vnote a{color:#E6C77A}' +
    /* الصور القابلة للتكبير تستخدم نفس النافذة */
    '.vimg{background:#fff;max-height:74vh;overflow:auto}.vimg img{display:block;width:100%;height:auto}' +
    '[data-zoom]{cursor:zoom-in}' +
    '.vimg.art{display:grid;place-items:center;background:radial-gradient(circle at 50% 40%,#16406E,#0A1C36 75%)}.vimg.art img{width:min(300px,70vw)}' +
    '.vdet{display:grid;gap:8px;margin-bottom:8px;color:#DCE6F2;font-size:.86rem;line-height:1.7}.vdet b{color:#E6C77A;font-weight:600}';
  document.head.appendChild(css);
  var play = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5Z"/></svg>';
  var dlg = document.createElement('div'); dlg.className = 'vdlg'; dlg.hidden = true; dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true');
  dlg.innerHTML = '<div class="vbox"><button class="vx" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button><div class="vhead"><b id="vT"></b><small id="vS"></small></div><div class="vparts" id="vP"></div><div class="vframe" id="vF"></div><p class="vnote" id="vN"></p></div>';
  document.body.appendChild(dlg);
  var list = [], cur = 0, last = null;
  function show(i) {
    cur = i; var v = VIDEOS[list[i]]; dlg.querySelector('#vF').className = 'vframe';
    dlg.querySelector('#vT').textContent = T(v.t) + ' · ' + mm(v.sec);
    dlg.querySelector('#vS').textContent = T(SRC[v.src] || [v.src, v.src]);
    dlg.querySelector('#vF').innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + v.id + '?autoplay=1&rel=0&hl=' + ((window.MANEE && MANEE.lang) || 'ar') + '" title="' + T(v.t).replace(/"/g, '') + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    dlg.querySelector('#vP').innerHTML = list.length > 1 ? list.map(function (k, j) { return '<button type="button" data-p="' + j + '"' + (j === i ? ' class="on"' : '') + '>' + T(['المقطع ', 'Clip ']) + (j + 1) + ' · ' + mm(VIDEOS[k].sec) + '</button>'; }).join('') : '';
    dlg.querySelector('#vN').textContent = T(['المقاطع باللغة الإنجليزية، ويمكن تفعيل الترجمة من إعدادات المشغّل إن توفرت.', 'Videos are in English; enable captions in the player settings where available.']);
  }
  function open(keys, btn) { list = keys.filter(function (k) { return VIDEOS[k]; }); if (!list.length) return; last = btn; dlg.hidden = false; document.documentElement.style.overflow = 'hidden'; show(0); dlg.querySelector('.vx').focus(); }
  // تكبير صورة: <img data-zoom="الصورة الكبيرة" data-zt="عنوان|Title" data-zs="المصدر|Source" data-zl="رابط المصدر">
  function openImg(el) {
    var sp = function (a) { a = (a || '').split('|'); return T([a[0], a[1] || a[0]]); };
    last = el; list = []; dlg.hidden = false; document.documentElement.style.overflow = 'hidden';
    var f = dlg.querySelector('#vF'); f.className = 'vimg' + (el.dataset.zart ? ' art' : '');
    f.innerHTML = '<img src="' + el.dataset.zoom + '" alt="' + sp(el.dataset.zt).replace(/"/g, '') + '">';
    dlg.querySelector('#vT').textContent = sp(el.dataset.zt);
    dlg.querySelector('#vS').textContent = sp(el.dataset.zs);
    dlg.querySelector('#vP').innerHTML = '';
    // تفاصيل اختيارية تحت الصورة (data-zd-ar / data-zd-en) — نص موثوق من الصفحة نفسها
    var det = T([el.dataset.zdAr || '', el.dataset.zdEn || '']);
    dlg.querySelector('#vN').innerHTML = (det ? '<div class="vdet">' + det + '</div>' : '') + (el.dataset.zl ? '<a href="' + el.dataset.zl + '" target="_blank" rel="noopener">' + T(['صفحة المصدر', 'Source page']) + ' ↗</a>' : '');
    dlg.querySelector('.vx').focus();
  }
  function close() { dlg.hidden = true; dlg.querySelector('#vF').innerHTML = ''; dlg.querySelector('#vF').className = 'vframe'; document.documentElement.style.overflow = ''; if (last) last.focus(); }
  function label(b) {
    var keys = b.dataset.vids.split(','), n = keys.length;
    b.type = 'button';
    var tot = keys.reduce(function (s, k) { return s + ((VIDEOS[k] && VIDEOS[k].sec) || 0); }, 0), mins = Math.max(1, Math.round(tot / 60));
    b.innerHTML = play + T(['شاهد', 'Watch']) + ' <i>· ' + (n === 2 ? T(['مقطعان · ', '2 clips · ']) : n > 2 ? n + T([' مقاطع · ', ' clips · ']) : '') + mins + T([' د', ' min']) + '</i>';
    var srcs = keys.map(function (k) { return VIDEOS[k] && VIDEOS[k].src; }).filter(function (s, i, a) { return s && a.indexOf(s) === i; });
    b.setAttribute('aria-label', T(['شاهد: ', 'Watch: ']) + T(VIDEOS[keys[0]].t) + ' — ' + srcs.map(function (s) { return T(SN[s] || [s, s]); }).join(' · '));
    b.title = srcs.join(' · ');
  }
  function init() { document.querySelectorAll('.vbtn[data-vids]').forEach(label); }
  window.maneeVid = init;
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.vbtn[data-vids]');
    if (b) { e.preventDefault(); e.stopPropagation(); open(b.dataset.vids.split(','), b); return; }
    var z = e.target.closest && e.target.closest('[data-zoom]');
    if (z) { e.preventDefault(); e.stopPropagation(); openImg(z); return; }
    if (e.target === dlg || (e.target.closest && e.target.closest('.vx'))) { close(); return; }
    var p = e.target.closest && e.target.closest('#vP [data-p]'); if (p) show(+p.dataset.p);
  }, true);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !dlg.hidden) close();
    var z = (e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-zoom]') && e.target;
    if (z) { e.preventDefault(); openImg(z); }
  });
  document.addEventListener('manee:lang', function () { init(); if (!dlg.hidden && list.length) show(cur); });
  new MutationObserver(function (ms) { ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1) { if (n.matches && n.matches('.vbtn[data-vids]') && !n.innerHTML) label(n); n.querySelectorAll && n.querySelectorAll('.vbtn[data-vids]').forEach(function (b) { if (!b.innerHTML) label(b); }); } }); }); }).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
