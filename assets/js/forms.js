/* مَنيـع — محرك نماذج خفيف.
   يتحقق من الحقول، ثم يرسل الطلب إلى خادم مَنيـع (Apps Script → تبويب «الطلبات» + إشعار إلى بريد القسم)
   ويعرض ملخصًا برقم مرجعي. إن لم يكن الخادم متصلًا يبقى الملخص للنسخ فقط.
   cfg.type: inquiry | report | idea | ambassador (بدونه لا يُرسل شيء). */
window.maneeForm = function (box, cfg) {
  var T = function (p) { return MANEE.t(p); };
  var data = {}, t0 = Date.now();
  var live = function () { return !!(window.MANEE_API && cfg.type); };
  /* ===== تقويم منسدل لحقول التاريخ: يعرض DD/MM/YYYY ويمنع التواريخ المستقبلية ===== */
  var CAL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>';
  var pad = function (n) { return ('0' + n).slice(-2); };
  var iso = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  function dmy(s) { var p = String(s).split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : s; }
  if (!document.getElementById('dpCss')) {
    var st = document.createElement('style'); st.id = 'dpCss';
    st.textContent = '.dp{position:relative}' +
      '.dp-btn{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;min-height:48px;padding:11px 14px;border:1px solid #DCEAE4;border-radius:12px;background:var(--mint-l);color:var(--navy);font:inherit;cursor:pointer;text-align:start}' +
      '.dp-btn:hover,.dp-btn[aria-expanded=true]{border-color:var(--gold)}.dp-btn svg{width:18px;height:18px;color:var(--gold);flex:none}.dp-btn .ph{color:var(--muted)}' +
      '.dp-pop{position:absolute;z-index:30;top:calc(100% + 6px);inset-inline-start:0;width:min(320px,100%);box-sizing:border-box;padding:12px;border-radius:16px;background:#fff;border:1px solid var(--line);box-shadow:0 18px 40px -18px rgba(10,28,54,.45);animation:up .2s ease}' +
      '.dp-hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;color:var(--navy);font-weight:700}' +
      '.dp-hd button{width:32px;height:32px;border-radius:10px;border:1px solid var(--line);background:#fff;color:var(--navy);font:700 1rem/1 inherit;cursor:pointer}.dp-hd button:disabled{opacity:.35;cursor:default}' +
      '.dp-g{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;text-align:center}.dp-g small{font-size:.7rem;color:var(--muted);padding:2px 0}' +
      '.dp-g button{aspect-ratio:1;border:0;border-radius:9px;background:none;color:var(--navy);font:500 .86rem inherit;cursor:pointer}' +
      '.dp-g button:hover:not(:disabled){background:var(--mint-l)}.dp-g button.td{box-shadow:inset 0 0 0 1px var(--gold)}.dp-g button.on{background:var(--navy);color:var(--gold-2)}.dp-g button:disabled{color:#C4CDD8;cursor:default}' +
      '.dp-ft{display:flex;justify-content:space-between;margin-top:8px}.dp-ft button{border:0;background:none;color:var(--mint-d);font:600 .8rem inherit;cursor:pointer;padding:4px}';
    document.head.appendChild(st);
  }
  var MON = [['يناير', 'January'], ['فبراير', 'February'], ['مارس', 'March'], ['أبريل', 'April'], ['مايو', 'May'], ['يونيو', 'June'], ['يوليو', 'July'], ['أغسطس', 'August'], ['سبتمبر', 'September'], ['أكتوبر', 'October'], ['نوفمبر', 'November'], ['ديسمبر', 'December']];
  var WD = [['ح', 'Su'], ['ن', 'Mo'], ['ث', 'Tu'], ['ر', 'We'], ['خ', 'Th'], ['ج', 'Fr'], ['س', 'Sa']];
  function datePicker(wrap) {
    var hid = wrap.querySelector('input'), btn = wrap.querySelector('.dp-btn'), pop = wrap.querySelector('.dp-pop');
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var view = hid.value ? new Date(hid.value + 'T00:00') : new Date(today);
    function draw() {
      var y = view.getFullYear(), m = view.getMonth(), first = new Date(y, m, 1).getDay(), n = new Date(y, m + 1, 0).getDate();
      var atMax = y === today.getFullYear() && m === today.getMonth(), cells = '';
      for (var i = 0; i < first; i++) cells += '<span></span>';
      for (var d = 1; d <= n; d++) {
        var dt = new Date(y, m, d), s = iso(dt);
        cells += '<button type="button" data-d="' + s + '"' + (dt > today ? ' disabled' : '') + ' class="' + (s === iso(today) ? 'td ' : '') + (s === hid.value ? 'on' : '') + '" aria-label="' + dmy(s) + '">' + d + '</button>';
      }
      pop.innerHTML = '<div class="dp-hd"><button type="button" data-nav="-1" aria-label="' + T(['الشهر السابق', 'Previous month']) + '">' + (MANEE.lang === 'en' ? '‹' : '›') + '</button><span>' + T(MON[m]) + ' ' + y + '</span><button type="button" data-nav="1"' + (atMax ? ' disabled' : '') + ' aria-label="' + T(['الشهر التالي', 'Next month']) + '">' + (MANEE.lang === 'en' ? '›' : '‹') + '</button></div>' +
        '<div class="dp-g">' + WD.map(function (w) { return '<small>' + T(w) + '</small>'; }).join('') + cells + '</div>' +
        '<div class="dp-ft"><button type="button" data-today>' + T(['اليوم', 'Today']) + '</button><button type="button" data-clear>' + T(['مسح', 'Clear']) + '</button></div>';
    }
    function open(o) { pop.hidden = !o; btn.setAttribute('aria-expanded', o); if (o) draw(); }
    function set(s) { hid.value = s; btn.querySelector('span').className = s ? '' : 'ph'; btn.querySelector('span').textContent = s ? dmy(s) : T(['اختر التاريخ', 'Choose a date']); open(false); btn.focus(); }
    btn.addEventListener('click', function () { open(pop.hidden); });
    pop.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t || t.disabled) return;
      if (t.dataset.nav) { view = new Date(view.getFullYear(), view.getMonth() + +t.dataset.nav, 1); draw(); }
      else if (t.dataset.d) set(t.dataset.d);
      else if ('today' in t.dataset) set(iso(today));
      else if ('clear' in t.dataset) set('');
    });
    document.addEventListener('click', function (e) { if (!pop.hidden && !wrap.contains(e.target)) open(false); });
    wrap.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pop.hidden) { open(false); btn.focus(); } });
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function field(f) {
    var lab = '<label for="f_' + f.k + '">' + T(f.l) + (f.req ? ' <i>*</i>' : '') + '</label>', v = esc(data[f.k] || ''), ctl;
    if (f.type === 'date') {
      lab = '<label for="f_' + f.k + '_b">' + T(f.l) + (f.req ? ' <i>*</i>' : '') + '</label>';
      ctl = '<div class="dp"><input type="hidden" id="f_' + f.k + '" value="' + v + '"><button type="button" class="dp-btn" id="f_' + f.k + '_b" aria-haspopup="dialog" aria-expanded="false"><span class="' + (v ? '' : 'ph') + '">' + (v ? dmy(v) : T(['اختر التاريخ', 'Choose a date'])) + '</span>' + CAL + '</button><div class="dp-pop" role="dialog" hidden></div></div>';
    }
    else if (f.type === 'select') ctl = '<select id="f_' + f.k + '"><option value="">' + T(['اختر…', 'Choose…']) + '</option>' + f.opts.map(function (o, i) { return '<option value="' + i + '"' + (data[f.k] === String(i) ? ' selected' : '') + '>' + T(o) + '</option>'; }).join('') + '</select>';
    else if (f.type === 'textarea') ctl = '<textarea id="f_' + f.k + '" maxlength="1200">' + v + '</textarea>';
    else ctl = '<input id="f_' + f.k + '" type="' + (f.type || 'text') + '" maxlength="120" value="' + v + '">';
    return '<div class="fld' + (f.full ? ' full' : '') + '" data-k="' + f.k + '">' + lab + ctl + '</div>';
  }
  function form() {
    box.innerHTML = '<form class="fbox" novalidate>' + (cfg.title ? '<h3 style="margin:0 0 14px;color:var(--navy)">' + T(cfg.title) + '</h3>' : '') + (cfg.note ? '<p class="fwarn">' + T(cfg.note) + '</p>' : '') + '<div class="fgrid">' + cfg.fields.map(field).join('') + '</div>' +
      '<input id="f__hp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;width:1px;height:1px;padding:0;border:0;opacity:0;pointer-events:none;overflow:hidden;clip-path:inset(50%)">' +
      '<div class="fnote">' + T(live() ? ['يصل طلبك إلى فريق مكافحة العدوى مباشرة، مع رقم مرجعي لمتابعته.', 'Your request goes straight to the IPC team, with a reference number to follow it up.'] : ['لا يُرسل الطلب لأي جهة حاليًا؛ يظهر لك ملخص برقم مرجعي يمكنك نسخه.', 'Nothing is sent anywhere yet; you get a summary with a reference number to copy.']) + '</div><p class="fsend" role="status" style="margin:8px 0 0;font-size:.88rem"></p>' +
      '<button class="btn btn-gold" type="submit">' + T(cfg.submit || ['إرسال الطلب', 'Submit request']) + '</button></form>';
    box.querySelector('form').addEventListener('submit', submit);
    box.querySelectorAll('.dp').forEach(datePicker);
  }
  function read() { cfg.fields.forEach(function (f) { var el = box.querySelector('#f_' + f.k); if (el) data[f.k] = el.value.trim(); }); }
  function submit(e) {
    e.preventDefault(); read();
    var bad = cfg.fields.filter(function (f) { return f.req && !data[f.k]; });
    box.querySelectorAll('.fld').forEach(function (el) { el.classList.toggle('err', bad.some(function (f) { return f.k === el.dataset.k; })); });
    if (bad.length) { box.querySelector('#f_' + bad[0].k).focus(); return; }
    var ref = (cfg.prefix || 'MNE') + '-' + new Date().toISOString().slice(2, 10).replace(/-/g, '') + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
    if (!live()) return summary(ref, false);
    var btn = box.querySelector('button[type=submit]'), msg = box.querySelector('.fsend');
    var say = function (p) { msg.style.color = 'var(--bad)'; msg.textContent = T(p); btn.disabled = false; };
    btn.disabled = true; msg.style.color = 'var(--muted)'; msg.textContent = T(['جارٍ الإرسال…', 'Sending…']);
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) return say(['اكتب بريدًا إلكترونيًا صحيحًا أو اتركه فارغًا.', 'Enter a valid email or leave it empty.']);
    var rows = cfg.fields.filter(function (f) { return data[f.k] && f.k !== 'email'; }).map(function (f) { return { l: f.l[0], v: val(f, true) }; });
    fetch(MANEE_API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn: 'submitForm', args: [{ type: cfg.type, ref: ref, lang: MANEE.lang, name: data.name || '', email: data.email || '', fields: rows, hp: (box.querySelector('#f__hp') || {}).value || '', ms: Date.now() - t0 }] }) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var r = j && j.result;
        if (r && r.ok) return summary(r.ref || ref, true);
        say(r && r.msg === 'email' ? ['اكتب بريدًا إلكترونيًا صحيحًا أو اتركه فارغًا.', 'Enter a valid email or leave it empty.'] : r && r.msg === 'fast' ? ['تمهّل لحظة ثم أعد الإرسال.', 'Please wait a moment and send again.'] : ['تعذّر الإرسال، حاول مرة أخرى.', 'Could not send, please try again.']);
      })
      .catch(function () { say(['تعذّر الاتصال. حاول لاحقًا أو راسلنا عبر البريد.', 'Connection failed. Try later or email us.']); });
  }
  function val(f, ar) { var v = data[f.k]; return f.type === 'select' && v !== '' ? (ar ? f.opts[+v][0] : T(f.opts[+v])) : f.type === 'date' && v ? dmy(v) : v; }
  function summary(ref, sent) {
    var rows = cfg.fields.filter(function (f) { return data[f.k]; });
    box.innerHTML = '<div class="fsum' + (cfg.char && window.maneeChar ? ' with-char' : '') + '">' + (cfg.char && window.maneeChar ? maneeChar(cfg.char) : '') + '<div><small style="color:var(--mint-b)">' + T(sent ? ['تم إرسال طلبك ✓ — رقمك المرجعي', 'Sent ✓ — your reference number'] : ['تم تجهيز طلبك', 'Your request is ready']) + '</small><br><span class="ref">' + ref + '</span>' +
      (sent && data.email ? '<p style="margin:6px 0 0;font-size:.86rem">' + T(['أرسلنا تأكيدًا برقمك إلى بريدك.', 'A confirmation was sent to your email.']) + '</p>' : '') +
      '<dl>' + rows.map(function (f) { return '<dt>' + T(f.l) + '</dt><dd>' + esc(val(f)) + '</dd>'; }).join('') + '</dl>' +
      '<div class="row" style="justify-content:flex-start"><button class="btn btn-gold" data-copy>' + T(['نسخ الملخص', 'Copy summary']) + '</button><button class="btn btn-ghost" data-new>' + T(['طلب جديد', 'New request']) + '</button></div></div></div>';
    var text = ref + '\n' + rows.map(function (f) { return T(f.l) + ': ' + val(f); }).join('\n');
    box.querySelector('[data-copy]').addEventListener('click', function () { var b = this; try { navigator.clipboard.writeText(text).then(function () { b.textContent = T(['تم النسخ ✓', 'Copied ✓']); }); } catch (x) {} });
    box.querySelector('[data-new]').addEventListener('click', function () { data = {}; form(); });
  }
  form();
  document.addEventListener('manee:lang', function () { if (box.querySelector('form')) { read(); form(); } });
};
