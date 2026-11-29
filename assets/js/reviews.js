/* مَنيـع — قسم «آراؤكم تصنع الفرق»
   - يعرض فقط التقييمات المعتمدة والمصرّح بنشرها (من خادم Apps Script)، ويُخفي الشريط إذا لا يوجد شيء.
   - نموذج التقييم: الاسم اختياري، 5 نجوم، تعليق، موافقة صريحة على النشر، مع حماية من الإزعاج. */
(function () {
  var T = function (p) { return MANEE.t(p); };
  var $ = function (id) { return document.getElementById(id); };
  var API = window.MANEE_API || '';
  var COOLDOWN = 10 * 60 * 1000, LAST = 'manee-rv-last';
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  function call(fn, args) {
    return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn: fn, args: args || [] }) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (!j || !j.ok) throw new Error((j && j.error) || 'error'); return j.result; });
  }

  /* ---------- الشريط المتحرك ---------- */
  var data = null;
  function stars(n) { var s = ''; for (var i = 1; i <= 5; i++) s += '<i class="' + (i <= n ? 'on' : '') + '">★</i>'; return s; }
  function card(r) {
    return '<figure class="rv-card" dir="' + (r.lang === 'en' ? 'ltr' : 'rtl') + '"><div class="rv-stars" aria-label="' + r.stars + '/5">' + stars(r.stars) + '</div>' +
      '<blockquote>' + esc(r.text) + '</blockquote><figcaption>' + esc(r.name || T(['أحد الزوار', 'A visitor'])) + '</figcaption></figure>';
  }
  function renderStrip() {
    var wrap = $('rvStrip'), track = $('rvTrack'); if (!wrap) return;
    var items = (data && data.items) || [];
    if (!items.length) { wrap.hidden = true; return; }
    var html = items.map(card).join('');
    var moving = items.length >= 3 && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.innerHTML = moving ? html + html.replace(/<figure /g, '<figure aria-hidden="true" ') : html;
    track.classList.toggle('moving', moving);
    track.style.setProperty('--rv-dur', Math.max(24, items.length * 7) + 's');
    wrap.hidden = false;
  }
  function load() {
    if (!API) { renderStrip(); return; }
    call('getReviews').then(function (r) { data = r; renderStrip(); }).catch(function () { data = null; renderStrip(); });
  }

  /* ---------- نموذج التقييم ---------- */
  var modal = $('rvModal'), form = $('rvForm'), msg = $('rvMsg'), openedAt = 0, picked = 0;
  if (!modal || !form) { load(); return; }
  var starBtns = form.querySelectorAll('.rv-pick button');
  function paint(n) { starBtns.forEach(function (b, i) { b.classList.toggle('on', i < n); b.setAttribute('aria-checked', String(i + 1 === picked)); }); }
  starBtns.forEach(function (b, i) {
    b.addEventListener('click', function () { picked = i + 1; paint(picked); err(''); });
    b.addEventListener('mouseenter', function () { paint(i + 1); });
  });
  form.querySelector('.rv-pick').addEventListener('mouseleave', function () { paint(picked); });
  function err(t) { msg.textContent = t; msg.className = 'rv-msg' + (t ? ' bad' : ''); }
  function open() {
    form.hidden = false; $('rvDone').hidden = true; err('');
    modal.hidden = false; void modal.offsetWidth; modal.classList.add('open');
    openedAt = Date.now(); document.body.style.overflow = 'hidden';
    setTimeout(function () { starBtns[0].focus(); }, 60);
  }
  function close() { modal.classList.remove('open'); document.body.style.overflow = ''; setTimeout(function () { modal.hidden = true; }, 250); }
  $('rvOpen').addEventListener('click', open);
  modal.addEventListener('click', function (e) { if (e.target === modal || e.target.closest('[data-rv-close]')) close(); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) close(); });
  // روابط «قيّم تجربتك» (#reviews) تنزل للقسم بسلاسة
  document.querySelectorAll('a[href="#reviews"]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); $('reviews').scrollIntoView({ behavior: 'smooth', block: 'start' }); history.replaceState(null, '', '#reviews'); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = $('rvText').value.trim(), name = $('rvName').value.trim(), consent = $('rvConsent').checked;
    if (!picked) return err(T(['اختر عدد النجوم أولًا.', 'Choose a star rating first.']));
    if (text.length < 5) { $('rvText').focus(); return err(T(['اكتب تعليقًا قصيرًا (5 أحرف على الأقل).', 'Write a short comment (at least 5 characters).'])); }
    if (/https?:|www\.|\.(com|net|org|sa|me|ly|io)\b/i.test(text + ' ' + name)) return err(T(['الروابط غير مسموحة في التقييم.', 'Links are not allowed in reviews.']));
    var last = Number(store.get(LAST) || 0);
    if (Date.now() - last < COOLDOWN) return err(T(['شكرًا لك! أرسلت تقييمًا قبل قليل، يمكنك الإرسال مرة أخرى بعد دقائق.', 'Thanks! You sent a review a moment ago — please try again in a few minutes.']));
    if (!API) return err(T(['خدمة التقييم غير متصلة حاليًا. حاول لاحقًا.', 'The review service is not connected yet. Please try later.']));
    var btn = form.querySelector('[type=submit]'); btn.disabled = true; err('');
    call('submitReview', [{ stars: picked, text: text, name: name, consent: consent, lang: MANEE.lang, hp: $('rvHp').value, ms: Date.now() - openedAt }])
      .then(function (r) {
        if (r && r.ok) {
          store.set(LAST, String(Date.now()));
          if (window.manee_track) manee_track('review', { s: picked }); // يُربط التقييم بلوحة قياس الأثر (عدد النجوم فقط)
          form.reset(); picked = 0; paint(0); form.hidden = true; $('rvDone').hidden = false;
          return;
        }
        var m = r && r.msg;
        err(T(m === 'fast' ? ['يبدو أن الإرسال تم بسرعة كبيرة، حاول مرة أخرى.', 'That was very fast — please try again.'] :
          m === 'link' ? ['الروابط غير مسموحة في التقييم.', 'Links are not allowed in reviews.'] :
          m === 'busy' ? ['وصلتنا تقييمات كثيرة الآن، حاول بعد قليل.', 'We are receiving many reviews right now — please try shortly.'] :
          m === 'short' ? ['اكتب تعليقًا قصيرًا (5 أحرف على الأقل).', 'Write a short comment (at least 5 characters).'] :
          ['تعذّر الإرسال، حاول مرة أخرى.', 'Could not send — please try again.']));
      })
      .catch(function () { err(T(['تعذّر الاتصال، تحقق من الإنترنت وحاول مرة أخرى.', 'Connection failed — check your internet and try again.'])); })
      .then(function () { btn.disabled = false; });
  });

  document.addEventListener('manee:lang', renderStrip);
  load();
})();
