/* مَنيـع — فوتر موحّد لكل الصفحات (مصدر واحد) */
(function () {
  var s = document.currentScript && document.currentScript.src || '';
  var B = s.replace(/assets\/js\/footer\.js.*$/, '');
  var here = location.pathname.replace(/\/index\.html$/, '/');
  var home = new URL(B).pathname === here;
  var css = document.createElement('link'); css.rel = 'stylesheet'; css.href = B + 'assets/css/footer.css'; document.head.appendChild(css);
  var ph = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5.2 3.8h3.1l1.6 4-2 1.3a11 11 0 0 0 5 5l1.3-2 4 1.6v3.1a1.8 1.8 0 0 1-1.9 1.8C9.7 18.2 5.8 14.3 5.4 7.7A1.8 1.8 0 0 1 5.2 3.8Z"/></svg>';
  var ml = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5.5" width="17" height="13" rx="2.2"/><path d="m4.5 7 7.5 6 7.5-6"/></svg>';
  var f = document.createElement('footer'); f.className = 'f-new';
  f.innerHTML =
    '<div class="wrap">' +
      '<a class="f-id" href="' + B + '"><img src="' + B + 'assets/img/manee-logo.svg" alt=""><div><b data-en="MANEEA">مَنيــع | MANEEA</b><span data-en="The Digital Platform for Infection Prevention &amp; Control">المنصة الرقمية للوقاية ومكافحة العدوى</span></div></a>' +
      '<div class="f-rule" aria-hidden="true"></div>' +
      '<nav class="f-acts" aria-label="تواصل ومشاركة">' +
        '<a class="f-act" href="' + B + 'contact/?t=report"><span data-icon="flag"></span><b data-en="Report an observation">أبلغ عن ملاحظة</b></a>' +
        '<a class="f-act" href="' + (home ? '' : B) + '#reviews"><span data-icon="star"></span><b data-en="Rate your experience">قيّم تجربتك</b></a>' +
        '<a class="f-act" href="' + B + 'innovation/#form"><span data-icon="bulb"></span><b data-en="Share your ideas">شاركنا أفكارك</b></a>' +
      '</nav>' +
      '<form class="f-sub" id="fSub" novalidate><label for="fSubE"><span data-en="Subscribe to get everything new">سجّل بريدك ليصلك كل جديد</span></label><div class="f-sub-row"><input id="fSubE" type="email" inputmode="email" autocomplete="email" maxlength="200" placeholder="name@example.com" dir="ltr"><input class="f-hp" id="fSubH" tabindex="-1" autocomplete="off" aria-hidden="true"><button type="submit"><span data-en="Subscribe">اشترك</span></button></div><p class="f-sub-msg" id="fSubM" role="status"></p></form>' +
      '<div class="contact-ic f-contact"><a class="ci-btn" data-ci="phone" href="#" data-tip-ar="اتصال هاتفي" data-tip-en="Call us">' + ph + '</a><a class="ci-btn" data-ci="mail" href="#" data-tip-ar="البريد الإلكتروني" data-tip-en="Email us">' + ml + '</a><a class="ci-btn" data-ci="wa" href="#" target="_blank" rel="noopener" data-tip-ar="واتساب" data-tip-en="WhatsApp"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 19.5l1.2-3.6A8 8 0 1 1 8.6 18.6Z"/><path d="M9.2 8.6c.2-.5.6-.6.9-.6h.5c.2 0 .4.1.5.4l.6 1.5c.1.2 0 .5-.1.6l-.5.6c.6 1.2 1.6 2.2 2.8 2.8l.6-.5c.2-.2.4-.2.6-.1l1.5.6c.3.1.4.3.4.5v.5c0 .3-.1.7-.6.9-.6.3-1.7.4-3.4-.6-1.4-.8-2.6-2-3.4-3.4-1-1.7-.9-2.8-.4-3.2Z"/></svg></a></div>' +
      '<p class="copy"><span data-en="© 2026 MANEEA. All rights reserved.">© 2026 مَنيـع. جميع الحقوق محفوظة.</span><span class="f-dot">·</span><span data-en="Concept &amp; Development: <b>Infection Prevention &amp; Control Department, Jeddah Regional Laboratory</b>">فكرة وتطوير: <b>قسم مكافحة العدوى بمختبر جدة الإقليمي</b></span></p>' +
    '</div>';
  document.body.appendChild(f);
  // الاشتراك في النشرة
  var form = f.querySelector('#fSub'), t0 = Date.now();
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var T = function (a, b) { return (window.MANEE && MANEE.lang === 'en') ? b : a; };
    var em = form.querySelector('#fSubE').value.trim(), msg = form.querySelector('#fSubM'), btn = form.querySelector('button');
    var say = function (t, ok) { msg.textContent = t; msg.className = 'f-sub-msg ' + (ok ? 'ok' : 'bad'); };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) return say(T('اكتب بريدًا إلكترونيًا صحيحًا.', 'Enter a valid email address.'));
    if (!window.MANEE_API) return say(T('خدمة الاشتراك غير متصلة حاليًا.', 'The subscription service is not connected yet.'));
    btn.disabled = true; say('');
    fetch(MANEE_API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn: 'subscribe', args: [{ email: em, lang: (window.MANEE && MANEE.lang) || 'ar', hp: form.querySelector('#fSubH').value, ms: Date.now() - t0 }] }) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var r = j && j.result;
        if (r && r.ok) { form.querySelector('#fSubE').value = ''; say(r.already ? T('أنت مشترك مسبقًا ✓', 'You are already subscribed ✓') : T('تم الاشتراك ✓ سيصلك بريد ترحيبي.', 'Subscribed ✓ A welcome email is on its way.'), true); }
        else say(T(r && r.msg === 'email' ? 'اكتب بريدًا إلكترونيًا صحيحًا.' : 'تعذّر الاشتراك، حاول مرة أخرى.', r && r.msg === 'email' ? 'Enter a valid email address.' : 'Could not subscribe, please try again.'));
      })
      .catch(function () { say(T('تعذّر الاتصال، حاول لاحقًا.', 'Connection failed, try later.')); })
      .then(function () { btn.disabled = false; });
  });
})();