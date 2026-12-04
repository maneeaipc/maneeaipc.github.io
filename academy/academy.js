/* أكاديمية مَنيـع — المستويات، الوحدات، الاختبار، النقاط، شهادة المستوى */
(function () {
  var T = function (p) { return MANEE.t(p); };
  var app = document.getElementById('app'), view = 'list', tr = null, lv = null, qs = [], qi = 0, score = 0, picked = null;
  var certName = '', certMail = '', drawn = false, sending = false;
  var LET = ['أ', 'ب', 'ج', 'د'], LETE = ['A', 'B', 'C', 'D'];
  var VID = { hh: 'rub', ppe: 'labppe', sharps: 'gmpp3', bsc: 'bscPrep,bscUse,bscDone', spill: 'bscSpill', wastetr: 'pahoPack' }; // مقاطع رسمية لكل وحدة (assets/js/vidbtn.js)
  var LEVELS = window.ACADEMY_LEVELS || [], PTS = window.ACADEMY_PTS || { perQ: 10, ratio: 0.8 };
  var EMAIL_RE = /^[^\s@<>()"']{1,64}@[A-Za-z0-9.-]{1,190}\.[A-Za-z]{2,24}$/;
  function find(id) { return ACADEMY.filter(function (x) { return x.id === id; })[0]; }
  function findLv(id) { return LEVELS.filter(function (x) { return x.id === id; })[0]; }
  function lvOf(id) { return LEVELS.filter(function (l) { return (l.mods || []).indexOf(id) >= 0; })[0]; }
  // تقدّم المتعلّم محليًا في المتصفح فقط: { وحدة: { v, best: أفضل نسبة, pts: أفضل نقاط, pass }, _lv: { مستوى: { cert, date } } }
  var LK = 'manee-learn';
  function prog() { try { return JSON.parse(localStorage.getItem(LK)) || {}; } catch (e) { return {}; } }
  function save(id, o) { var p = prog(), r = p[id] || {}; for (var k in o) r[k] = o[k]; p[id] = r; try { localStorage.setItem(LK, JSON.stringify(p)); } catch (e) {} }
  function trk(e, d) { if (window.manee_track) manee_track(e, d); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // النقاط
  function maxOf(id) { var m = find(id); return m ? m.q.length * PTS.perQ : 0; }
  function ptsOf(id, P) { var r = (P || prog())[id]; if (!r) return 0; if (r.pts != null) return r.pts; return r.best != null ? Math.round(r.best / 100 * maxOf(id)) : 0; }
  function doneMod(id, P) { return ptsOf(id, P) >= Math.ceil(maxOf(id) * PTS.ratio); }
  function lvStat(l, P) {
    P = P || prog(); var mods = l.mods || [], s = { n: mods.length, done: 0, pts: 0, max: 0 };
    mods.forEach(function (id) { s.pts += ptsOf(id, P); s.max += maxOf(id); if (doneMod(id, P)) s.done++; });
    s.complete = !l.soon && s.n > 0 && s.done === s.n; return s;
  }

  function route() {
    var id = location.hash.slice(1), m = /^cert-(\w+)$/.exec(id);
    tr = null; lv = null; drawn = false;
    if (m && (lv = findLv(m[1])) && !lv.soon) view = 'cert';
    else if ((tr = find(id)) && !tr.soon) { view = 'track'; if (!prog()[tr.id]) save(tr.id, { v: new Date().toISOString().slice(0, 10) }); trk('lesson', { id: tr.id }); }
    else { tr = null; view = 'list'; }
    render(); scrollTo(0, 0);
  }
  // رسوم توضيحية لبعض الوحدات (بأسلوب الموقع، بلا حقوق خارجية)
  function fig() {
    var F = 'font-family="IBM Plex Sans Arabic,Tahoma,sans-serif" text-anchor="middle"';
    if (tr.id === 'hh') {
      var card = function (x, n, max, title, sub, col) { var w = 150 * n / max; return '<g transform="translate(' + x + ' 16)"><rect width="186" height="118" rx="14" fill="#fff" stroke="#E3EAF1"/><text x="93" y="30" ' + F + ' font-size="13" font-weight="600" fill="#12325C">' + title + '</text><text x="93" y="66" ' + F + ' font-size="26" font-weight="700" fill="' + col + '">' + sub + '</text><rect x="18" y="86" width="150" height="10" rx="5" fill="#EEF2F6"/><rect x="18" y="86" width="' + w + '" height="10" rx="5" fill="' + col + '"/><text x="93" y="112" ' + F + ' font-size="10.5" fill="#5B6B80">' + T(['ثانية', 'seconds']) + '</text></g>'; };
      return '<figure class="fig"><svg viewBox="0 0 420 150" role="img" aria-label="' + T(['مدة نظافة اليدين', 'Hand hygiene duration']) + '"><rect width="420" height="150" rx="14" fill="#F7F9FB"/>' +
        card(MANEE.lang === 'en' ? 16 : 218, 30, 60, T(['فرك بالمطهر الكحولي', 'Alcohol hand rub']), '20–30', '#1E8C74') +
        card(MANEE.lang === 'en' ? 218 : 16, 60, 60, T(['غسل بالماء والصابون', 'Soap and water']), '40–60', '#1F6FB2') +
        '</svg><figcaption>' + T(['المرجع الوطني: دليل BICSL — 2025 · المرجع الداعم: إرشادات منظمة الصحة العالمية لنظافة الأيدي.', 'National reference: BICSL Manual 2025 · Supporting: WHO hand hygiene guidelines.']) + '</figcaption></figure>';
    }
    if (tr.id === 'sharps') {
      return '<figure class="fig"><svg viewBox="0 0 420 170" role="img" aria-label="' + T(['حاوية الأدوات الحادة تُستبدل عند ¾', 'Replace the sharps container at ¾']) + '"><rect width="420" height="170" rx="14" fill="#F7F9FB"/>' +
        '<g transform="translate(150 14)"><rect x="6" y="0" width="108" height="20" rx="5" fill="#C0392B"/><rect x="44" y="-4" width="32" height="8" rx="3" fill="#8E2A20"/><path d="M0 24h120l-10 120H10Z" fill="#F6D44B" stroke="#B58A0A" stroke-width="2"/>' +
        '<path d="M5 54h110l-8 90H13Z" fill="#E9B23A" opacity=".75"/><path d="M-30 54h180" stroke="#C0392B" stroke-width="2.4" stroke-dasharray="7 5"/>' +
        '<g transform="translate(60 98)" fill="none" stroke="#12325C" stroke-width="1.6"><circle r="14"/><path d="M-7-7 7 7M7-7-7 7"/></g></g>' +
        '<text x="88" y="60" ' + F + ' font-size="12.5" font-weight="700" fill="#C0392B">' + T(['خط الامتلاء ¾', '¾ fill line']) + '</text><text x="88" y="84" ' + F + ' font-size="11" fill="#12325C">' + T(['استبدل الحاوية هنا', 'Replace it here']) + '</text>' +
        '<text x="340" y="70" ' + F + ' font-size="11.5" fill="#12325C">' + T(['لا تضغط المحتوى', 'Never press down']) + '</text><text x="340" y="90" ' + F + ' font-size="11.5" fill="#12325C">' + T(['ولا تُعِد تغطية الإبرة', 'or recap needles']) + '</text>' +
        '</svg><figcaption>' + T(['المرجع الوطني: دليل BICSL — 2025.', 'National reference: BICSL Manual 2025.']) + '</figcaption></figure>';
    }
    return '';
  }
  function head() { return '<div class="view-head"><span class="mi">' + maneeIcon(tr.icon) + '</span><div><h2>' + T(tr.t) + '</h2><p>' + T(tr.d) + '</p></div></div>'; }
  function lvHead(l, P) {
    var s = lvStat(l, P), soon = l.soon;
    return '<div class="lv-head"><span class="lv-n">' + l.n + '</span><div class="lv-t"><h2>' + T(l.t) + '</h2><p>' + T(l.d) + '</p></div>' +
      (soon ? '<span class="pill">' + T(['قريبًا', 'Coming soon']) + '</span>' :
        '<div class="lv-p"><small><span>' + s.done + ' / ' + s.n + T([' وحدات مكتملة', ' units completed']) + '</span><span>' + s.pts + ' / ' + s.max + T([' نقطة', ' pts']) + '</span></small><div class="bar"><i style="transform:scaleX(' + (s.n ? s.done / s.n : 0) + ')"></i></div></div>' +
        (s.complete ? '<a class="btn btn-gold lv-cta" href="#cert-' + l.id + '">' + maneeIcon('cert') + '<span>' + T(['استلم شهادة المستوى', 'Get the level certificate']) + '</span></a>'
          : '<p class="lv-hint">' + T(['أكمل كل وحدات المستوى بنسبة 80% فأكثر لتحصل على الشهادة.', 'Complete every unit of the level with 80% or more to get the certificate.']) + '</p>')) + '</div>';
  }

  function render() {
    var P = prog();
    if (view === 'list') {
      var all = 0, open = LEVELS.filter(function (l) { return !l.soon; }), nLv = open.filter(function (l) { return lvStat(l, P).complete; }).length;
      ACADEMY.forEach(function (m) { all += ptsOf(m.id, P); });
      app.innerHTML = (all || Object.keys(P).length ? '<div class="my-prog"><b>' + T(['تقدّمك', 'Your progress']) + '</b><span>' + all + T([' نقطة', ' points']) + ' · ' + nLv + ' / ' + open.length + T([' مستويات مكتملة', ' levels completed']) + '</span><div class="bar"><i style="transform:scaleX(' + (open.length ? nLv / open.length : 0) + ')"></i></div><small>' + T(['يُحفظ في هذا المتصفح فقط', 'Saved in this browser only']) + '</small></div>' : '') +
        LEVELS.map(function (l) {
          var cards = l.soon ? (l.plan || []).map(function (p) { return '<div class="hcard off"><span class="st">' + T(['قريبًا', 'Soon']) + '</span><span class="mi">' + maneeIcon('lock') + '</span><b>' + T(p) + '</b></div>'; })
            : l.mods.map(function (id) {
              var x = find(id); if (!x) return '';
              var r = P[id], pt = ptsOf(id, P), mx = maxOf(id), ok = doneMod(id, P);
              var st = ok ? ['مكتملة ✓', 'Completed ✓'] : r && (r.pts != null || r.best != null) ? ['أفضل نتيجة ' + pt + ' نقطة', 'Best ' + pt + ' pts'] : r ? ['بدأتها', 'Started'] : ['متاحة', 'Open'];
              return '<a class="hcard' + (ok ? ' done' : '') + '" href="#' + id + '"><span class="st">' + T(st) + '</span><span class="mi">' + maneeIcon(x.icon) + '</span><b>' + T(x.t) + '</b><p>' + T(x.d) + '</p><div class="meta">' + (x.mins ? '<span>' + x.mins + T([' دقائق', ' min']) + '</span>' : '') + '<span>' + x.q.length + T([' أسئلة', ' questions']) + '</span><span>' + T(['حتى ', 'Up to ']) + mx + T([' نقطة', ' pts']) + '</span></div></a>';
            });
          return '<section class="lv' + (l.soon ? ' soon' : '') + '">' + lvHead(l, P) + '<div class="hub">' + cards.join('') + '</div></section>';
        }).join('');
    } else if (view === 'track') {
      app.innerHTML = '<div class="box">' + head() + fig() + '<h3 style="color:var(--navy);margin:0 0 12px">' + T(['النقاط الرئيسية', 'Key points']) + (VID[tr.id] ? '<button class="vbtn" data-vids="' + VID[tr.id] + '"></button>' : '') + '</h3><ol class="pts">' + tr.pts.map(function (p, i) { return '<li><b>' + (i + 1) + '</b><span>' + T(p) + '</span></li>'; }).join('') + '</ol>' + (tr.src ? '<p class="disc" style="margin:-8px 0 18px">' + T(tr.src) + '</p>' : '') + '<div class="row" style="justify-content:flex-start"><button class="btn btn-gold" data-a="quiz">' + maneeIcon('play') + '<span>' + T(['ابدأ الاختبار', 'Start the quiz']) + '</span></button><a class="btn btn-line" href="#">' + T(['كل المستويات', 'All levels']) + '</a></div></div>';
    } else if (view === 'quiz') {
      var q = qs[qi], ans = picked !== null;
      app.innerHTML = '<div class="box">' + head() + '<div class="hud" style="margin:0 0 14px"><span class="pill">' + T(['السؤال ', 'Question ']) + (qi + 1) + ' / ' + qs.length + '</span><span class="pill" style="color:var(--mint-d)">' + score * PTS.perQ + T([' نقطة', ' pts']) + '</span><div class="bar"><i style="transform:scaleX(' + ((qi + (ans ? 1 : 0)) / qs.length) + ')"></i></div></div>' +
        '<p class="qt">' + T(q.text) + '</p><div class="opts">' + q.opts.map(function (o, k) {
          var cls = ans ? (o.ok ? ' ok' : (k === picked ? ' no' : '')) : '';
          return '<button class="opt' + cls + '" data-k="' + k + '"' + (ans ? ' disabled' : '') + '><i>' + (MANEE.lang === 'en' ? LETE : LET)[k] + '</i>' + T(o.t) + '</button>';
        }).join('') + '</div>' +
        (ans ? '<div class="fc explain' + (q.opts[picked].ok ? '' : ' bad') + '"><b><i>' + (q.opts[picked].ok ? '✓' : '!') + '</i>' + T(q.opts[picked].ok ? ['إجابة صحيحة', 'Correct'] : ['إجابة غير صحيحة', 'Not quite']) + '</b><p>' + T(q.why) + '</p></div><div class="row" style="justify-content:flex-start;margin-top:14px"><button class="btn btn-gold" data-a="next">' + T(qi < qs.length - 1 ? ['السؤال التالي', 'Next question'] : ['عرض النتيجة', 'See result']) + '</button></div>' : '') + '</div>';
    } else if (view === 'result') {
      var got = score * PTS.perQ, mx = qs.length * PTS.perQ, pass = got >= Math.ceil(mx * PTS.ratio), L = lvOf(tr.id), s = L && lvStat(L, P), next = '';
      if (L && s.complete) next = '<div class="lv-next"><b>' + T(['أكملت ', 'You completed ']) + T(L.t) + ' 🎉</b><div class="row" style="justify-content:center;margin-top:10px"><a class="btn btn-gold" href="#cert-' + L.id + '">' + maneeIcon('cert') + '<span>' + T(['استلم شهادة المستوى', 'Get the level certificate']) + '</span></a></div></div>';
      else if (L) {
        var nx = L.mods.filter(function (id) { return !doneMod(id, P); })[0], nm = nx && find(nx);
        next = '<div class="lv-next">' + T(['تقدّمك في ', 'Your progress in ']) + T(L.t) + ': <b>' + s.done + ' / ' + s.n + '</b> · <b>' + s.pts + ' / ' + s.max + '</b>' + T([' نقطة', ' pts']) + (pass && nm ? '<div class="row" style="justify-content:center;margin-top:10px"><a class="btn btn-gold" href="#' + nx + '">' + T(['الوحدة التالية: ', 'Next unit: ']) + T(nm.t) + '</a></div>' : '') + '</div>';
      }
      app.innerHTML = '<div class="box result">' + head() + (window.maneeChar ? maneeChar(pass ? 'bust-certificate' : 'bust-books', 'lg') : '') + '<div class="big">+' + got + ' <small>/ ' + mx + T([' نقطة', ' pts']) + '</small></div><h3 style="margin:0;color:var(--navy)">' + T(pass ? ['أكملت الوحدة بنجاح!', 'Unit completed!'] : ['لم تصل إلى 80% بعد', 'Not at 80% yet']) + '</h3><p style="color:var(--muted)">' + score + ' / ' + qs.length + T([' إجابات صحيحة', ' correct answers']) + (pass ? '' : T([' — تحتاج ' + Math.ceil(mx * PTS.ratio) + ' نقطة لإكمال الوحدة.', ' — you need ' + Math.ceil(mx * PTS.ratio) + ' points to complete the unit.'])) + '</p>' +
        (pass ? '' : '<div class="row" style="margin-top:16px"><button class="btn btn-gold" data-a="quiz">' + maneeIcon('replay') + '<span>' + T(['إعادة الاختبار', 'Retake quiz']) + '</span></button><a class="btn btn-line" href="#' + tr.id + '">' + T(['مراجعة النقاط', 'Review key points']) + '</a></div>') + next +
        '<div class="row back-row"><a class="btn btn-navy" href="#">' + maneeIcon('arrow') + '<span>' + T(['العودة إلى المستويات', 'Back to all levels']) + '</span></a></div></div>';
    } else if (view === 'cert') {
      var st = lvStat(lv, P), body;
      if (!st.complete) {
        body = '<h3 style="margin:0;color:var(--navy)">' + T(['الشهادة تُصدر بعد إكمال كل وحدات المستوى', 'The certificate is issued once every unit is completed']) + '</h3><ul class="req">' + lv.mods.map(function (id) { var m = find(id), ok = doneMod(id, P); return '<li class="' + (ok ? 'ok' : '') + '"><a href="#' + id + '">' + T(m.t) + '</a><span>' + (ok ? '✓ ' : '') + ptsOf(id, P) + ' / ' + maxOf(id) + '</span></li>'; }).join('') + '</ul>';
      } else {
        body = (window.maneeChar ? maneeChar('bust-certificate', 'lg') : '') + '<h3 style="margin:0;color:var(--navy)">' + T(['مبروك! أكملت ', 'Congratulations! You completed ']) + T(lv.t) + '</h3><p style="color:var(--muted)">' + st.pts + ' / ' + st.max + T([' نقطة', ' points']) + '</p>' +
          '<div class="cert-form"><input id="nm" maxlength="60" autocomplete="name" placeholder="' + T(['اسمك الكامل كما سيظهر في الشهادة', 'Your full name as it should appear']) + '" value="' + esc(certName) + '"><input id="em" type="email" maxlength="120" autocomplete="email" dir="ltr" placeholder="' + T(['بريدك الإلكتروني لاستلام الشهادة', 'Your email to receive the certificate']) + '" value="' + esc(certMail) + '"><input id="hp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px">' +
          '<button class="btn btn-gold" data-a="cert"' + (sending ? ' disabled' : '') + '>' + maneeIcon('cert') + '<span>' + T(['إصدار الشهادة وإرسالها لبريدي', 'Issue & email my certificate']) + '</span></button></div>' +
          '<p class="cert-note">' + T(['تظهر الشهادة هنا فورًا للتحميل، وتصلك نسخة على بريدك برقم مسجّل للتحقق منها. يُستخدم بريدك لإرسال الشهادة وتسجيلها فقط.', 'Your certificate appears here right away to download, and a copy with a registered number is emailed to you. Your email is used only to send and register the certificate.']) + '</p>' +
          '<p class="cert-st" id="cs" role="status"></p><canvas id="cert" width="1600" height="1130" hidden></canvas><div class="row" style="margin-top:14px"><a class="btn btn-navy" id="dl" hidden download="maneea-certificate.png">' + T(['تحميل الشهادة PNG', 'Download PNG']) + '</a></div><p class="disc">' + T(['شهادة تجريبية لأغراض العرض، غير معتمدة رسميًا.', 'Pilot certificate for demonstration only — not officially accredited.']) + '</p>';
      }
      app.innerHTML = '<div class="box result"><div class="view-head" style="justify-content:center"><span class="lv-n" style="background:var(--navy)">' + lv.n + '</span><div style="text-align:start"><h2>' + T(lv.t) + '</h2><p>' + T(lv.d) + '</p></div></div>' + body +
        '<div class="row back-row"><a class="btn btn-navy" href="#">' + maneeIcon('arrow') + '<span>' + T(['العودة إلى المستويات', 'Back to all levels']) + '</span></a></div></div>';
    }
  }

  function startQuiz() {
    qs = shuffle(tr.q).map(function (q) { return { text: q[0], why: q[3], opts: shuffle(q[1].map(function (o, k) { return { t: o, ok: k === q[2] }; })) }; });
    qi = 0; score = 0; picked = null; view = 'quiz'; render();
  }

  // رقم الشهادة يثبت للمستوى في هذا المتصفح حتى عند إعادة الإصدار أو تغيير اللغة
  function certIdOf(l) {
    var P = prog(), x = (P._lv || {})[l.id];
    if (x && x.cert) return x.cert;
    var id = 'MNA-' + new Date().getFullYear() + '-' + l.n + Math.random().toString(36).slice(2, 7).toUpperCase();
    save('_lv', (function (o) { o[l.id] = { cert: id, date: new Date().toISOString().slice(0, 10) }; return o; })({}));
    trk('cert', { id: l.id });
    return id;
  }

  function drawCert(done) {
    var cv = document.getElementById('cert'); if (!cv) return;
    var c = cv.getContext('2d'), W = 1600, H = 1130, en = MANEE.lang === 'en', l = lv;
    var F = '"IBM Plex Sans Arabic", "Segoe UI", Tahoma, sans-serif';
    var img = { logo: '../assets/img/manee-logo.svg', emb: '../assets/img/official/cluster-emblem.webp', sig: '../assets/img/official/signature.png', stamp: '../assets/img/official/jrl-ipc-stamp.png' }, I = {}, waits = 4;
    Object.keys(img).forEach(function (k) { var im = new Image(); I[k] = im; im.onload = im.onerror = function (e) { if (e && e.type === 'error') im.bad = true; if (--waits === 0) paint(); }; im.src = img[k]; });
    function ok(k) { return I[k] && I[k].complete && !I[k].bad && I[k].naturalWidth; }
    function paint() {
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1;
      c.fillStyle = '#FBFAF6'; c.fillRect(0, 0, W, H);
      c.fillStyle = '#0A1C36'; c.fillRect(0, 0, W, 34); c.fillRect(0, H - 34, W, 34); c.fillRect(0, 0, 34, H); c.fillRect(W - 34, 0, 34, H);
      c.strokeStyle = '#C9A14A'; c.lineWidth = 3; c.strokeRect(60, 60, W - 120, H - 120); c.lineWidth = 1; c.strokeRect(74, 74, W - 148, H - 148);
      c.strokeStyle = 'rgba(42,157,143,.07)';
      for (var y = 120; y < H - 120; y += 64) for (var x = 120; x < W - 120; x += 56) { c.beginPath(); c.moveTo(x, y - 18); c.lineTo(x + 16, y - 9); c.lineTo(x + 16, y + 9); c.lineTo(x, y + 18); c.lineTo(x - 16, y + 9); c.lineTo(x - 16, y - 9); c.closePath(); c.stroke(); }
      // أعلى اليسار: شعار تجمع جدة الصحي الأول (ثابت في اليسار بكلتا اللغتين)
      if (ok('emb')) c.drawImage(I.emb, 108, 104, 96, 96);
      c.direction = 'ltr'; c.textAlign = 'left'; c.fillStyle = '#0A1C36';
      c.font = '700 22px ' + F; c.fillText('تجمع جدة الصحي الأول', 216, 140);
      c.fillStyle = '#5A6B78'; c.font = '500 16px ' + F; c.fillText('Jeddah First Health Cluster', 216, 166);
      c.fillStyle = '#7A8A99'; c.font = '400 15px ' + F; c.fillText(en ? 'Jeddah Regional Laboratory' : 'مختبر جدة الإقليمي', 216, 190);
      // الوسط: شعار مَنيـع والعناوين
      if (ok('logo')) c.drawImage(I.logo, W / 2 - 50, 96, 100, 116);
      c.direction = en ? 'ltr' : 'rtl'; c.textAlign = 'center';
      c.fillStyle = '#0A1C36'; c.font = '700 38px ' + F; c.fillText(en ? 'MANEEA Academy' : 'أكاديمية مَنيـع', W / 2, 262);
      c.fillStyle = '#2A9D8F'; c.font = '500 23px ' + F; c.fillText(en ? 'Digital Platform for Infection Prevention & Control' : 'المنصة الرقمية للوقاية ومكافحة العدوى', W / 2, 300);
      c.fillStyle = '#7A8A99'; c.font = '400 20px ' + F; c.fillText(en ? 'Infection Prevention & Control Department · Jeddah Regional Laboratory · Jeddah First Health Cluster' : 'قسم مكافحة العدوى · مختبر جدة الإقليمي · تجمع جدة الصحي الأول', W / 2, 336);
      c.fillStyle = '#0A1C36'; c.font = '700 72px ' + F; c.fillText(en ? 'Certificate of Completion' : 'شهادة إتمام', W / 2, 428);
      c.fillStyle = '#5A6B78'; c.font = '400 29px ' + F; c.fillText(en ? 'This certificate is presented to' : 'تُمنح هذه الشهادة إلى', W / 2, 486);
      var g = c.createLinearGradient(W / 2 - 300, 0, W / 2 + 300, 0); g.addColorStop(0, '#A9852F'); g.addColorStop(.5, '#C9A14A'); g.addColorStop(1, '#A9852F');
      c.fillStyle = g; var fs = 64; c.font = '700 ' + fs + 'px ' + F; while (c.measureText(certName).width > 1000 && fs > 36) { fs -= 4; c.font = '700 ' + fs + 'px ' + F; }
      c.fillText(certName, W / 2, 572);
      c.strokeStyle = '#C9A14A'; c.lineWidth = 1; c.beginPath(); c.moveTo(W / 2 - 320, 604); c.lineTo(W / 2 + 320, 604); c.stroke();
      c.fillStyle = '#5A6B78'; c.font = '400 29px ' + F; c.fillText(en ? 'for successfully completing the training track' : 'لإتمام المسار التدريبي بنجاح', W / 2, 662);
      // اسم المسار فقط (بلا رقم المستوى ولا قائمة الوحدات)
      c.fillStyle = '#0A1C36'; c.font = '700 48px ' + F; c.fillText('«' + T(l.path || l.t) + '»', W / 2, 734);
      var id = certIdOf(l), d = new Date();
      // الصف السفلي: التاريخ والرقم · الختمان · التوقيع (يتبادلان الجهة حسب اللغة)
      var metaX = en ? W / 2 - 440 : W / 2 + 440, sigX = en ? W / 2 + 440 : W / 2 - 440;
      c.textAlign = 'center'; c.fillStyle = '#5A6B78'; c.font = '400 23px ' + F;
      c.fillText((en ? 'Date: ' : 'التاريخ: ') + d.toLocaleDateString(en ? 'en-GB' : 'ar-SA-u-ca-gregory-nu-latn'), metaX, 900);
      c.fillText((en ? 'Certificate ID: ' : 'رقم الشهادة: ') + id, metaX, 940);
      c.fillStyle = '#A9852F'; c.font = '500 17px ' + F; c.fillText(en ? 'Pilot certificate — not officially accredited' : 'شهادة تجريبية — غير معتمدة رسميًا', metaX, 984);
      // ختم مَنيـع الذهبي
      var sx = W / 2, sy = 842;
      var sg = c.createLinearGradient(sx - 70, sy - 70, sx + 70, sy + 70); sg.addColorStop(0, '#F3DC9A'); sg.addColorStop(.5, '#C9A14A'); sg.addColorStop(1, '#A9852F');
      c.beginPath(); c.arc(sx, sy, 60, 0, Math.PI * 2); c.fillStyle = sg; c.fill();
      for (var k = 0; k < 32; k++) { var a = k * Math.PI / 16; c.beginPath(); c.arc(sx + Math.cos(a) * 54, sy + Math.sin(a) * 54, 2, 0, Math.PI * 2); c.fillStyle = 'rgba(10,28,54,.35)'; c.fill(); }
      c.beginPath(); c.arc(sx, sy, 46, 0, Math.PI * 2); c.fillStyle = '#0A1C36'; c.fill();
      c.beginPath(); c.arc(sx, sy, 50, 0, Math.PI * 2); c.strokeStyle = '#0A1C36'; c.lineWidth = 1.5; c.setLineDash([3, 4]); c.stroke(); c.setLineDash([]);
      if (ok('logo')) c.drawImage(I.logo, sx - 19, sy - 31, 38, 44);
      c.fillStyle = '#E6C77A'; c.font = '700 11px ' + F; c.fillText('MANEEA', sx, sy + 28);
      // تحته: ختم قسم مكافحة العدوى بمختبر جدة الإقليمي (مائل قليلًا كالختم الحقيقي)
      if (ok('stamp')) { c.save(); c.translate(sx, 984); c.rotate(-0.1); c.globalAlpha = 0.9; c.drawImage(I.stamp, -74, -74, 148, 148); c.restore(); }
      // التوقيع (PNG بنسبة 900:362)
      if (ok('sig')) c.drawImage(I.sig, sigX - 115, 808, 230, 92);
      c.strokeStyle = '#C9A14A'; c.lineWidth = 1; c.beginPath(); c.moveTo(sigX - 150, 910); c.lineTo(sigX + 150, 910); c.stroke();
      c.textAlign = 'center'; c.fillStyle = '#0A1C36'; c.font = '700 24px ' + F; c.fillText(en ? 'Mr. Mutlaq Dakhil Al-Malki' : 'أ. مطلق دخيل المالكي', sigX, 944);
      c.fillStyle = '#5A6B78'; c.font = '400 20px ' + F; c.fillText(en ? 'Chief of Specialists · Head of IPC Department' : 'رئيس الأخصائيين · رئيس قسم مكافحة العدوى', sigX, 974);
      cv.hidden = false; drawn = true;
      var dl = document.getElementById('dl'); dl.href = cv.toDataURL('image/png'); dl.download = 'maneea-certificate-' + id + '.png'; dl.hidden = false;
      if (done) done(id, cv);
    }
  }

  function say(msg, cls) { var e = document.getElementById('cs'); if (e) { e.textContent = msg; e.className = 'cert-st' + (cls ? ' ' + cls : ''); } }
  // يرسل الشهادة إلى بريد المتعلّم ويسجّلها في تبويب «الشهادات» (Apps Script → sendCert)
  function mailCert(id, cv) {
    var api = window.MANEE_API; if (!api) { say(T(['الإرسال بالبريد غير متاح حاليًا — حمّل الشهادة من الزر أدناه.', 'Email delivery is not available right now — download the certificate below.']), 'bad'); return; }
    sending = true; say(T(['جارٍ إرسال الشهادة إلى بريدك…', 'Sending the certificate to your email…']));
    var hp = (document.getElementById('hp') || {}).value || '', data = cv.toDataURL('image/jpeg', 0.88).split(',')[1];
    fetch(api, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn: 'sendCert', args: [{ name: certName, email: certMail, level: lv.id, levelName: lv.path || lv.t, id: id, lang: MANEE.lang, env: (window.MANEE_SITE && MANEE_SITE.env) || 'demo', img: data, hp: hp }] }) })
      .then(function (r) { return r.json(); }).then(function (r) {
        sending = false; var res = r && r.ok && r.result;
        if (res && res.ok) say(T(['✓ أُرسلت الشهادة إلى ', '✓ Certificate sent to ']) + certMail, 'ok');
        else say(T({ busy: ['الخدمة مشغولة الآن، حاول بعد قليل — ويمكنك تحميل الشهادة أدناه.', 'The service is busy — try again shortly, or download below.'], limit: ['وصل هذا البريد للحد اليومي من الشهادات — حمّل الشهادة أدناه.', 'This email reached today’s limit — download below.'] }[res && res.msg] || ['تعذّر الإرسال بالبريد الآن — حمّل الشهادة من الزر أدناه.', 'Could not email it right now — download the certificate below.']), 'bad');
      }).catch(function () { sending = false; say(T(['تعذّر الإرسال بالبريد الآن — حمّل الشهادة من الزر أدناه.', 'Could not email it right now — download the certificate below.']), 'bad'); });
  }

  app.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var a = b.dataset.a;
    if (a === 'quiz') startQuiz();
    else if (a === 'next') {
      qi++; picked = null;
      if (qi >= qs.length) {
        view = 'result'; var pct = Math.round(score / qs.length * 100), got = score * PTS.perQ, r = prog()[tr.id] || {};
        save(tr.id, { best: Math.max(pct, r.best || 0), pts: Math.max(got, ptsOf(tr.id)), pass: !!(r.pass || got >= Math.ceil(qs.length * PTS.perQ * PTS.ratio)), last: new Date().toISOString().slice(0, 10) });
        trk('quiz', { id: tr.id, s: pct });
      }
      render();
    }
    else if (a === 'cert') {
      var nm = document.getElementById('nm'), em = document.getElementById('em');
      certName = nm.value.trim().replace(/\s+/g, ' '); certMail = em.value.trim().toLowerCase();
      if (certName.length < 3) { nm.focus(); say(T(['اكتب اسمك الكامل.', 'Please enter your full name.']), 'bad'); return; }
      if (!EMAIL_RE.test(certMail)) { em.focus(); say(T(['اكتب بريدًا إلكترونيًا صحيحًا.', 'Please enter a valid email.']), 'bad'); return; }
      if (sending) return;
      (document.fonts && document.fonts.load ? document.fonts.load('700 40px "IBM Plex Sans Arabic"') : Promise.resolve()).then(function () { drawCert(mailCert); }, function () { drawCert(mailCert); });
    } else if (b.classList.contains('opt') && picked === null) { picked = +b.dataset.k; if (qs[qi].opts[picked].ok) score++; render(); }
  });
  window.addEventListener('hashchange', route);
  document.addEventListener('manee:lang', function () {
    var nm = document.getElementById('nm'), em = document.getElementById('em'), was = drawn;
    if (nm) certName = nm.value.trim(); if (em) certMail = em.value.trim();
    render(); if (view === 'cert' && was && certName) drawCert();
  });
  route();
})();
