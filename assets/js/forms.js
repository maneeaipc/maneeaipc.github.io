/* مَنيـع — محرك نماذج خفيف.
   يتحقق من الحقول، ثم يرسل الطلب إلى خادم مَنيـع (Apps Script → تبويب «الطلبات» + إشعار إلى بريد القسم)
   ويعرض ملخصًا برقم مرجعي. إن لم يكن الخادم متصلًا يبقى الملخص للنسخ فقط.
   cfg.type: inquiry | report | idea | ambassador (بدونه لا يُرسل شيء). */
window.maneeForm = function (box, cfg) {
  var T = function (p) { return MANEE.t(p); };
  var data = {}, t0 = Date.now();
  var live = function () { return !!(window.MANEE_API && cfg.type); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function field(f) {
    var lab = '<label for="f_' + f.k + '">' + T(f.l) + (f.req ? ' <i>*</i>' : '') + '</label>', v = esc(data[f.k] || ''), ctl;
    if (f.type === 'select') ctl = '<select id="f_' + f.k + '"><option value="">' + T(['اختر…', 'Choose…']) + '</option>' + f.opts.map(function (o, i) { return '<option value="' + i + '"' + (data[f.k] === String(i) ? ' selected' : '') + '>' + T(o) + '</option>'; }).join('') + '</select>';
    else if (f.type === 'textarea') ctl = '<textarea id="f_' + f.k + '" maxlength="1200">' + v + '</textarea>';
    else ctl = '<input id="f_' + f.k + '" type="' + (f.type || 'text') + '" maxlength="120" value="' + v + '">';
    return '<div class="fld' + (f.full ? ' full' : '') + '" data-k="' + f.k + '">' + lab + ctl + '</div>';
  }
  function form() {
    box.innerHTML = '<form class="fbox" novalidate>' + (cfg.title ? '<h3 style="margin:0 0 14px;color:var(--navy)">' + T(cfg.title) + '</h3>' : '') + (cfg.note ? '<p class="fwarn">' + T(cfg.note) + '</p>' : '') + '<div class="fgrid">' + cfg.fields.map(field).join('') + '</div>' +
      '<input id="f__hp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">' +
      '<div class="fnote">' + T(live() ? ['يصل طلبك إلى فريق مكافحة العدوى مباشرة، مع رقم مرجعي لمتابعته.', 'Your request goes straight to the IPC team, with a reference number to follow it up.'] : ['لا يُرسل الطلب لأي جهة حاليًا؛ يظهر لك ملخص برقم مرجعي يمكنك نسخه.', 'Nothing is sent anywhere yet; you get a summary with a reference number to copy.']) + '</div><p class="fsend" role="status" style="margin:8px 0 0;font-size:.88rem"></p>' +
      '<button class="btn btn-gold" type="submit">' + T(cfg.submit || ['إرسال الطلب', 'Submit request']) + '</button></form>';
    box.querySelector('form').addEventListener('submit', submit);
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
  function val(f, ar) { var v = data[f.k]; return f.type === 'select' && v !== '' ? (ar ? f.opts[+v][0] : T(f.opts[+v])) : v; }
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
