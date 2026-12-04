/* مَنيـع — بوابة المحتوى العلمي (المرحلة الثالثة)
   السفير: مشاركة جديدة + مشاركاتي (الحالة، ملاحظات المراجع، التعديل عند الطلب).
   المراجع والمشرف: المراجعة (اعتماد ونشر / طلب تعديل / رفض / أرشفة / تعديل / السجل). المشرف: الفريق.
   الدخول برابط مؤقت يصل للبريد؛ الصلاحيات تُتحقق في الخادم (Content.gs) لا في المتصفح. */
(function () {
  var T = function (p) { return MANEE.t(p); };
  var $ = function (id) { return document.getElementById(id); };
  var app = $('portal'), API = window.MANEE_API, ENV = (window.MANEE_SITE && MANEE_SITE.env) || 'demo';
  var S = null, me = null, cache = { mine: null, all: null }, filter = 'pending';
  var TYPES = { article: ['مقال توعوي', 'Awareness article'], fact: ['معلومة علمية', 'Scientific fact'], ref: ['مرجع', 'Reference'], resource: ['مورد أو مرفق', 'Resource / attachment'], quiz: ['سؤال تعليمي', 'Learning question'] };
  var TOPICS = { hh: ['نظافة الأيدي', 'Hand hygiene'], ppe: ['معدات الحماية', 'PPE'], sharps: ['الأدوات الحادة والتعرض', 'Sharps & exposure'], waste: ['النفايات الطبية', 'Medical waste'], spill: ['الانسكابات', 'Spills'], env: ['البيئة والتطهير', 'Environment & disinfection'], lab: ['السلامة الحيوية في المختبر', 'Lab biosafety'], amr: ['مقاومة المضادات', 'AMR'], other: ['أخرى', 'Other'] };
  var ST = { pending: ['بانتظار المراجعة', 'Awaiting review'], revise: ['مطلوب تعديل', 'Changes requested'], rejected: ['مرفوض', 'Not approved'], published: ['منشور', 'Published'], archived: ['مؤرشف', 'Archived'] };
  var ROLE = { amb: ['سفير', 'Ambassador'], rev: ['مراجع', 'Reviewer'], admin: ['مشرف', 'Supervisor'] };
  var ERR = { auth: ['انتهت الجلسة، سجّل الدخول من جديد.', 'Session ended — please sign in again.'], sources: ['أضف مصدرًا علميًا موثوقًا واحدًا على الأقل.', 'Add at least one reliable scientific source.'], title: ['العنوان قصير جدًا.', 'The title is too short.'], body: ['المحتوى قصير جدًا.', 'The content is too short.'], type: ['اختر نوع المحتوى.', 'Choose a content type.'], 'file-size': ['حجم المرفق أكبر من 5MB.', 'Attachment is over 5MB.'], 'file-type': ['نوع الملف غير مدعوم (PDF، صورة، Word، PowerPoint).', 'Unsupported file type (PDF, image, Word, PowerPoint).'], file: ['أرفق ملفًا أو رابطًا للمورد.', 'Attach a file or a link.'], note: ['اكتب ملاحظة توضّح المطلوب.', 'Write a note explaining what is needed.'], self: ['لا يمكن اعتماد مشاركتك بنفسك؛ يعتمدها مراجع آخر.', 'You cannot approve your own submission.'], denied: ['ليست لديك صلاحية لهذا الإجراء.', 'You do not have permission.'], busy: ['وصلت للحد اليومي من المشاركات.', 'Daily submission limit reached.'], email: ['اكتب بريدًا صحيحًا.', 'Enter a valid email.'], expired: ['رابط الدخول منتهي أو مستخدم. اطلب رابطًا جديدًا.', 'The sign-in link expired or was used. Request a new one.'], net: ['تعذّر الاتصال بالخادم. حاول مجددًا.', 'Could not reach the server. Try again.'] };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function err(code) { return T(ERR[code] || ERR.net); }
  function call(fn) {
    var args = [].slice.call(arguments, 1);
    return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn: fn, args: args }) })
      .then(function (r) { return r.json(); }, function () { throw new Error('net'); })
      .then(function (j) {
        if (!j.ok) { if (j.error === 'auth') { signOut(true); } throw new Error(j.error || 'net'); }
        if (j.result && j.result.ok === false) throw new Error(j.result.msg || 'net');
        return j.result;
      });
  }
  function save() { try { sessionStorage.setItem('manee-ps', JSON.stringify({ s: S, me: me })); } catch (e) {} }
  function signOut(expired) {
    if (S && !expired) call('logout', S).catch(function () {});
    S = me = null; cache = { mine: null, all: null }; try { sessionStorage.removeItem('manee-ps'); } catch (e) {}
    login(expired ? err('auth') : '');
  }

  /* ===== الدخول ===== */
  function login(msg) {
    app.innerHTML = '<div class="pt-login"><span class="mi">' + maneeIcon('lock') + '</span><h2>' + T(['الدخول إلى بوابة المحتوى', 'Sign in to the content portal']) + '</h2><p>' + T(['للسفراء والمراجعين المسجّلين في فريق مَنيـع. اكتب بريدك وسيصلك رابط دخول آمن صالح 30 دقيقة — بلا كلمة مرور.', 'For ambassadors and reviewers registered on the MANEEA team. Enter your email to receive a secure sign-in link valid for 30 minutes — no password.']) + '</p>' +
      '<form id="lf"><input id="le" type="email" required autocomplete="email" placeholder="name@example.com" dir="ltr"><button class="btn btn-gold">' + T(['أرسل رابط الدخول', 'Send sign-in link']) + '</button></form><p class="pt-msg" id="lm">' + (msg || '') + '</p>' +
      '<p class="pt-note">' + T(['لست سفيرًا بعد؟ ', 'Not an ambassador yet? ']) + '<a href="../ambassadors/#form">' + T(['قدّم طلب الانضمام', 'Apply to join']) + '</a></p></div>';
    $('lf').onsubmit = function (e) {
      e.preventDefault(); var b = this.querySelector('button'); b.disabled = true; $('lm').textContent = '…';
      call('requestLogin', { email: $('le').value, lang: MANEE.lang }).then(function () {
        $('lm').innerHTML = '<b>✓</b> ' + T(['إن كان البريد مسجّلًا في الفريق فسيصلك رابط الدخول خلال دقائق. تحقّق من البريد غير الهام أيضًا.', 'If this email is on the team, a sign-in link will arrive within minutes. Check your spam folder too.']);
      }, function (x) { $('lm').textContent = err(x.message); }).then(function () { b.disabled = false; });
    };
  }

  /* ===== الإطار بعد الدخول ===== */
  function tabs() {
    var t = [['new', ['مشاركة جديدة', 'New submission']], ['mine', ['مشاركاتي', 'My submissions']]];
    if (me.role !== 'amb') t.push(['review', ['المراجعة والمحتوى', 'Review & content']]);
    if (me.role === 'admin') { t.push(['team', ['الفريق', 'Team']]); t.push(['dash', ['لوحة القياس', 'Dashboard']]); }
    return t;
  }
  function frame() {
    var cur = location.hash.slice(1), t = tabs(); if (!t.some(function (x) { return x[0] === cur; })) cur = me.role === 'amb' ? 'mine' : 'review';
    app.innerHTML = '<div class="pt-bar"><div><b>' + esc(me.name) + '</b><span class="pt-role">' + T(ROLE[me.role]) + '</span>' + (ENV === 'demo' ? '<span class="pt-env">' + T(['بيئة تجريبية', 'Demo data']) + '</span>' : '') + '</div><button class="btn btn-line" id="out">' + T(['تسجيل الخروج', 'Sign out']) + '</button></div>' +
      '<div class="pt-tabs" role="tablist">' + t.map(function (x) { return '<a href="#' + x[0] + '" role="tab"' + (x[0] === cur ? ' class="on" aria-selected="true"' : '') + '>' + T(x[1]) + '</a>'; }).join('') + '</div><div id="pv"></div>';
    $('out').onclick = function () { signOut(false); };
    ({ new: form, mine: mine, review: review, team: team, dash: dash })[cur]();
  }

  /* ===== نموذج المشاركة (جديدة أو تعديل) ===== */
  function opts(map, v) { return Object.keys(map).map(function (k) { return '<option value="' + k + '"' + (k === v ? ' selected' : '') + '>' + T(map[k]) + '</option>'; }).join(''); }
  function form(it, back) {
    it = it || {}; var edit = !!it.id, rev = me.role !== 'amb';
    $('pv').innerHTML = '<form class="pt-form" id="cf">' + (edit ? '<p class="pt-edit">' + T(['تعديل', 'Editing']) + ' <bdi dir="ltr">' + it.id + '</bdi> · ' + T(['الإصدار ', 'version ']) + (it.ver + 1) + (it.notes ? '<span class="pt-notes">' + T(['ملاحظات المراجع: ', 'Reviewer notes: ']) + esc(it.notes) + '</span>' : '') + '</p>' : '<p class="pt-hint">' + T(['تصل مشاركتك لقسم مكافحة العدوى للمراجعة العلمية، ولا تُنشر إلا بعد اعتمادها. سيصلك إشعار بالبريد بأي تحديث.', 'Your submission goes to the IPC department for scientific review and is published only once approved. You will be emailed about any update.']) + '</p>') +
      '<div class="pt-g"><label>' + T(['نوع المحتوى', 'Content type']) + '<select name="type" required><option value="">—</option>' + opts(TYPES, it.type) + '</select></label>' +
      '<label>' + T(['الموضوع', 'Topic']) + '<select name="topic">' + opts(TOPICS, it.topic || 'hh') + '</select></label></div>' +
      '<label>' + T(['العنوان', 'Title']) + '<input name="title" required maxlength="140" value="' + esc(it.title) + '"></label>' +
      '<label>' + T(['العنوان بالإنجليزية (اختياري)', 'English title (optional)']) + '<input name="titleEn" maxlength="140" dir="ltr" value="' + esc(it.titleEn) + '"></label>' +
      '<label>' + T(['ملخص في سطرين', 'Two-line summary']) + '<textarea name="summary" rows="2" maxlength="400">' + esc(it.summary) + '</textarea></label>' +
      '<label>' + T(['المحتوى', 'Content']) + '<textarea name="body" rows="7" maxlength="6000">' + esc(it.body) + '</textarea></label>' +
      '<label>' + T(['المصادر العلمية (مطلوبة: الجهة، العنوان، السنة، الصفحة إن وجدت)', 'Scientific sources (required: body, title, year, page if any)']) + '<textarea name="sources" rows="3" maxlength="1500" placeholder="WHO Guidelines on Hand Hygiene in Health Care, 2009, p. 156">' + esc(it.sources) + '</textarea></label>' +
      '<div class="pt-g"><label>' + T(['رابط (اختياري، https)', 'Link (optional, https)']) + '<input name="link" type="url" dir="ltr" value="' + esc(it.link) + '"></label>' +
      '<label>' + T(['مرفق (اختياري، حتى 5MB)', 'Attachment (optional, up to 5MB)']) + '<input name="file" type="file" accept=".pdf,.png,.jpg,.jpeg,.webp,.docx,.pptx">' + (it.file ? '<small><a href="' + esc(it.file) + '" target="_blank" rel="noopener">' + T(['المرفق الحالي', 'Current file']) + '</a></small>' : '') + '</label></div>' +
      (edit && rev ? '<div class="pt-g"><label>' + T(['موعد المراجعة القادمة', 'Next review date']) + '<input name="nextReview" type="date" value="' + esc(it.nextReview) + '"></label><label>' + T(['سبب التعديل (يُحفظ في السجل)', 'Reason for change (logged)']) + '<input name="why" maxlength="300"></label></div>' : '') +
      '<div class="row" style="justify-content:flex-start"><button class="btn btn-gold">' + T(edit ? (rev && it.status !== 'revise' ? ['حفظ التعديل', 'Save changes'] : ['إعادة الإرسال للمراجعة', 'Resubmit for review']) : ['إرسال للمراجعة', 'Submit for review']) + '</button>' + (edit ? '<button type="button" class="btn btn-line" id="cx">' + T(['إلغاء', 'Cancel']) + '</button>' : '') + '</div><p class="pt-msg" id="cm"></p></form>';
    if (edit) $('cx').onclick = back;
    $('cf').onsubmit = function (e) {
      e.preventDefault(); var f = this, b = f.querySelector('.btn-gold'), o = { env: ENV }, file = f.file.files[0];
      ['type', 'topic', 'title', 'titleEn', 'summary', 'body', 'sources', 'link'].forEach(function (k) { o[k] = f[k].value; });
      if (f.nextReview) { o.nextReview = f.nextReview.value; o.why = f.why.value; }
      if (file && file.size > 5 * 1024 * 1024) { $('cm').textContent = err('file-size'); return; }
      b.disabled = true; $('cm').textContent = T(['جارٍ الإرسال…', 'Sending…']);
      (file ? new Promise(function (ok) { var r = new FileReader(); r.onload = function () { ok({ name: file.name, type: file.type, data: String(r.result).split(',')[1] }); }; r.readAsDataURL(file); }) : Promise.resolve(null)).then(function (fd) {
        o.file = fd; return edit ? call('updateContent', S, it.id, o) : call('submitContent', S, o);
      }).then(function (r) {
        cache = { mine: null, all: null };
        if (edit) { back(); return; }
        f.reset(); $('cm').innerHTML = '<b>✓</b> ' + T(['استلمنا مشاركتك برقم ', 'Received — reference ']) + '<bdi dir="ltr">' + r.id + '</bdi>. ' + T(['تابع حالتها من «مشاركاتي».', 'Track it under “My submissions”.']);
        if (window.manee_track) manee_track('share', { k: 'content' });
      }, function (x) { $('cm').textContent = err(x.message); }).then(function () { b.disabled = false; });
    };
  }

  /* ===== بطاقة عنصر ===== */
  function card(it, mode) {
    var d = function (x) { return x ? String(x).slice(0, 10).split('-').reverse().join('/') : ''; };
    var meta = [T(TYPES[it.type] || ['', '']), T(TOPICS[it.topic] || TOPICS.other), T(['الإصدار ', 'v']) + it.ver, T(['قُدّم ', 'Submitted ']) + d(it.submitted)];
    if (mode === 'rev') meta.splice(2, 0, esc(it.name));
    if (it.published) meta.push(T(['نُشر ', 'Published ']) + d(it.published));
    if (it.nextReview && it.status === 'published') meta.push('<span class="' + (it.nextReview <= new Date().toISOString().slice(0, 10) ? 'pt-due' : '') + '">' + T(['المراجعة القادمة ', 'Next review ']) + d(it.nextReview) + '</span>');
    var acts = '';
    if (mode === 'mine' && it.status === 'revise') acts = '<button class="btn btn-gold" data-do="edit">' + T(['عدّل وأعد الإرسال', 'Edit & resubmit']) + '</button>';
    if (mode === 'rev') {
      if (it.status === 'pending' || it.status === 'revise') acts += '<button class="btn btn-gold" data-do="publish">' + T(['اعتماد ونشر', 'Approve & publish']) + '</button><button class="btn btn-line" data-do="revise">' + T(['طلب تعديل', 'Request changes']) + '</button><button class="btn btn-line pt-no" data-do="reject">' + T(['رفض', 'Reject']) + '</button>';
      if (it.status === 'published') acts += '<button class="btn btn-line" data-do="archive">' + T(['أرشفة', 'Archive']) + '</button>';
      if (it.status === 'archived') acts += '<button class="btn btn-line" data-do="restore">' + T(['إعادة نشر', 'Republish']) + '</button>';
      acts += '<button class="btn btn-line" data-do="edit">' + T(['تعديل', 'Edit']) + '</button>';
    }
    acts += '<button class="btn btn-line" data-do="log">' + T(['السجل', 'History']) + '</button>';
    return '<article class="pt-it" data-id="' + it.id + '"><div class="pt-h"><span class="pt-st st-' + it.status + '">' + T(ST[it.status]) + '</span><bdi dir="ltr" class="pt-id">' + it.id + '</bdi></div><h3>' + esc(it.title) + '</h3><p class="pt-meta">' + meta.join(' · ') + '</p>' +
      (it.notes ? '<p class="pt-notes">' + T(['ملاحظات المراجعة: ', 'Review notes: ']) + esc(it.notes) + (it.reviewer ? ' — ' + esc(it.reviewer) : '') + '</p>' : '') +
      '<details><summary>' + T(['عرض المحتوى', 'View content']) + '</summary>' + (it.summary ? '<p><b>' + esc(it.summary) + '</b></p>' : '') + '<p class="pt-body">' + esc(it.body).replace(/\n/g, '<br>') + '</p><p class="pt-src"><b>' + T(['المصادر: ', 'Sources: ']) + '</b>' + esc(it.sources).replace(/\n/g, '<br>') + '</p>' +
      (it.link ? '<p><a href="' + esc(it.link) + '" target="_blank" rel="noopener">' + T(['الرابط', 'Link']) + ' ↗</a></p>' : '') + (it.file ? '<p><a href="' + esc(it.file) + '" target="_blank" rel="noopener">' + T(['المرفق', 'Attachment']) + ' ↗</a></p>' : '') + '</details>' +
      '<div class="pt-acts">' + acts + '</div><div class="pt-x"></div></article>';
  }
  function bind(list, mode, redraw) {
    $('pv').onclick = function (e) {
      var b = e.target.closest('[data-do]'); if (!b) return;
      var el = b.closest('.pt-it'), it = list.filter(function (x) { return x.id === el.dataset.id; })[0], x = el.querySelector('.pt-x'), a = b.dataset.do;
      if (a === 'edit') return form(it, redraw);
      if (a === 'log') { x.innerHTML = '…'; call('contentLog', S, it.id).then(function (L) { x.innerHTML = '<ol class="pt-log">' + L.map(function (l) { return '<li><b>' + esc(l.a) + '</b> · <bdi dir="ltr">' + esc(l.t) + '</bdi>' + (l.by ? ' · ' + esc(l.by) : '') + (l.n ? '<br><small>' + esc(l.n) + '</small>' : '') + '</li>'; }).join('') + '</ol>'; }, function (er) { x.textContent = err(er.message); }); return; }
      var needNote = a === 'revise' || a === 'reject', dateBox = a === 'publish' || a === 'restore';
      x.innerHTML = '<div class="pt-dec">' + (dateBox ? '<label>' + T(['موعد المراجعة القادمة (افتراضيًا بعد 12 شهرًا)', 'Next review date (default: 12 months)']) + '<input type="date" id="dd-' + it.id + '" value="' + esc(it.nextReview || '') + '"></label>' : '') +
        '<label>' + T(needNote ? ['ملاحظة للمساهم (مطلوبة)', 'Note to contributor (required)'] : ['ملاحظة (اختيارية)', 'Note (optional)']) + '<textarea rows="2" id="dn-' + it.id + '"></textarea></label><div class="row" style="justify-content:flex-start"><button class="btn btn-navy" data-go="' + a + '">' + T(['تأكيد: ', 'Confirm: ']) + b.textContent + '</button></div><p class="pt-msg"></p></div>';
      x.querySelector('[data-go]').onclick = function () {
        var g = this, m = x.querySelector('.pt-msg'); g.disabled = true; m.textContent = '…';
        call('decide', S, it.id, a, $('dn-' + it.id).value, dateBox ? $('dd-' + it.id).value : '').then(function () { cache = { mine: null, all: null }; redraw(); }, function (er) { m.textContent = err(er.message); g.disabled = false; });
      };
    };
  }
  // يكتب في منطقة العرض إن كانت موجودة (قد تختفي إذا انتهت الجلسة وعادت شاشة الدخول)
  function pvMsg(m) { var e = $('pv'); if (e) e.innerHTML = '<p class="pt-msg">' + m + '</p>'; }
  function loading() { if (!$('pv')) return; $('pv').innerHTML = '<p class="pt-msg">' + T(['جارٍ التحميل…', 'Loading…']) + '</p>'; }
  function mine() {
    if (!cache.mine) { loading(); return call('myItems', S, ENV).then(function (r) { cache.mine = r; mine(); }, function (x) { pvMsg(err(x.message)); }); }
    var L = cache.mine;
    $('pv').innerHTML = L.length ? '<div class="pt-list">' + L.map(function (it) { return card(it, 'mine'); }).join('') + '</div>' : '<p class="pt-empty">' + T(['لا مشاركات بعد. ابدأ من «مشاركة جديدة».', 'No submissions yet. Start with “New submission”.']) + '</p>';
    bind(L, 'mine', mine);
  }
  function review() {
    if (!cache.all) { loading(); return call('reviewQueue', S, ENV).then(function (r) { cache.all = r; review(); }, function (x) { pvMsg(err(x.message)); }); }
    var L = cache.all, n = function (k) { return L.filter(function (x) { return x.status === k; }).length; };
    var today = new Date().toISOString().slice(0, 10), due = L.filter(function (x) { return x.status === 'published' && x.nextReview && x.nextReview <= today; });
    var F = [['pending', ST.pending], ['revise', ST.revise], ['published', ST.published], ['due', ['حان موعد مراجعته', 'Review due']], ['archived', ST.archived], ['rejected', ST.rejected], ['all', ['الكل', 'All']]];
    var shown = filter === 'all' ? L : filter === 'due' ? due : L.filter(function (x) { return x.status === filter; });
    $('pv').innerHTML = '<div class="pt-kpi"><span><b>' + n('pending') + '</b>' + T(ST.pending) + '</span><span><b>' + n('published') + '</b>' + T(ST.published) + '</span><span><b>' + due.length + '</b>' + T(['حان موعد مراجعته', 'Review due']) + '</span><span><b>' + L.length + '</b>' + T(['إجمالي المشاركات', 'Total submissions']) + '</span></div>' +
      '<div class="chipset pt-f">' + F.map(function (f) { var c = f[0] === 'all' ? L.length : f[0] === 'due' ? due.length : n(f[0]); return '<button data-f="' + f[0] + '"' + (f[0] === filter ? ' class="on"' : '') + '>' + T(f[1]) + ' (' + c + ')</button>'; }).join('') + '</div>' +
      (shown.length ? '<div class="pt-list">' + shown.map(function (it) { return card(it, 'rev'); }).join('') + '</div>' : '<p class="pt-empty">' + T(['لا عناصر هنا.', 'Nothing here.']) + '</p>');
    bind(L, 'rev', review);
    $('pv').querySelector('.pt-f').onclick = function (e) { var b = e.target.closest('[data-f]'); if (b) { filter = b.dataset.f; review(); } };
  }
  function team() {
    loading();
    call('team', S).then(function (L) {
      $('pv').innerHTML = '<form class="pt-form pt-add" id="tf"><b>' + T(['إضافة عضو أو تعديل صلاحيته', 'Add a member or change a role']) + '</b><div class="pt-g3"><input name="email" type="email" required dir="ltr" placeholder="email@example.com"><input name="name" maxlength="60" placeholder="' + T(['الاسم', 'Name']) + '"><select name="role">' + opts(ROLE, 'amb') + '</select></div><label class="pt-chk"><input type="checkbox" name="invite" checked> ' + T(['أرسل له رابط الدخول الآن', 'Email a sign-in link now']) + '</label><div class="row" style="justify-content:flex-start"><button class="btn btn-gold">' + T(['حفظ', 'Save']) + '</button></div><p class="pt-msg" id="tm"></p></form>' +
        '<table class="pt-tbl"><thead><tr><th>' + T(['الاسم', 'Name']) + '</th><th>' + T(['البريد', 'Email']) + '</th><th>' + T(['الدور', 'Role']) + '</th><th>' + T(['الحالة', 'Status']) + '</th><th></th></tr></thead><tbody>' +
        L.map(function (u) { return '<tr><td>' + esc(u.name) + '</td><td dir="ltr">' + esc(u.email) + '</td><td>' + T(ROLE[u.role] || ['—', '—']) + '</td><td>' + T(u.status === 'on' ? ['نشط', 'Active'] : ['موقوف', 'Suspended']) + '</td><td>' + (u.email === me.email ? '' : '<button class="btn btn-line" data-tg="' + esc(u.email) + '" data-r="' + u.role + '" data-n="' + esc(u.name) + '" data-s="' + u.status + '">' + T(u.status === 'on' ? ['إيقاف', 'Suspend'] : ['تفعيل', 'Activate']) + '</button>') + '</td></tr>'; }).join('') + '</tbody></table>' +
        '<p class="pt-hint">' + T(['يمكن أيضًا إدارة الفريق من تبويب «الفريق» في Google Sheets.', 'The team can also be managed from the “الفريق” tab in Google Sheets.']) + '</p>';
      $('tf').onsubmit = function (e) { e.preventDefault(); var f = this; $('tm').textContent = '…'; call('setMember', S, { email: f.email.value, name: f.name.value, role: f.role.value, invite: f.invite.checked, lang: MANEE.lang }).then(team, function (x) { $('tm').textContent = err(x.message); }); };
      $('pv').onclick = function (e) { var b = e.target.closest('[data-tg]'); if (!b) return; b.disabled = true; call('setMember', S, { email: b.dataset.tg, name: b.dataset.n, role: b.dataset.r, status: b.dataset.s === 'on' ? 'off' : 'on' }).then(team, function () { b.disabled = false; }); };
    }, function (x) { pvMsg(err(x.message)); });
  }

  /* ===== لوحة القياس (المرحلة الرابعة — للمشرف) =====
     أرقام مجمّعة فقط من الخادم (Dashboard.gs). الإحصاءات والمحتوى حسب البيئة؛ التقييمات والمشتركون والطلبات مشتركة. */
  var dbState = { days: 30, env: ENV, data: {} };
  var SECTIONS = { home: ['الرئيسية', 'Home'], academy: ['أكاديمية مَنيـع', 'MANEEA Academy'], lab: ['المختبر التفاعلي', 'Interactive lab'], 'lab/five-moments': ['لعبة اللحظات الخمس', 'Five moments game'], 'lab/ppe-order': ['لعبة ترتيب معدات الحماية', 'PPE order game'], 'lab/outbreak': ['لعبة احتواء التفشي', 'Outbreak game'], 'lab/spot-the-risk': ['لعبة اكتشف الخطر', 'Spot the risk game'], biosafety: ['السلامة والأمن البيولوجي', 'Biosafety & biosecurity'], knowledge: ['مركز السياسات والمراجع', 'Policies & references'], cbahi: ['جاهزية معايير سباهي', 'CBAHI readiness'], awareness: ['التثقيف الصحي', 'Health education'], ambassadors: ['سفراء مكافحة العدوى', 'IPC ambassadors'], innovation: ['الابتكار والمبادرات', 'Innovation'], department: ['عن القسم', 'About the department'], contact: ['تواصل معنا', 'Contact us'], portal: ['بوابة المحتوى', 'Content portal'], presentation: ['عرض المشروع', 'Project presentation'] };
  function num(n) { return Number(n || 0).toLocaleString('en-US'); }   // أرقام غربية كبقية الموقع
  function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }
  function delta(cur, prev) {
    if (!prev) return cur ? '<small class="db-d">' + T(['جديد هذه الفترة', 'new this period']) + '</small>' : '';
    var p = Math.round((cur - prev) / prev * 100), up = p >= 0;
    return '<small class="db-d ' + (up ? 'up' : 'down') + '">' + (up ? '▲ ' : '▼ ') + num(Math.abs(p)) + '% ' + T(['عن الفترة السابقة', 'vs previous period']) + '</small>';
  }
  function tile(label, value, sub) { return '<div class="db-tile"><span>' + label + '</span><b>' + value + '</b>' + (sub || '') + '</div>'; }
  function bars(list, name, empty) {
    if (!list || !list.length) return '<p class="pt-empty">' + T(empty || ['لا بيانات في هذه الفترة.', 'No data for this period.']) + '</p>';
    var max = Math.max.apply(null, list.map(function (x) { return x[1]; })) || 1;
    return '<ol class="db-bars">' + list.map(function (x) { return '<li title="' + esc(name ? name(x[0]) : x[0]) + ': ' + num(x[1]) + '"><span class="db-l">' + esc(name ? name(x[0]) : x[0]) + '</span><span class="db-t"><i style="width:' + Math.max(2, x[1] / max * 100) + '%"></i></span><b>' + num(x[1]) + '</b></li>'; }).join('') + '</ol>';
  }
  function split(parts) {
    var total = parts.reduce(function (s, p) { return s + p[1]; }, 0);
    if (!total) return '';
    return '<div class="db-split">' + parts.map(function (p, i) { return '<i class="c' + i + '" style="flex:' + p[1] + '"></i>'; }).join('') + '</div><p class="db-split-l">' + parts.map(function (p, i) { return '<span><i class="c' + i + '"></i>' + T(p[0]) + ' ' + num(pct(p[1], total)) + '%</span>'; }).join('') + '</p>';
  }
  function dayLabel(d) { var p = d.split('-'); return Number(p[2]) + '/' + Number(p[1]); }
  // أكثر من 90 يومًا: أعمدة أسبوعية (مجموع 7 أيام) بدل يومية حتى تبقى مقروءة
  function series(daily) {
    if (daily.length <= 90) return daily;
    var w = []; for (var i = 0; i < daily.length; i += 7) { var c = daily.slice(i, i + 7); w.push([c[0][0], c.reduce(function (s, d) { return s + d[1]; }, 0), c.reduce(function (s, d) { return s + d[2]; }, 0), c[c.length - 1][0]]); }
    return w;
  }
  function chart(daily) {
    var W = 720, H = 200, padB = 24, padT = 12, n = daily.length, max = Math.max.apply(null, daily.map(function (d) { return d[1]; })) || 1;
    var step = Math.pow(10, Math.floor(Math.log10(max))), top = Math.ceil(max / step) * step; if (top / step < 3) { step /= 2; top = Math.ceil(max / step) * step; } while (top / step > 4) { step *= 2; top = Math.ceil(max / step) * step; }
    var G = 44, en = MANEE.lang === 'en', x0 = en ? G : 0, bw = (W - G) / n, gap = Math.min(4, bw * 0.25), y = function (v) { return H - padB - (v / top) * (H - padB - padT); };
    var grid = '', lab = '', g = '', hit = '';
    for (var v = 0; v <= top; v += step) grid += '<line x1="' + x0 + '" x2="' + (x0 + W - G) + '" y1="' + y(v) + '" y2="' + y(v) + '"/><text x="' + (en ? G - 6 : W - G + 6) + '" y="' + (y(v) + 4) + '" text-anchor="' + (en ? 'end' : 'start') + '">' + num(v) + '</text>';
    var every = Math.ceil(n / (innerWidth < 640 ? 5 : 8));
    daily.forEach(function (d, i) {
      var x = en ? x0 + i * bw : (W - G) - (i + 1) * bw, h = Math.max(0, H - padB - y(d[1]));
      if (d[1] > 0) { var rr = Math.min(3, (bw - gap) / 2, h); g += '<path data-i="' + i + '" d="M' + (x + gap / 2) + ',' + (H - padB) + 'v' + (-(h - rr)) + 'q0,' + (-rr) + ' ' + rr + ',' + (-rr) + 'h' + Math.max(0, bw - gap - 2 * rr) + 'q' + rr + ',0 ' + rr + ',' + rr + 'v' + (h - rr) + 'z"/>'; }
      hit += '<rect x="' + x + '" y="0" width="' + bw + '" height="' + (H - padB) + '" data-i="' + i + '"/>';
      if ((i % every === 0 && n - 1 - i >= every / 2) || i === n - 1) lab += (i === n - 1 ? '<text x="' + (en ? x + bw : x) + '" y="' + (H - 6) + '" text-anchor="' + (en ? 'end' : 'start') + '">' : '<text x="' + (x + bw / 2) + '" y="' + (H - 6) + '" text-anchor="middle">') + dayLabel(d[0]) + '</text>';
    });
    return '<div class="db-chart"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + T(['زيارات الصفحات يوميًا', 'Daily page views']) + '"><g class="gr">' + grid + '</g><g class="bar">' + g + '</g><g class="ax">' + lab + '</g><g class="hit">' + hit + '</g></svg><div class="db-tip" hidden></div></div>';
  }
  function chartHover(daily) {
    var box = $('pv').querySelector('.db-chart'); if (!box) return;
    var tip = box.querySelector('.db-tip'), bars = box.querySelectorAll('.bar path');
    var show = function (r) {
      var i = Number(r.dataset.i), d = daily[i]; bars.forEach(function (b) { b.classList.toggle('on', Number(b.dataset.i) === i); });
      tip.innerHTML = '<b>' + (d[3] ? T(['أسبوع ', 'Week ']) + dayLabel(d[0]) + ' – ' + dayLabel(d[3]) : dayLabel(d[0])) + '</b>' + num(d[1]) + ' ' + T(['زيارة', 'views']) + '<br>' + num(d[2]) + ' ' + T(['نشاط تعلّم', 'learning events']);
      tip.hidden = false; var rb = r.getBoundingClientRect(), bb = box.getBoundingClientRect();
      tip.style.left = Math.min(bb.width - tip.offsetWidth, Math.max(0, rb.left - bb.left + rb.width / 2 - tip.offsetWidth / 2)) + 'px';
    };
    box.querySelectorAll('.hit rect').forEach(function (r) { r.addEventListener('mouseenter', function () { show(r); }); r.addEventListener('click', function () { show(r); }); });
    box.addEventListener('mouseleave', function () { tip.hidden = true; bars.forEach(function (b) { b.classList.remove('on'); }); });
  }
  // أسماء المقاطع من قائمة VIDS في awareness.js (نفس طريقة صفحة العرض) — لا نكرر القائمة هنا
  var VNAMES = null;
  function loadVideoNames() {
    if (VNAMES) return; VNAMES = {};
    fetch('../awareness/awareness.js').then(function (r) { return r.text(); }).then(function (s) {
      var re = /\{ id: '([^']+)'[^}]*?t: \['([^']+)', '([^']+)'\]/g, m;
      while ((m = re.exec(s))) VNAMES[m[1]] = [m[2], m[3]];
      if (location.hash === '#dash' && Object.keys(VNAMES).length) dash();
    }).catch(function () {});
  }
  function videoName(id) { return VNAMES && VNAMES[id] ? T(VNAMES[id]) : id; }
  function trackName(id) { var t = (window.ACADEMY || []).concat(window.ACADEMY_LEVELS || []).filter(function (x) { return x.id === id; })[0]; return t ? T(t.t) : id; }
  function dash() {
    if (!$('pv') || !S) return;
    var key = dbState.env + '-' + dbState.days, D = dbState.data[key];
    if (!window.ACADEMY && !dash.loading) { dash.loading = true; var sc = document.createElement('script'); sc.src = '../academy/academy-data.js'; sc.onload = sc.onerror = function () { if (location.hash === '#dash') dash(); }; document.head.appendChild(sc); }
    loadVideoNames();
    if (!D) { loading(); return call('dashboard', S, dbState.env, dbState.days).then(function (r) { dbState.data[key] = r; dash(); }, function (x) { pvMsg(err(x.message)); }); }
    var k = D.kpi, P = [[7, ['7 أيام', '7 days']], [30, ['30 يومًا', '30 days']], [90, ['90 يومًا', '90 days']], [365, ['سنة', '1 year']]];
    var d2 = function (s) { return String(s).split('-').reverse().join('/'); };
    var ctS = D.content.byStatus || {};
    $('pv').innerHTML =
      '<div class="db-ctl"><div class="chipset pt-f" data-g="days">' + P.map(function (p) { return '<button data-v="' + p[0] + '"' + (p[0] === dbState.days ? ' class="on"' : '') + '>' + T(p[1]) + '</button>'; }).join('') + '</div>' +
      '<div class="chipset pt-f" data-g="env"><button data-v="demo"' + (dbState.env === 'demo' ? ' class="on"' : '') + '>' + T(['تجريبي', 'Demo']) + '</button><button data-v="live"' + (dbState.env === 'live' ? ' class="on"' : '') + '>' + T(['فعلي', 'Live']) + '</button></div>' +
      '<div class="db-btns"><button class="btn btn-line" id="dbR">' + T(['تحديث', 'Refresh']) + '</button><button class="btn btn-gold" id="dbP">' + T(['طباعة التقرير', 'Print report']) + '</button></div></div>' +
      '<p class="db-period">' + T(['الفترة: ', 'Period: ']) + '<bdi>' + d2(D.from) + '</bdi> – <bdi>' + d2(D.to) + '</bdi> · ' + T(['البيانات: ', 'Data: ']) + T(D.env === 'live' ? ['فعلية', 'live'] : ['تجريبية', 'demo']) + ' · ' + T(['آخر تحديث ', 'updated ']) + '<bdi dir="ltr">' + esc(D.generated) + '</bdi></p>' +
      '<h2 class="db-h" data-n="1">' + T(['الوصول والاستخدام', 'Reach & usage']) + '</h2>' +
      '<div class="db-tiles">' + tile(T(['زيارات الصفحات', 'Page views']), num(k.view), delta(k.view, D.prev.view)) + tile(T(['عمليات البحث', 'Searches']), num(k.search)) + tile(T(['مرات المشاركة', 'Shares']), num(k.share)) + tile(T(['مشاهدات المقاطع', 'Video plays']), num(k.video)) + '</div>' +
      '<section class="db-card"><h3>' + T(D.daily.length > 90 ? ['زيارات الصفحات أسبوعيًا', 'Weekly page views'] : ['زيارات الصفحات يوميًا', 'Daily page views']) + '</h3>' + chart(series(D.daily)) + '</section>' +
      '<div class="db-2"><section class="db-card"><h3>' + T(['الأقسام الأكثر زيارة', 'Most visited sections']) + '</h3>' + bars(D.pages, function (s) { return SECTIONS[s] ? T(SECTIONS[s]) : s; }) + '</section>' +
      '<section class="db-card"><h3>' + T(['من أين يأتي الزوار', 'Where visitors come from']) + '</h3>' + bars(D.refs, function (r) { return r === '—' ? T(['مباشر أو رابط محفوظ', 'Direct or saved link']) : r; }) +
      '<h4>' + T(['الجهاز', 'Device']) + '</h4>' + split([[['جوال', 'Mobile'], D.dev.m], [['كمبيوتر', 'Desktop'], D.dev.d]]) +
      '<h4>' + T(['لغة التصفح', 'Language']) + '</h4>' + split([[['العربية', 'Arabic'], D.lang.ar], [['الإنجليزية', 'English'], D.lang.en]]) + '</section></div>' +
      '<h2 class="db-h" data-n="2">' + T(['التعلّم والأثر', 'Learning & impact']) + '</h2>' +
      '<div class="db-tiles">' + tile(T(['دروس بدأت', 'Lessons started']), num(k.lesson), delta(k.lesson, D.prev.lesson)) + tile(T(['اختبارات أُكملت', 'Quizzes completed']), num(k.quiz), delta(k.quiz, D.prev.quiz)) +
      tile(T(['نسبة النجاح (80% فأعلى)', 'Pass rate (80%+)']), num(pct(k.pass, k.quiz)) + '%', '<small class="db-d">' + T(['متوسط الدرجة ', 'Average score ']) + num(D.avgScore) + '%</small>') + tile(T(['شهادات صدرت', 'Certificates issued']), num(k.cert), delta(k.cert, D.prev.cert)) + '</div>' +
      '<section class="db-card"><h3>' + T(['حسب المسار التعليمي', 'By learning track']) + '</h3>' + (D.tracks.length ? '<table class="pt-tbl db-tbl"><thead><tr><th>' + T(['المسار', 'Track']) + '</th><th>' + T(['دروس', 'Lessons']) + '</th><th>' + T(['اختبارات', 'Quizzes']) + '</th><th>' + T(['ناجحون', 'Passed']) + '</th><th>' + T(['متوسط الدرجة', 'Avg score']) + '</th><th>' + T(['شهادات', 'Certificates']) + '</th></tr></thead><tbody>' +
        D.tracks.map(function (t) { return '<tr><td>' + esc(trackName(t.id)) + '</td><td>' + num(t.lesson) + '</td><td>' + num(t.quiz) + '</td><td>' + num(t.pass) + '</td><td>' + (t.quiz ? num(t.avg) + '%' : '—') + '</td><td>' + num(t.cert) + '</td></tr>'; }).join('') + '</tbody></table>' : '<p class="pt-empty">' + T(['لا بيانات في هذه الفترة.', 'No data for this period.']) + '</p>') +
      '<p class="db-note">' + T(['سؤال اليوم: ', 'Question of the day: ']) + num(k.qod) + T([' إجابة، الصحيحة منها ', ' answers, correct ']) + num(pct(k.qodOk, k.qod)) + '%</p></section>' +
      '<div class="db-2"><section class="db-card"><h3>' + T(['ما يبحث عنه الزوار', 'What visitors search for']) + '</h3>' + bars(D.terms, null, ['لا عمليات بحث في هذه الفترة.', 'No searches in this period.']) + '</section>' +
      '<section class="db-card"><h3>' + T(['المقاطع الأكثر مشاهدة', 'Most played videos']) + '</h3>' + bars(D.videos, videoName, ['لا مشاهدات في هذه الفترة.', 'No plays in this period.']) + '</section></div>' +
      '<h2 class="db-h" data-n="3">' + T(['المشاركة والتواصل', 'Engagement & contact']) + '</h2>' +
      '<div class="db-3"><section class="db-card"><h3>' + T(['التقييمات', 'Ratings']) + '</h3><p class="db-big">' + num(D.reviews.avg) + '<small>/5</small></p><p class="db-note">' + num(D.reviews.total) + T([' تقييم إجمالًا · ', ' ratings in total · ']) + num(D.reviews.period) + T([' في هذه الفترة', ' this period']) + '<br>' + num(D.reviews.pending) + T([' بانتظار الاعتماد', ' awaiting approval']) + '</p>' +
        bars([5, 4, 3, 2, 1].map(function (s) { return [s + ' ★', D.reviews.stars[s - 1]]; })) + '</section>' +
      '<section class="db-card"><h3>' + T(['المشتركون في النشرة', 'Newsletter subscribers']) + '</h3><p class="db-big">' + num(D.subs.active) + '</p><p class="db-note">' + T(['مشترك نشط · ', 'active · ']) + num(D.subs.period) + T([' جديد في هذه الفترة · ', ' new this period · ']) + num(D.subs.unsub) + T([' ألغوا الاشتراك', ' unsubscribed']) + '</p></section>' +
      '<section class="db-card"><h3>' + T(['الطلبات والبلاغات', 'Requests & reports']) + '</h3><p class="db-big">' + num(D.forms.open) + '</p><p class="db-note">' + T(['مفتوح (جديد أو قيد المتابعة) · ', 'open (new or in progress) · ']) + num(D.forms.period) + T([' وصل في هذه الفترة', ' received this period']) + '</p>' + bars(D.forms.byType, null, ['لا طلبات في هذه الفترة.', 'No requests this period.']) + '</section></div>' +
      '<h2 class="db-h" data-n="4">' + T(['المحتوى العلمي والفريق', 'Scientific content & team']) + '</h2>' +
      '<div class="db-tiles">' + tile(T(['محتوى منشور', 'Published items']), num(D.content.published)) + tile(T(['بانتظار المراجعة', 'Awaiting review']), num(ctS.pending || 0), ctS.revise ? '<small class="db-d">' + num(ctS.revise) + T([' مطلوب تعديلها', ' need changes']) + '</small>' : '') +
      tile(T(['حان موعد مراجعته (30 يومًا)', 'Review due (30 days)']), num(D.content.due)) + tile(T(['متوسط مدة القرار', 'Avg decision time']), num(D.content.avgDays) + ' ' + T(['يوم', 'days'])) + '</div>' +
      '<div class="db-2"><section class="db-card"><h3>' + T(['أكثر المساهمين', 'Top contributors']) + '</h3>' + (D.content.top.length ? '<table class="pt-tbl db-tbl"><thead><tr><th>' + T(['المساهم', 'Contributor']) + '</th><th>' + T(['مشاركات', 'Submissions']) + '</th><th>' + T(['منشورة', 'Published']) + '</th></tr></thead><tbody>' + D.content.top.map(function (c) { return '<tr><td>' + esc(c[0]) + '</td><td>' + num(c[1]) + '</td><td>' + num(c[2]) + '</td></tr>'; }).join('') + '</tbody></table>' : '<p class="pt-empty">' + T(['لا مشاركات بعد.', 'No submissions yet.']) + '</p>') +
        '<p class="db-note">' + num(D.content.period) + T([' مشاركة قُدّمت في هذه الفترة من ', ' submitted this period by ']) + num(D.content.contributors) + T([' مساهمين إجمالًا', ' contributors overall']) + '</p></section>' +
      '<section class="db-card"><h3>' + T(['المنشور حسب الموضوع', 'Published by topic']) + '</h3>' + bars(D.content.byTopic, function (t) { return T(TOPICS[t] || TOPICS.other); }, ['لا محتوى منشور بعد.', 'Nothing published yet.']) +
        '<h4>' + T(['الفريق النشط', 'Active team']) + '</h4><p class="db-note">' + num(D.team.amb) + T([' سفير · ', ' ambassadors · ']) + num(D.team.rev) + T([' مراجع · ', ' reviewers · ']) + num(D.team.admin) + T([' مشرف', ' supervisors']) + '</p></section></div>' +
      '<p class="pt-hint db-foot">' + T(['الأرقام مجمّعة بلا بيانات شخصية ولا ملفات تعريف ارتباط. الزيارات والتعلّم والمحتوى تُعرض حسب البيئة المختارة، أما التقييمات والمشتركون والطلبات فمشتركة بين البيئتين. تُحدَّث كل 5 دقائق.', 'Figures are aggregated with no personal data or cookies. Visits, learning and content follow the selected environment; ratings, subscribers and requests are shared. Refreshed every 5 minutes.']) + '</p>';
    chartHover(series(D.daily));
    $('pv').onclick = function (e) {
      var b = e.target.closest('.db-ctl [data-v]');
      if (b) { var g = b.parentNode.dataset.g; dbState[g] = g === 'days' ? Number(b.dataset.v) : b.dataset.v; dash(); return; }
      if (e.target.closest('#dbR')) { dbState.data = {}; dash(); return; }
      if (e.target.closest('#dbP')) window.print();
    };
  }

  /* ===== البدء ===== */
  function start() {
    if (!API) { app.innerHTML = '<p class="pt-msg">' + T(['الخادم غير مهيأ.', 'Server not configured.']) + '</p>'; return; }
    var k = new URLSearchParams(location.search).get('k');
    if (k) {
      history.replaceState(null, '', location.pathname + location.hash);
      app.innerHTML = '<p class="pt-msg">' + T(['جارٍ تسجيل الدخول…', 'Signing in…']) + '</p>';
      return call('startSession', k).then(function (r) { S = r.s; me = r.me; save(); frame(); }, function (x) { login(err(x.message)); });
    }
    try { var p = JSON.parse(sessionStorage.getItem('manee-ps')); if (p && p.s) { S = p.s; me = p.me; } } catch (e) {}
    if (S) frame(); else login('');
  }
  addEventListener('hashchange', function () { if (S) frame(); });
  document.addEventListener('manee:lang', function () { if (S) frame(); else login(''); });
  start();
})();
