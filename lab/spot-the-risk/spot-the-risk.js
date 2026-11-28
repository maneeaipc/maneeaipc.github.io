/* مختبر مَنيـع — تحدي «اكتشف الخطر» (محتوى تعليمي قابل للمراجعة) */
(function () {
  var T = function (p) { return MANEE.t(p); };
  var RISKS = {
    spill: [['انسكاب دم على سطح العمل', 'Blood spill left on the bench'], ['يُحتوى الانسكاب فورًا بحقيبة الانسكاب: مادة ماصة، ثم مطهر مع الالتزام بوقت التلامس، ثم الإبلاغ.', 'Contain the spill at once with the spill kit: absorbent, then disinfectant for the required contact time, then report.']],
    petri: [['طبق مزرعة مكشوف على الطاولة', 'Uncovered culture plate on the bench'], ['تُغطّى أطباق المزارع دائمًا، ويُفتح الطبق داخل كابينة السلامة الحيوية فقط.', 'Keep culture plates covered and open them only inside the biosafety cabinet.']],
    tissue: [['مناديل ملوثة بالدم على الطاولة', 'Blood-stained tissues left on the bench'], ['تُرمى المواد الملوثة فورًا في حاوية النفايات الحيوية، ولا تُترك على سطح العمل.', 'Discard contaminated materials straight into the biohazard bin — never leave them on the bench.']],
    phone: [['جوال على سطح العمل', 'Mobile phone on the work bench'], ['الجوال ينقل الملوثات خارج المختبر. يُحفظ خارج منطقة العمل، ولا يُلمس بالقفازات.', 'Phones carry contamination out of the lab. Keep them outside the work area and never touch them with gloves.']],
    cup: [['مشروب في منطقة العمل', 'Drink in the work area'], ['يُمنع الأكل والشرب وتخزين الطعام في مناطق العمل المخبري.', 'Eating, drinking and storing food are prohibited in laboratory work areas.']],
    coat: [['معطف ملوث بالدم ما زال مرتديًا', 'Blood-contaminated lab coat still worn'], ['يُخلع المعطف الملوث فورًا ويُعالج كمادة ملوثة، ويُلبس معطف نظيف قبل متابعة العمل.', 'Remove a contaminated coat at once, handle it as contaminated, and put on a clean one before continuing.']],
    sharps: [['حاوية الأدوات الحادة ممتلئة ومفتوحة', 'Overfilled, open sharps container'], ['تُغلق الحاوية وتُستبدل عند بلوغ ¾ سعتها، ولا تُترك الأدوات بارزة منها.', 'Close and replace at ¾ capacity; sharps must never stick out.']],
    bin: [['حاوية نفايات حيوية فائضة وقفاز متدلٍ', 'Overflowing biohazard bin with a hanging glove'], ['لا تُملأ الحاوية فوق ¾، وتُغلق بعد كل استخدام، ويُستبدل الكيس قبل أن يفيض.', 'Never fill beyond ¾, close after each use and change the bag before it overflows.']]
  };
  var OK = {
    spillkit: ['حقيبة الانسكاب موجودة في مكان واضح — ممارسة صحيحة.', 'The spill kit is visible and within reach — correct practice.'],
    rub: ['موزّع مطهر الأيدي متوفر عند منطقة العمل — ممارسة صحيحة.', 'Hand-rub dispenser available at the work area — correct practice.'],
    bsc: ['كابينة السلامة الحيوية بلوحة الخطر الحيوي — ممارسة صحيحة.', 'Biosafety cabinet with biohazard signage — correct practice.'],
    ppe: ['غطاء الشعر والنظارة والكمامة والقفازات — معدات حماية صحيحة.', 'Cap, goggles, mask and gloves — correct PPE.']
  };
  var DUR = 90, keys = Object.keys(RISKS);
  var svg = document.getElementById('scene'), marks = document.getElementById('marks'), log = document.getElementById('log');
  var st, timer;
  var $ = function (id) { return document.getElementById(id); };
  document.getElementById('total').textContent = keys.length;

  function reset() {
    st = { left: DUR, found: [], misses: 0, tips: [], on: false };
    marks.innerHTML = ''; hud(); renderLog();
  }
  function pts() { return Math.max(0, st.found.length * 100 - st.misses * 20 + (st.found.length === keys.length ? st.left * 5 : 0)); }
  function hud() {
    $('time').textContent = st.left; $('found').textContent = st.found.length; $('misses').textContent = st.misses; $('pts').textContent = pts();
    $('tbar').style.transform = 'scaleX(' + (st.left / DUR) + ')';
    $('missPill').classList.toggle('warn', st.misses > 0);
  }
  function center(g) { var b = g.getBBox(); return [b.x + b.width / 2, b.y + b.height / 2, Math.max(b.width, b.height) / 2 + 6]; }
  function ring(g, cls) {
    var c = center(g), r = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    r.setAttribute('cx', c[0]); r.setAttribute('cy', c[1]); r.setAttribute('r', Math.min(c[2], 150)); r.setAttribute('class', 'ring ' + (cls || ''));
    marks.appendChild(r);
  }
  function card(k, cls) {
    var d = RISKS[k];
    return '<div class="fc ' + (cls || '') + '"><b><i>' + (cls ? '!' : '✓') + '</i>' + T(d[0]) + '</b><p>' + T(d[1]) + '</p></div>';
  }
  function renderLog() {
    if (!st.found.length && !st.tips.length && !st.review) { log.innerHTML = '<p class="empty">' + T(['ستظهر هنا المخاطر المكتشفة والممارسة الصحيحة لكل منها.', 'Discovered risks and their correct practice appear here.']) + '</p>'; return; }
    var h = st.found.slice().reverse().map(function (k) { return card(k); }).join('');
    if (st.review) h += keys.filter(function (k) { return st.found.indexOf(k) < 0; }).map(function (k) { return card(k, 'bad'); }).join('');
    if (st.tips.length) h += '<div class="fc tip"><b>' + T(['ممارسات صحيحة', 'Correct practices']) + '</b><p>' + st.tips.map(function (k) { return T(OK[k]); }).join('<br>') + '</p></div>';
    log.innerHTML = h;
  }
  function missAt(e) {
    var p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
    var q = p.matrixTransform(svg.getScreenCTM().inverse());
    var t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    t.setAttribute('x', q.x); t.setAttribute('y', q.y); t.setAttribute('text-anchor', 'middle'); t.setAttribute('font-size', '64'); t.setAttribute('fill', '#D2463C'); t.setAttribute('class', 'miss'); t.textContent = '✕';
    marks.appendChild(t); setTimeout(function () { t.remove(); }, 900);
  }
  svg.addEventListener('click', function (e) {
    if (!st.on) return;
    var g = e.target.closest('.hz,.ok');
    if (g && g.classList.contains('hz')) {
      var k = g.dataset.k; if (st.found.indexOf(k) >= 0) return;
      st.found.push(k); ring(g); hud(); renderLog();
      if (navigator.vibrate) try { navigator.vibrate(30); } catch (x) {}
      if (st.found.length === keys.length) end();
      return;
    }
    st.misses++; missAt(e);
    if (g && st.tips.indexOf(g.dataset.k) < 0) st.tips.push(g.dataset.k);
    hud(); renderLog();
  });
  function start() {
    reset(); st.on = true; $('ovStart').hidden = true; $('ovEnd').hidden = true;
    clearInterval(timer);
    timer = setInterval(function () { st.left--; hud(); if (st.left <= 0) end(); }, 1000);
  }
  function end() {
    st.on = false; clearInterval(timer);
    var n = st.found.length, all = n === keys.length, s = all ? (st.misses <= 2 ? 3 : 2) : n >= 4 ? 1 : 0;
    $('stars').innerHTML = [0, 1, 2].map(function (i) { return '<span class="' + (i < s ? '' : 'off') + '">★</span>'; }).join('');
    $('finalScore').textContent = pts();
    $('endTitle').textContent = all ? T(['أحسنت! بيئة مَنيعة', 'Well done! A fortified room']) : T(['انتهى الوقت', 'Time is up']);
    $('endMsg').textContent = T(['اكتشفت ' + n + ' من ' + keys.length + ' مخاطر', 'You found ' + n + ' of ' + keys.length + ' risks']) + ' · ' + T(['أخطاء النقر: ', 'Misses: ']) + st.misses;
    var ec = document.getElementById('endChar'); if (ec) { ec.src = ec.src.replace(/[^/]+\.webp$/, (all ? 'bust-thumbs-up' : 'bust-idea') + '.webp'); ec.hidden = false; }
    $('ovEnd').hidden = false;
  }
  $('startBtn').addEventListener('click', start);
  // من زر «ابدأ التحدي» في الرئيسية: ?start=1 يبدأ اللعبة مباشرة
  if (/[?&]start=1/.test(location.search)) setTimeout(start, 400);
  $('againBtn').addEventListener('click', start);
  $('reviewBtn').addEventListener('click', function () {
    $('ovEnd').hidden = true; st.review = true;
    svg.querySelectorAll('.hz').forEach(function (g) { if (st.found.indexOf(g.dataset.k) < 0) ring(g, 'rev'); });
    renderLog();
  });
  document.addEventListener('manee:lang', function () { if (st) renderLog(); });
  reset();
})();