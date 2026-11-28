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
    { ic: 'academy', t: ['التعلّم', 'Learning'], kids: [
      [['أكاديمية مَنيـع', 'MANEEA Academy'], 'academy/'],
      [['المختبر التفاعلي', 'Interactive Lab'], 'lab/'],
      [['اكتشف الخطر', 'Spot the Risk'], 'lab/spot-the-risk/'],
      [['ترتيب معدات الحماية', 'PPE Order'], 'lab/ppe-order/'],
      [['اللحظات الخمس', 'The 5 Moments'], 'lab/five-moments/'],
      [['محاكي التفشي', 'Outbreak simulator'], 'lab/outbreak/']] },
    { ic: 'book', t: ['المعرفة والمعايير', 'Knowledge & standards'], kids: [
      [['مركز المعرفة', 'Knowledge Hub'], 'knowledge/'],
      [['السلامة والأمن البيولوجي', 'Biosafety & Biosecurity'], 'biosafety/'],
      [['سباهي: سؤال وجواب', 'CBAHI: Q&A'], 'cbahi/'],
      [['سباهي: قائمة تحقق اللجان', 'CBAHI: committee checklist'], 'cbahi/#checklist'],
      [['سباهي: معايير المختبر', 'CBAHI: lab standards'], 'cbahi/#standards']] },
    { ic: 'megaphone', t: ['التوعية والمشاركة', 'Awareness & participation'], kids: [
      [['التثقيف الصحي', 'Health Education'], 'awareness/'],
      [['سفراء مكافحة العدوى', 'IPC Ambassadors'], 'ambassadors/'],
      [['الابتكار والمبادرات', 'Innovation & initiatives'], 'innovation/'],
      [['قدّم فكرتك', 'Submit an idea'], 'innovation/#form']] },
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
  var html = NAV.map(function (g, i) {
    var open = g.kids && inGroup(g) && sec !== '';
    var cur = g.href !== undefined && rel.replace(/\/$/, '') === g.href.replace(/\/$/, '');
    var head = g.href !== undefined
      ? '<a class="dn-main" href="' + B + g.href + '"' + (cur ? ' aria-current="page"' : '') + '>' + ic(g.ic) + '<span data-en="' + g.t[1] + '">' + g.t[0] + '</span></a>'
      : '<button type="button" class="dn-main dn-only" data-tg="' + i + '">' + ic(g.ic) + '<span data-en="' + g.t[1] + '">' + g.t[0] + '</span></button>';
    if (!g.kids) return '<div class="dn">' + head + '</div>';
    var kids = g.kids.map(function (k) {
      var kp = k[1], isCur = pageOf(kp) === rel && kp.indexOf('#') < 0 && kp.indexOf('?') < 0;
      return '<a href="' + B + kp + '"' + (isCur ? ' aria-current="page"' : '') + '><span data-en="' + k[0][1] + '">' + k[0][0] + '</span></a>';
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
    var t = e.target.closest('[data-tg]'); if (!t) return;
    e.preventDefault(); e.stopPropagation();
    var d = t.closest('.dn'), o = !d.classList.contains('open');
    d.classList.toggle('open', o); var b = d.querySelector('.dn-tg'); if (b) b.setAttribute('aria-expanded', o);
  });
})();
