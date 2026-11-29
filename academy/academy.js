/* أكاديمية مَنيـع — الكتالوج، المسار، الاختبار، الشهادة */
(function () {
  var T = function (p) { return MANEE.t(p); };
  var app = document.getElementById('app'), view = 'list', tr = null, qs = [], qi = 0, score = 0, picked = null, certName = '';
  var LET = ['أ', 'ب', 'ج', 'د'], LETE = ['A', 'B', 'C', 'D'];
  var certId = '';   // رقم الشهادة يثبت للشهادة نفسها حتى عند تغيير اللغة
  var VID = { hh: 'rub', ppe: 'labppe', sharps: 'gmpp3' }; // مقاطع رسمية لكل مسار (assets/js/vidbtn.js)
  function find(id) { return ACADEMY.filter(function (x) { return x.id === id; })[0]; }
  // تقدّم المتعلّم محليًا في المتصفح فقط (بلا بيانات شخصية): { id: { v: تاريخ المشاهدة, best: أفضل نسبة, pass, cert } }
  var LK = 'manee-learn';
  function prog() { try { return JSON.parse(localStorage.getItem(LK)) || {}; } catch (e) { return {}; } }
  function save(id, o) { var p = prog(), r = p[id] || {}; for (var k in o) r[k] = o[k]; p[id] = r; try { localStorage.setItem(LK, JSON.stringify(p)); } catch (e) {} }
  function trk(e, d) { if (window.manee_track) manee_track(e, d); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function route() {
    var id = location.hash.slice(1); tr = find(id);
    view = tr && !tr.soon ? 'track' : 'list';
    if (view === 'track') { if (!prog()[tr.id]) save(tr.id, { v: new Date().toISOString().slice(0, 10) }); trk('lesson', { id: tr.id }); }
    render(); scrollTo(0, 0);
  }
  // رسوم توضيحية لبعض المسارات (بأسلوب الموقع، بلا حقوق خارجية)
  function fig() {
    var F = 'font-family="IBM Plex Sans Arabic,Tahoma,sans-serif" text-anchor="middle"';
    if (tr.id === 'hh') {
      var card = function (x, n, max, title, sub, col) { var w = 150 * n / max; return '<g transform="translate(' + x + ' 16)"><rect width="186" height="118" rx="14" fill="#fff" stroke="#E3EAF1"/><text x="93" y="30" ' + F + ' font-size="13" font-weight="600" fill="#12325C">' + title + '</text><text x="93" y="66" ' + F + ' font-size="26" font-weight="700" fill="' + col + '">' + sub + '</text><rect x="18" y="86" width="150" height="10" rx="5" fill="#EEF2F6"/><rect x="18" y="86" width="' + w + '" height="10" rx="5" fill="' + col + '"/><text x="93" y="112" ' + F + ' font-size="10.5" fill="#5B6B80">' + T(['ثانية', 'seconds']) + '</text></g>'; };
      return '<figure class="fig"><svg viewBox="0 0 420 150" role="img" aria-label="' + T(['مدة نظافة اليدين', 'Hand hygiene duration']) + '"><rect width="420" height="150" rx="14" fill="#F7F9FB"/>' +
        card(MANEE.lang === 'en' ? 16 : 218, 30, 60, T(['فرك بالمطهر الكحولي', 'Alcohol hand rub']), '20–30', '#1E8C74') +
        card(MANEE.lang === 'en' ? 218 : 16, 60, 60, T(['غسل بالماء والصابون', 'Soap and water']), '40–60', '#1F6FB2') +
        '</svg><figcaption>' + T(['المصدر: إرشادات منظمة الصحة العالمية لنظافة الأيدي.', 'Source: WHO hand hygiene guidelines.']) + '</figcaption></figure>';
    }
    if (tr.id === 'sharps') {
      return '<figure class="fig"><svg viewBox="0 0 420 170" role="img" aria-label="' + T(['حاوية الأدوات الحادة تُستبدل عند ¾', 'Replace the sharps container at ¾']) + '"><rect width="420" height="170" rx="14" fill="#F7F9FB"/>' +
        '<g transform="translate(150 14)"><rect x="6" y="0" width="108" height="20" rx="5" fill="#C0392B"/><rect x="44" y="-4" width="32" height="8" rx="3" fill="#8E2A20"/><path d="M0 24h120l-10 120H10Z" fill="#F6D44B" stroke="#B58A0A" stroke-width="2"/>' +
        '<path d="M5 54h110l-8 90H13Z" fill="#E9B23A" opacity=".75"/><path d="M-30 54h180" stroke="#C0392B" stroke-width="2.4" stroke-dasharray="7 5"/>' +
        '<g transform="translate(60 98)" fill="none" stroke="#12325C" stroke-width="1.6"><circle r="14"/><path d="M-7-7 7 7M7-7-7 7"/></g></g>' +
        '<text x="88" y="60" ' + F + ' font-size="12.5" font-weight="700" fill="#C0392B">' + T(['خط الامتلاء ¾', '¾ fill line']) + '</text><text x="88" y="84" ' + F + ' font-size="11" fill="#12325C">' + T(['استبدل الحاوية هنا', 'Replace it here']) + '</text>' +
        '<text x="340" y="70" ' + F + ' font-size="11.5" fill="#12325C">' + T(['لا تضغط المحتوى', 'Never press down']) + '</text><text x="340" y="90" ' + F + ' font-size="11.5" fill="#12325C">' + T(['ولا تُعِد تغطية الإبرة', 'or recap needles']) + '</text>' +
        '</svg><figcaption>' + T(['المصدر: دليل BICSL — وزارة الصحة 2025.', 'Source: MOH BICSL Manual 2025.']) + '</figcaption></figure>';
    }
    return '';
  }
  function head() { return '<div class="view-head"><span class="mi">' + maneeIcon(tr.icon) + '</span><div><h2>' + T(tr.t) + '</h2><p>' + T(tr.d) + '</p></div></div>'; }

  function render() {
    if (view === 'list') {
      var P = prog(), nDone = ACADEMY.filter(function (x) { return P[x.id] && P[x.id].pass; }).length, nOpen = ACADEMY.filter(function (x) { return !x.soon; }).length;
      app.innerHTML = (nDone || Object.keys(P).length ? '<div class="my-prog"><b>' + T(['تقدّمك', 'Your progress']) + '</b><span>' + nDone + ' / ' + nOpen + T([' مسارات مكتملة', ' tracks completed']) + '</span><div class="bar"><i style="transform:scaleX(' + (nDone / nOpen) + ')"></i></div><small>' + T(['يُحفظ في هذا المتصفح فقط', 'Saved in this browser only']) + '</small></div>' : '') + '<div class="hub">' + ACADEMY.map(function (x) {
        var r = P[x.id], st = x.soon ? ['قريبًا', 'Soon'] : r && r.pass ? ['مكتمل ✓', 'Completed ✓'] : r && r.best != null ? ['أفضل نتيجة ' + r.best + '%', 'Best ' + r.best + '%'] : r ? ['بدأته', 'Started'] : ['متاح', 'Open'];
        return '<' + (x.soon ? 'div class="hcard off"' : 'a class="hcard' + (r && r.pass ? ' done' : '') + '" href="#' + x.id + '"') + '><span class="st">' + T(st) + '</span><span class="mi">' + maneeIcon(x.icon) + '</span><b>' + T(x.t) + '</b><p>' + T(x.d) + '</p><div class="meta"><span>' + T(x.level) + '</span>' + (x.mins ? '<span>' + x.mins + T([' دقائق', ' min']) + '</span><span>' + T(['5 أسئلة', '5 questions']) + '</span><span>' + T(['شهادة', 'Certificate']) + '</span>' : '') + '</div></' + (x.soon ? 'div' : 'a') + '>';
      }).join('') + '</div>';
    } else if (view === 'track') {
      app.innerHTML = '<div class="box">' + head() + fig() + '<h3 style="color:var(--navy);margin:0 0 12px">' + T(['النقاط الرئيسية', 'Key points']) + (VID[tr.id] ? '<button class="vbtn" data-vids="' + VID[tr.id] + '"></button>' : '') + '</h3><ol class="pts">' + tr.pts.map(function (p, i) { return '<li><b>' + (i + 1) + '</b><span>' + T(p) + '</span></li>'; }).join('') + '</ol><div class="row" style="justify-content:flex-start"><button class="btn btn-gold" data-a="quiz">' + maneeIcon('play') + '<span>' + T(['ابدأ الاختبار', 'Start the quiz']) + '</span></button><a class="btn btn-line" href="#">' + T(['كل المسارات', 'All tracks']) + '</a></div></div>';
    } else if (view === 'quiz') {
      var q = qs[qi], ans = picked !== null;
      app.innerHTML = '<div class="box">' + head() + '<div class="hud" style="margin:0 0 14px"><span class="pill">' + T(['السؤال ', 'Question ']) + (qi + 1) + ' / ' + qs.length + '</span><span class="pill" style="color:var(--mint-d)">' + score + ' ' + T(['صحيحة', 'correct']) + '</span><div class="bar"><i style="transform:scaleX(' + ((qi + (ans ? 1 : 0)) / qs.length) + ')"></i></div></div>' +
        '<p class="qt">' + T(q.text) + '</p><div class="opts">' + q.opts.map(function (o, k) {
          var cls = ans ? (o.ok ? ' ok' : (k === picked ? ' no' : '')) : '';
          return '<button class="opt' + cls + '" data-k="' + k + '"' + (ans ? ' disabled' : '') + '><i>' + (MANEE.lang === 'en' ? LETE : LET)[k] + '</i>' + T(o.t) + '</button>';
        }).join('') + '</div>' +
        (ans ? '<div class="fc explain' + (q.opts[picked].ok ? '' : ' bad') + '"><b><i>' + (q.opts[picked].ok ? '✓' : '!') + '</i>' + T(q.opts[picked].ok ? ['إجابة صحيحة', 'Correct'] : ['إجابة غير صحيحة', 'Not quite']) + '</b><p>' + T(q.why) + '</p></div><div class="row" style="justify-content:flex-start;margin-top:14px"><button class="btn btn-gold" data-a="next">' + T(qi < qs.length - 1 ? ['السؤال التالي', 'Next question'] : ['عرض النتيجة', 'See result']) + '</button></div>' : '') + '</div>';
    } else if (view === 'result') {
      var pct = Math.round(score / qs.length * 100), pass = pct >= 80;
      app.innerHTML = '<div class="box result">' + head() + (window.maneeChar ? maneeChar(pass ? 'bust-certificate' : 'bust-books', 'lg') : '') + '<div class="big">' + pct + '%</div><h3 style="margin:0;color:var(--navy)">' + T(pass ? ['اجتزت المسار بنجاح!', 'You passed the track!'] : ['لم تصل إلى 80% بعد', 'Not at 80% yet']) + '</h3><p style="color:var(--muted)">' + score + ' / ' + qs.length + T([' إجابات صحيحة', ' correct answers']) + '</p>' +
        (pass ? '<div class="cert-form"><input id="nm" maxlength="40" placeholder="' + T(['اكتب اسمك كما سيظهر في الشهادة', 'Your name as it should appear']) + '" value="' + certName.replace(/"/g, '&quot;') + '"><button class="btn btn-gold" data-a="cert">' + maneeIcon('cert') + '<span>' + T(['إصدار الشهادة', 'Generate certificate']) + '</span></button></div><canvas id="cert" width="1600" height="1130" hidden></canvas><div class="row" style="margin-top:14px"><a class="btn btn-navy" id="dl" hidden download="manee-certificate.png">' + T(['تحميل الشهادة PNG', 'Download PNG']) + '</a></div><p class="disc">' + T(['شهادة تجريبية لأغراض العرض، غير معتمدة رسميًا.', 'Pilot certificate for demonstration only — not officially accredited.']) + '</p>'
          : '<div class="row" style="margin-top:16px"><button class="btn btn-gold" data-a="quiz">' + maneeIcon('replay') + '<span>' + T(['إعادة الاختبار', 'Retake quiz']) + '</span></button><a class="btn btn-line" href="#' + tr.id + '">' + T(['مراجعة النقاط', 'Review key points']) + '</a></div>') +
        '<div class="row back-row"><a class="btn btn-navy" href="#">' + maneeIcon('arrow') + '<span>' + T(['العودة إلى الاختبارات', 'Back to all quizzes']) + '</span></a></div></div>';
    }
  }

  function startQuiz() {
    qs = shuffle(tr.q).map(function (q) { return { text: q[0], why: q[3], opts: shuffle(q[1].map(function (o, k) { return { t: o, ok: k === q[2] }; })) }; });
    qi = 0; score = 0; picked = null; certId = ''; view = 'quiz'; render();
  }

  function drawCert() {
    var cv = document.getElementById('cert'), c = cv.getContext('2d'), W = 1600, H = 1130, en = MANEE.lang === 'en';
    var F = '"IBM Plex Sans Arabic", "Segoe UI", Tahoma, sans-serif';
    var logo = new Image();
    logo.onload = function () {
      c.fillStyle = '#FBFAF6'; c.fillRect(0, 0, W, H);
      c.fillStyle = '#0A1C36'; c.fillRect(0, 0, W, 34); c.fillRect(0, H - 34, W, 34); c.fillRect(0, 0, 34, H); c.fillRect(W - 34, 0, 34, H);
      c.strokeStyle = '#C9A14A'; c.lineWidth = 3; c.strokeRect(60, 60, W - 120, H - 120); c.lineWidth = 1; c.strokeRect(74, 74, W - 148, H - 148);
      c.strokeStyle = 'rgba(42,157,143,.08)';
      for (var y = 120; y < H - 120; y += 64) for (var x = 120; x < W - 120; x += 56) { c.beginPath(); c.moveTo(x, y - 18); c.lineTo(x + 16, y - 9); c.lineTo(x + 16, y + 9); c.lineTo(x, y + 18); c.lineTo(x - 16, y + 9); c.lineTo(x - 16, y - 9); c.closePath(); c.stroke(); }
      c.drawImage(logo, W / 2 - 60, 110, 120, 140);
      c.direction = en ? 'ltr' : 'rtl'; c.textAlign = 'center';
      c.fillStyle = '#0A1C36'; c.font = '700 40px ' + F; c.fillText(en ? 'MANEEA Academy' : 'أكاديمية مَنيـع', W / 2, 300);
      c.fillStyle = '#2A9D8F'; c.font = '500 24px ' + F; c.fillText(en ? 'Digital Platform for Infection Prevention & Control' : 'المنصة الرقمية للوقاية ومكافحة العدوى', W / 2, 342);
      c.fillStyle = '#7A8A99'; c.font = '400 21px ' + F; c.fillText(en ? 'Infection Prevention & Control Department · Jeddah Regional Laboratory · Jeddah First Health Cluster' : 'قسم مكافحة العدوى · مختبر جدة الإقليمي · تجمع جدة الصحي الأول', W / 2, 380);
      c.fillStyle = '#0A1C36'; c.font = '700 76px ' + F; c.fillText(en ? 'Certificate of Completion' : 'شهادة إتمام', W / 2, 478);
      c.fillStyle = '#5A6B78'; c.font = '400 30px ' + F; c.fillText(en ? 'This certificate is presented to' : 'تُمنح هذه الشهادة إلى', W / 2, 540);
      var g = c.createLinearGradient(W / 2 - 300, 0, W / 2 + 300, 0); g.addColorStop(0, '#A9852F'); g.addColorStop(.5, '#C9A14A'); g.addColorStop(1, '#A9852F');
      c.fillStyle = g; c.font = '700 66px ' + F; c.fillText(certName, W / 2, 635);
      c.strokeStyle = '#C9A14A'; c.beginPath(); c.moveTo(W / 2 - 320, 668); c.lineTo(W / 2 + 320, 668); c.stroke();
      c.fillStyle = '#5A6B78'; c.font = '400 30px ' + F; c.fillText(en ? 'for successfully completing the training track' : 'تقديرًا لإتمام المسار التدريبي بنجاح', W / 2, 730);
      c.fillStyle = '#0A1C36'; c.font = '700 44px ' + F; c.fillText('«' + T(tr.t) + '»', W / 2, 795);
      c.fillStyle = '#2A9D8F'; c.font = '600 28px ' + F; c.fillText((en ? 'Score: ' : 'بنسبة: ') + Math.round(score / qs.length * 100) + '%', W / 2, 850);
      var d = new Date(), id = certId || (certId = 'MNA-' + d.getFullYear() + '-' + Math.random().toString(36).slice(2, 7).toUpperCase());
      // الصف السفلي: التاريخ والرقم · الختم · التوقيع (يتبادلان الجهة حسب اللغة)
      var metaX = en ? W / 2 - 430 : W / 2 + 430, sigX = en ? W / 2 + 430 : W / 2 - 430, base = 930;
      c.textAlign = 'center'; c.fillStyle = '#5A6B78'; c.font = '400 24px ' + F;
      c.fillText((en ? 'Date: ' : 'التاريخ: ') + d.toLocaleDateString(en ? 'en-GB' : 'ar-SA-u-ca-gregory-nu-latn'), metaX, base + 20);
      c.fillText((en ? 'Certificate ID: ' : 'رقم الشهادة: ') + id, metaX, base + 60);
      // الختم الذهبي
      var sx = W / 2, sy = base + 14;
      var sg = c.createLinearGradient(sx - 80, sy - 80, sx + 80, sy + 80); sg.addColorStop(0, '#F3DC9A'); sg.addColorStop(.5, '#C9A14A'); sg.addColorStop(1, '#A9852F');
      c.save();
      c.beginPath(); c.arc(sx, sy, 70, 0, Math.PI * 2); c.fillStyle = sg; c.fill();
      for (var k = 0; k < 36; k++) { var a = k * Math.PI / 18; c.beginPath(); c.arc(sx + Math.cos(a) * 63, sy + Math.sin(a) * 63, 2.2, 0, Math.PI * 2); c.fillStyle = 'rgba(10,28,54,.35)'; c.fill(); }
      c.beginPath(); c.arc(sx, sy, 54, 0, Math.PI * 2); c.fillStyle = '#0A1C36'; c.fill();
      c.beginPath(); c.arc(sx, sy, 58, 0, Math.PI * 2); c.strokeStyle = '#0A1C36'; c.lineWidth = 1.5; c.setLineDash([3, 4]); c.stroke(); c.setLineDash([]);
      c.drawImage(logo, sx - 22, sy - 36, 44, 51);
      c.fillStyle = '#E6C77A'; c.font = '700 12px ' + F; c.fillText('MANEEA', sx, sy + 32);
      c.restore();
      // التوقيع (ملف SVG بلا أبعاد؛ نرسمه بنسبته 360:160)
      if (sig && sig.complete && !sig.bad) c.drawImage(sig, sigX - 105, base - 70, 210, 93);
      c.strokeStyle = '#C9A14A'; c.lineWidth = 1; c.beginPath(); c.moveTo(sigX - 150, base + 32); c.lineTo(sigX + 150, base + 32); c.stroke();
      c.textAlign = 'center'; c.fillStyle = '#0A1C36'; c.font = '700 24px ' + F; c.fillText(en ? 'Mr. Mutlaq Al-Malki' : 'أ. مطلق المالكي', sigX, base + 64);
      c.fillStyle = '#5A6B78'; c.font = '400 20px ' + F; c.fillText(en ? 'Head of Infection Prevention & Control Department' : 'رئيس قسم مكافحة العدوى', sigX, base + 94);
      c.fillStyle = '#A9852F'; c.font = '500 18px ' + F; c.fillText(en ? 'Pilot certificate — not officially accredited' : 'شهادة تجريبية — غير معتمدة رسميًا', W / 2, 1044);
      cv.hidden = false;
      var dl = document.getElementById('dl'); dl.href = cv.toDataURL('image/png'); dl.hidden = false;
      if (prog()[tr.id].cert !== id) { save(tr.id, { cert: id }); trk('cert', { id: tr.id }); }
    };
    // الشعار + التوقيع قبل الرسم (التوقيع اختياري: إن تعذّر تحميله تُرسم الشهادة بدونه)
    var sig = new Image(), waits = 2, go = logo.onload, done = function () { if (--waits === 0) go(); };
    logo.onload = sig.onload = done; sig.onerror = function () { sig.bad = true; done(); };
    // التوقيع ملف متحرك (يُرسم تدريجيًا)؛ للشهادة نأخذ نسخة ثابتة مكتملة
    fetch('../assets/img/official/signature.svg').then(function (r) { return r.ok ? r.text() : Promise.reject(); }).then(function (s) {
      s = s.replace(/<style>[\s\S]*?<\/style>/, '<style>path{fill:none;stroke-linecap:round;stroke-linejoin:round}.w{stroke:#16266E;stroke-width:2.7}.u{stroke:url(#taper);stroke-width:1.6}.f{stroke:#16266E;stroke-width:1.3;opacity:.75}.f2{stroke:#16266E;stroke-width:.9;opacity:.5}</style>').replace('<svg ', '<svg width="360" height="160" ');
      sig.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
    }).catch(function () { sig.bad = true; done(); });
    logo.src = '../assets/img/manee-logo.svg';
  }

  app.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var a = b.dataset.a;
    if (a === 'quiz') startQuiz();
    else if (a === 'next') {
      qi++; picked = null;
      if (qi >= qs.length) {
        view = 'result'; var pct = Math.round(score / qs.length * 100), r = prog()[tr.id] || {};
        save(tr.id, { best: Math.max(pct, r.best || 0), pass: !!(r.pass || pct >= 80), last: new Date().toISOString().slice(0, 10) });
        trk('quiz', { id: tr.id, s: pct });
      }
      render();
    }
    else if (a === 'cert') {
      var nm = document.getElementById('nm'); certName = nm.value.trim();
      if (!certName) { nm.focus(); return; }
      (document.fonts && document.fonts.load ? document.fonts.load('700 40px "IBM Plex Sans Arabic"') : Promise.resolve()).then(drawCert, drawCert);
    } else if (b.classList.contains('opt') && picked === null) { picked = +b.dataset.k; if (qs[qi].opts[picked].ok) score++; render(); }
  });
  window.addEventListener('hashchange', route);
  document.addEventListener('manee:lang', function () { var c = document.getElementById('cert'), drawn = c && !c.hidden; var nm = document.getElementById('nm'); if (nm) certName = nm.value.trim(); render(); if (drawn && certName) drawCert(); });
  route();
})();
