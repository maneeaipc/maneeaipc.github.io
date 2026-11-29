/* مَنيـع — القائمة الجانبية الموحّدة (مصدر واحد لكل الصفحات)
   أقسام رئيسية، وكل قسم له علامة + تفتح أقسامه الفرعية. */
(function () {
  var s = document.currentScript && document.currentScript.src || '';
  var B = s.replace(/assets\/js\/nav\.js.*$/, '');
  var NAV = [
    { ic: 'home', t: ['الرئيسية', 'Home'], href: '' },
    { ic: 'shield', t: ['عن القسم', 'About the department'], href: 'department/', kids: [
      [['التعريف بالقسم', 'About the department'], 'department/#about'],
      [['الهيكل التنظيمي', 'Organisational structure'], 'department/#org'],
      [['مهامنا ومسؤولياتنا', 'Our duties & responsibilities'], 'department/#duties'],
      [['إنجازاتنا واعتماداتنا', 'Achievements & accreditations'], 'department/#achievements']] },
    { ic: 'academy', t: ['التعلّم والتطبيق', 'Learning & practice'], kids: [
      [['أكاديمية مَنيـع', 'MANEEA Academy'], 'academy/'],
      [['المختبر التفاعلي', 'Interactive Lab'], 'lab/', [
        [['اكتشف الخطر', 'Spot the Risk'], 'lab/spot-the-risk/'],
        [['ترتيب معدات الحماية', 'PPE Order'], 'lab/ppe-order/'],
        [['اللحظات الخمس', 'The 5 Moments'], 'lab/five-moments/'],
        [['محاكي التفشي', 'Outbreak simulator'], 'lab/outbreak/']]]] },
    { ic: 'book', t: ['المعرفة والممارسة', 'Knowledge & practice'], kids: [
      [['مركز السياسات والمراجع', 'Policies & References Hub'], 'knowledge/'],
      [['السلامة والأمن البيولوجي', 'Biosafety & Biosecurity'], 'biosafety/', [
        [['السلامة الحيوية', 'Biosafety'], 'biosafety/#biosafety'],
        [['الأمن البيولوجي', 'Biosecurity'], 'biosafety/#biosecurity']]],
      [['جاهزية معايير سباهي', 'CBAHI readiness'], 'cbahi/', [
        [['سؤال وجواب', 'Q&A'], 'cbahi/#qa'],
        [['قائمة تحقق اللجان', 'Committee checklist'], 'cbahi/#checklist'],
        [['معايير المختبر', 'Lab standards'], 'cbahi/#standards']]]] },
    { ic: 'megaphone', t: ['التوعية والمشاركة', 'Awareness & participation'], kids: [
      [['التثقيف الصحي', 'Health Education'], 'awareness/'],
      [['سفراء مكافحة العدوى', 'IPC Ambassadors'], 'ambassadors/'],
      [['الابتكار والمبادرات', 'Innovation & initiatives'], 'innovation/']] },
    { ic: 'mail', t: ['تواصل معنا', 'Contact us'], href: 'contact/', kids: [
      [['استفسار', 'Inquiry'], 'contact/'],
      [['الإبلاغ عن ملاحظة', 'Report an observation'], 'contact/?t=report']] }
  ];
  var here = location.pathname.replace(/index\.html$/, '');
  var base = new URL(B, location.href).pathname;
  var rel = here.indexOf(base) === 0 ? here.slice(base.length) : here;
  var sec = rel.split('/')[0] ? rel.split('/')[0] + '/' : '';
  function pageOf(h) { return h.split('#')[0].split('?')[0]; }
  function inGroup(g) { return (g.href !== undefined && pageOf(g.href).split('/')[0] + (g.href ? '/' : '') === sec) || (g.kids || []).some(function (k) { return pageOf(k[1]).split('/')[0] + '/' === sec; }); }
  var ic = function (n) { return window.maneeIcon ? maneeIcon(n) : ''; };
  var chev = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
  // قسم فرعي له أقسام تحته (مثل المختبر التفاعلي): الاسم رابط للصفحة، وعلامة (+/−) للتوسيع والطي فقط
  var pm = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path class="v" d="M12 6v12"/><path d="M6 12h12"/></svg>';
  var st = document.createElement('style');
  st.textContent = '.dn.open .dn-sub{max-height:720px}' +
    '.dn-k{position:relative}.dn-k>a{padding-inline-end:48px!important}' +
    '.dn-ktg{position:absolute;top:4px;inset-inline-end:10px;display:grid;place-items:center;width:28px;height:28px;border-radius:8px;border:1px solid rgba(230,199,122,.35);background:rgba(255,255,255,.04);color:var(--gold-2);cursor:pointer;transition:.25s}' +
    '.dn-ktg svg{width:14px;height:14px}.dn-ktg .v{transition:opacity .2s}.dn-k.open>.dn-ktg{background:var(--gold);color:var(--navy);border-color:var(--gold)}.dn-k.open>.dn-ktg .v{opacity:0}' +
    '.dn-ksub{display:flex;flex-direction:column;max-height:0;overflow:hidden;transition:max-height .35s ease}.dn-k.open>.dn-ksub{max-height:300px}' +
    '.dn-ksub a{padding-inline-start:64px!important;font-size:.88rem!important}.dn-ksub a::before{inset-inline-start:44px!important;width:5px!important;height:5px!important;background:rgba(127,216,195,.55)!important}';
  document.head.appendChild(st);
  var html = NAV.map(function (g, i) {
    var open = false;   // كل القوائم الفرعية مطوية افتراضيًا (الصفحة الحالية تبقى مميزة داخلها)
    var cur = g.href !== undefined && rel.replace(/\/$/, '') === g.href.replace(/\/$/, '');
    var head = g.href !== undefined
      ? '<a class="dn-main" href="' + B + g.href + '"' + (cur ? ' aria-current="page"' : '') + '>' + ic(g.ic) + '<span data-en="' + g.t[1] + '">' + g.t[0] + '</span></a>'
      : '<button type="button" class="dn-main dn-only" data-tg="' + i + '">' + ic(g.ic) + '<span data-en="' + g.t[1] + '">' + g.t[0] + '</span></button>';
    if (!g.kids) return '<div class="dn">' + head + '</div>';
    var link = function (k) {
      var kp = k[1], isCur = pageOf(kp) === rel && kp.indexOf('#') < 0 && kp.indexOf('?') < 0;
      return '<a href="' + B + kp + '"' + (isCur ? ' aria-current="page"' : '') + '><span data-en="' + k[0][1] + '">' + k[0][0] + '</span></a>';
    };
    var kids = g.kids.map(function (k, j) {
      if (!k[2]) return link(k);
      var kOpen = false;   // مطوي افتراضيًا
      return '<div class="dn-k' + (kOpen ? ' open' : '') + '">' + link(k) +
        '<button type="button" class="dn-ktg" data-ktg="' + i + '-' + j + '" aria-expanded="' + kOpen + '" aria-label="' + k[0][0] + '">' + pm + '</button>' +
        '<div class="dn-ksub">' + k[2].map(link).join('') + '</div></div>';
    }).join('');
    return '<div class="dn has' + (open ? ' open' : '') + '">' + head +
      '<button type="button" class="dn-tg" data-tg="' + i + '" aria-expanded="' + open + '" aria-label="' + g.t[0] + '">' + chev + '</button>' +
      '<div class="dn-sub">' + kids + '</div></div>';
  }).join('');
  var box = document.querySelector('.drawer .drawer-in'); if (!box) return;
  var x = box.querySelector('.x');
  box.innerHTML = ''; if (x) box.appendChild(x);
  box.insertAdjacentHTML('beforeend', '<nav class="dn-list" aria-label="أقسام المنصة">' + html + '</nav>');
  box.addEventListener('click', function (e) {
    var kt = e.target.closest('[data-ktg]');
    if (kt) {
      e.preventDefault(); e.stopPropagation();
      var k = kt.closest('.dn-k'), ko = !k.classList.contains('open');
      k.classList.toggle('open', ko); kt.setAttribute('aria-expanded', ko); return;
    }
    var t = e.target.closest('[data-tg]'); if (!t) return;
    e.preventDefault(); e.stopPropagation();
    var d = t.closest('.dn'), o = !d.classList.contains('open');
    d.classList.toggle('open', o); var b = d.querySelector('.dn-tg'); if (b) b.setAttribute('aria-expanded', o);
  });
})();
