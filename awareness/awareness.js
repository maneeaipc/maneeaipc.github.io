/* التثقيف الصحي — سؤال ومعلومة اليوم، المقاطع، بطاقات توعوية قابلة للتحميل */
(function () {
  var T = function (p) { return MANEE.t(p); };
  var $ = function (id) { return document.getElementById(id); };
  var store = { get: function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var dayKey = today.toISOString().slice(0, 10), dayNum = Math.floor(today / 864e5);

  /* ===== سؤال اليوم ===== */
  var QS = [
    [['ما المدة الموصى بها لفرك اليدين بالمطهر الكحولي؟', 'Recommended duration for alcohol hand rub?'], [['5 ثوانٍ', '5 seconds'], ['20–30 ثانية', '20–30 seconds'], ['دقيقتان', '2 minutes']], 1, ['حتى تجف اليدان تمامًا، أي 20–30 ثانية.', 'Until hands are dry — 20–30 seconds.']],
    [['متى تُستبدل حاوية الأدوات الحادة؟', 'When is a sharps container replaced?'], [['عند امتلائها تمامًا', 'When completely full'], ['عند ¾ سعتها', 'At ¾ capacity'], ['أسبوعيًا فقط', 'Weekly only']], 1, ['الامتلاء الزائد يرفع خطر الوخز.', 'Overfilling raises the risk of injury.']],
    [['ما أول ما يُخلع من معدات الحماية؟', 'Which PPE item is removed first?'], [['الكمامة', 'Mask'], ['القفازات', 'Gloves'], ['النظارة', 'Goggles']], 1, ['القفازات هي الأكثر تلوثًا.', 'Gloves are the most contaminated.']],
    [['أي إجراء يتطلب احتياطات الانتقال الهوائي؟', 'Which condition needs airborne precautions?'], [['السل الرئوي النشط', 'Active pulmonary TB'], ['الجرح الملوث', 'Infected wound'], ['الإسهال', 'Diarrhoea']], 0, ['السل ينتقل بالهواء ويتطلب جهاز تنفس N95 وغرفة مناسبة.', 'TB is airborne and needs an N95 and a suitable room.']],
    [['ما أفضل طريقة لآداب السعال؟', 'Best cough etiquette?'], [['السعال في اليد', 'Cough into your hand'], ['السعال في منديل أو ثني المرفق', 'Into a tissue or your elbow'], ['لا حاجة لأي إجراء', 'Nothing needed']], 1, ['ثم التخلص من المنديل وتطهير اليدين.', 'Then discard the tissue and clean your hands.']],
    [['بعد التعرض لوخز إبرة، أول خطوة هي:', 'First step after a needlestick:'], [['عصر الجرح', 'Squeeze the wound'], ['غسل الموضع بالماء والصابون', 'Wash with soap and water'], ['تجاهله', 'Ignore it']], 1, ['ثم الإبلاغ فورًا للتقييم.', 'Then report immediately for assessment.']],
    [['هل تغني القفازات عن نظافة الأيدي؟', 'Do gloves replace hand hygiene?'], [['نعم', 'Yes'], ['لا', 'No'], ['أحيانًا', 'Sometimes']], 1, ['تُطهّر اليدان قبل لبس القفازات وبعد خلعها.', 'Clean hands before donning and after removing gloves.']],
    [['لماذا نلتزم بوقت التلامس للمطهر؟', 'Why respect disinfectant contact time?'], [['لتلميع السطح', 'To polish the surface'], ['ليقتل الميكروبات بفعالية', 'To kill microbes effectively'], ['لتوفير المطهر', 'To save disinfectant']], 1, ['مسح السطح قبل انتهاء وقت التلامس يقلل فعالية التطهير.', 'Wiping early reduces disinfection effectiveness.']]
  ];
  var FACTS = [
    ['نظافة الأيدي من أكثر الإجراءات فعالية في تقليل العدوى المرتبطة بالرعاية الصحية.', 'Hand hygiene is among the most effective measures against healthcare-associated infections.'],
    ['الأسطح القريبة من المريض قد تحمل الميكروبات لفترات طويلة إذا لم تُطهّر.', 'Surfaces near patients can harbour microbes for long periods if not disinfected.'],
    ['مقاومة مضادات الميكروبات تهديد عالمي، والاستخدام الرشيد للمضادات جزء من الوقاية.', 'Antimicrobial resistance is a global threat; prudent antibiotic use is part of prevention.'],
    ['التطعيم السنوي ضد الإنفلونزا يحمي العاملين ومرضاهم.', 'Annual flu vaccination protects health workers and their patients.'],
    ['حقيبة الانسكاب يجب أن تكون مكتملة ومعروفة المكان لكل العاملين في المختبر.', 'Spill kits must be complete and their location known to all lab staff.']
  ];
  var qi = dayNum % QS.length, st = store.get('manee-qod') || {};
  function renderQ() {
    var q = QS[qi], done = st.day === dayKey, picked = done ? st.pick : null;
    $('qbox').innerHTML = '<small>' + T(['سؤال اليوم', 'Question of the day']) + '</small><h3>' + T(q[0]) + '</h3><div class="qopts">' + q[1].map(function (o, k) {
      var c = done ? (k === q[2] ? ' ok' : (k === picked ? ' no' : '')) : '';
      return '<button class="qopt' + c + '" data-k="' + k + '"' + (done ? ' disabled' : '') + '>' + T(o) + '</button>';
    }).join('') + '</div>' + (done && window.maneeChar ? maneeChar(picked === q[2] ? 'bust-ipc-sign' : 'bust-idea', 'sm side') : '') + (done ? '<p class="qexp">' + (picked === q[2] ? '✓ ' : '✗ ') + T(q[3]) + ' ' + T(['عُد غدًا لسؤال جديد.', 'Come back tomorrow for a new question.']) + '</p>' : '');
    $('fact').textContent = T(FACTS[dayNum % FACTS.length]);
    $('streak').textContent = st.streak || 0;
    $('streakTxt').textContent = T(['أيام متتالية من الإجابات الصحيحة', 'day streak of correct answers']);
  }
  $('qbox').addEventListener('click', function (e) {
    var b = e.target.closest('.qopt'); if (!b || st.day === dayKey) return;
    var k = +b.dataset.k, ok = k === QS[qi][2];
    var y = new Date(today - 864e5).toISOString().slice(0, 10);
    st = { day: dayKey, pick: k, streak: ok ? ((st.lastOk === y ? st.streak || 0 : 0) + 1) : 0, lastOk: ok ? dayKey : st.lastOk };
    store.set('manee-qod', st); renderQ();
  });

  /* ===== تقويم المناسبات ===== */

  /* ===== البطاقات التوعوية ===== */
  var CARDS = [
    { k: 'hand', h: ['يداك أول خط دفاع', 'Your hands are the first line of defence'], s: ['20–30 ثانية بالمطهر الكحولي\nفي اللحظات الخمس', '20–30 seconds of alcohol rub\nat the 5 Moments'] },
    { k: 'rounds', h: ['¾ تكفي', '¾ is enough'], s: ['استبدل حاوية الأدوات الحادة\nعند ثلاثة أرباع سعتها', 'Replace the sharps container\nat three-quarters full'] },
    { k: 'gloves', h: ['القفاز ليس بديلًا', 'Gloves are not a substitute'], s: ['طهّر يديك قبل لبس القفازات\nوبعد خلعها', 'Clean your hands before donning\nand after removing gloves'] },
    { k: 'mask', h: ['اكتم السعال', 'Cover your cough'], s: ['بمنديل أو بثني المرفق\nثم طهّر يديك', 'Use a tissue or your elbow\nthen clean your hands'] }
  ];
  var logo = new Image(); logo.src = '../assets/img/manee-logo.svg';
  function drawCard(cv, c) {
    var x = cv.getContext('2d'), W = 1080, H = 1350, en = MANEE.lang === 'en', F = '"IBM Plex Sans Arabic","Segoe UI",Tahoma,sans-serif';
    var g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#183A6B'); g.addColorStop(1, '#0A1C36'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    var rg = x.createRadialGradient(W, 0, 0, W, 0, 700); rg.addColorStop(0, 'rgba(42,157,143,.35)'); rg.addColorStop(1, 'rgba(42,157,143,0)'); x.fillStyle = rg; x.fillRect(0, 0, W, H);
    x.strokeStyle = 'rgba(201,161,74,.1)'; x.lineWidth = 2;
    for (var yy = 0; yy < H + 80; yy += 96) for (var xx = (yy / 96 % 2) * 42; xx < W + 80; xx += 84) { x.beginPath(); for (var k = 0; k < 6; k++) { var a = Math.PI / 3 * k - Math.PI / 2; x[k ? 'lineTo' : 'moveTo'](xx + 46 * Math.cos(a), yy + 46 * Math.sin(a)); } x.closePath(); x.stroke(); }
    x.strokeStyle = '#C9A14A'; x.lineWidth = 3; x.strokeRect(40, 40, W - 80, H - 80);
    x.drawImage(logo, W / 2 - 70, 110, 140, 163);
    // الأيقونة
    var icon = new Image(); icon.onload = function () {
      x.save(); x.beginPath(); x.arc(W / 2, 470, 120, 0, 7); x.fillStyle = 'rgba(201,161,74,.12)'; x.fill(); x.strokeStyle = 'rgba(230,199,122,.6)'; x.lineWidth = 3; x.stroke(); x.restore();
      x.drawImage(icon, W / 2 - 80, 390, 160, 160);
      x.direction = en ? 'ltr' : 'rtl'; x.textAlign = 'center';
      x.fillStyle = '#F3DC9A'; x.font = '700 ' + (en ? 78 : 96) + 'px ' + F; x.fillText(T(c.h), W / 2, 740);
      x.fillStyle = '#E8EEF6'; x.font = '500 50px ' + F; T(c.s).split('\n').forEach(function (l, i) { x.fillText(l, W / 2, 850 + i * 72); });
      x.fillStyle = 'rgba(230,199,122,.8)'; x.fillRect(W / 2 - 60, 1030, 120, 3);
      x.fillStyle = '#7FD8C3'; x.font = '600 34px ' + F; x.fillText(en ? 'MANEEA · Infection Prevention & Control' : 'مَنيـع · قسم مكافحة العدوى', W / 2, 1130);
      x.fillStyle = 'rgba(185,198,217,.8)'; x.font = '400 26px ' + F; x.fillText(en ? 'Jeddah Regional Laboratory · pilot awareness content' : 'مختبر جدة الإقليمي · محتوى توعوي تجريبي', W / 2, 1185);
    };
    icon.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#7FD8C3" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + MANEE_ICONS[c.k].replace(/class="acc"/g, 'stroke="#E6C77A"') + '</svg>');
  }
  function renderCards() {
    $('cards').innerHTML = CARDS.map(function (c, i) { return '<div class="acard"><canvas width="1080" height="1350" data-i="' + i + '"></canvas><a class="btn btn-gold" data-dl="' + i + '" href="#" download="manee-card-' + (i + 1) + '.png">' + maneeIcon('arrow') + '<span>' + T(['تحميل PNG', 'Download PNG']) + '</span></a></div>'; }).join('');
    var go = function () { document.querySelectorAll('#cards canvas').forEach(function (cv) { drawCard(cv, CARDS[+cv.dataset.i]); }); };
    var ready = document.fonts && document.fonts.load ? document.fonts.load('700 40px "IBM Plex Sans Arabic"') : Promise.resolve();
    ready.then(function () { if (logo.complete) go(); else logo.onload = go; });
  }
  $('cards').addEventListener('click', function (e) {
    var a = e.target.closest('[data-dl]'); if (!a) return;
    a.href = document.querySelector('#cards canvas[data-i="' + a.dataset.dl + '"]').toDataURL('image/png');
  });

  /* ===== مكتبة المقاطع — قنوات رسمية تم التحقق من ناشرها ===== */
  var VIDS = [
    { id: 'Z7lg2ZmOKVA', src: 'WHO', t: ['اتحدوا من أجل السلامة: نظّفوا أيديكم', 'Unite for Safety – Clean Your Hands'], d: ['رسائل تعليمية وتوعوية ليوم نظافة الأيدي العالمي 2022.', 'Instructional messages for World Hand Hygiene Day 2022.'], tag: ['نظافة الأيدي', 'Hand hygiene'] },
    { id: 'nw9TMfqc3cE', src: 'WHO', t: ['رعاية نظيفة للجميع: الأمر بين يديك', 'Clean care for all – It’s in your hands'], d: ['حملة منظمة الصحة العالمية لنظافة الأيدي 2019.', 'WHO global hand hygiene campaign, 2019.'], tag: ['نظافة الأيدي', 'Hand hygiene'] },
    { id: 'Ca66dpjPWZc', src: 'CDC', t: ['لبس معدات الحماية بأمان (N95 والرداء)', 'How to safely put on PPE (N95 & gown)'], d: ['عرض عملي لتسلسل لبس المعدات.', 'Step-by-step donning demonstration.'], tag: ['معدات الحماية', 'PPE'] },
    { id: 'Hd4T-0Lf2fw', src: 'CDC', t: ['خلع معدات الحماية بأمان (N95 والبدلة)', 'How to safely take off PPE (N95 & coverall)'], d: ['عرض عملي لتسلسل الخلع وتجنب التلوث.', 'Step-by-step doffing without self-contamination.'], tag: ['معدات الحماية', 'PPE'] },
    { id: '2TRAVbNqE4E', src: 'ECDC', t: ['التحدي الخفي في المنشآت الصحية', 'The invisible challenge in healthcare settings'], d: ['المركز الأوروبي للوقاية من الأمراض عن العدوى والمقاومة في المستشفيات.', 'ECDC on infections and resistance in hospitals.'], tag: ['مقاومة المضادات', 'AMR'] },
    { id: 'pd7jODRf4os', src: 'WHO', t: ['ما هي مقاومة مضادات الميكروبات؟', 'What is antimicrobial resistance?'], d: ['مقطع قصير يشرح أحد أكبر التهديدات الصحية العالمية.', 'A short explainer on a top global health threat.'], tag: ['مقاومة المضادات', 'AMR'] }
  ];
  function renderVids() {
    $('vids').innerHTML = VIDS.map(function (v) {
      return '<div class="vid"><button class="vframe" data-v="' + v.id + '" aria-label="' + T(['تشغيل: ', 'Play: ']) + T(v.t) + '"><img loading="lazy" src="https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg" alt=""><span class="pl"></span></button>' +
        '<div class="vmeta"><b>' + T(v.t) + '</b><p>' + T(v.d) + '</p><span class="vsrc"><span class="' + (v.src === 'WHO' ? 'who' : '') + '">' + v.src + '</span><span>' + T(v.tag) + '</span></span></div></div>';
    }).join('');
  }
  $('vids').addEventListener('click', function (e) {
    var b = e.target.closest('.vframe'); if (!b || b.querySelector('iframe')) return;
    b.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + b.dataset.v + '?autoplay=1&rel=0&hl=' + MANEE.lang + '" title="video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
  });

  function all() { renderQ(); renderVids(); renderCards(); }
  document.addEventListener('manee:lang', all);
  all();
})();