/* مَنيـع — افتتاح المنصة: «انتظرونا» قبل الإطلاق، ثم شريطة ومقص لمدة 4 أيام.
   ▸ حدّد موعد الإطلاق في LAUNCH (توقيت الرياض). الشريطة تظهر من LAUNCH ولمدة DAYS أيام، مرة واحدة لكل زائر.
   ▸ قبل LAUNCH تظهر شاشة «انتظرونا» بعدّ تنازلي (للزوار)، ويستطيع الفريق الدخول بإضافة ?preview=1 للرابط.
   ▸ للمعاينة في أي وقت: ?ribbon=1 للشريطة، ?teaser=1 لشاشة الانتظار.
   ▸ إذا تُرك LAUNCH فارغًا لا يظهر شيء إلا بروابط المعاينة. */
(function () {
  var LAUNCH = "2026-12-10T09:00:00+03:00";   // موعد الإطلاق: 10 ديسمبر 2026، 9 صباحًا بتوقيت الرياض
  var DAYS = 4;
  var KEY = "manee-ribbon-cut";

  // داخل العرض التقديمي للمشروع (معاينة مصغّرة) لا تظهر الشريطة ولا شاشة الانتظار
  try { if (window.self !== window.top && /[?&]embed=1/.test(location.search)) return; } catch (e) {}
  var q = location.search, me = document.currentScript, B = (me && me.src || "").replace(/assets\/js\/ribbon\.js.*$/, "");
  var IMG = B + "assets/img/launch/", LOGO = B + "assets/img/manee-logo.svg", SND = B + "assets/audio/applause.mp3";
  var forceRib = /[?&]ribbon=1/.test(q), forceTeaser = /[?&]teaser=1/.test(q), team = /[?&]preview=1/.test(q);
  // دخول الفريق قبل الافتتاح: ?preview=1 مرة واحدة يكفي على نفس الجهاز، و?preview=0 لإلغائه
  try {
    if (team) localStorage.setItem("manee-team", "1");
    if (/[?&]preview=0/.test(q)) localStorage.removeItem("manee-team");
    team = team || localStorage.getItem("manee-team") === "1";
  } catch (e) {}
  var now = Date.now(), L = LAUNCH ? Date.parse(LAUNCH) : NaN, END = L + DAYS * 864e5;
  var mode = forceTeaser ? "teaser" : forceRib ? "ribbon" : "";
  try {
    if (!mode && !isNaN(L)) {
      if (now < L && !team) mode = "teaser";
      else if (now >= L && now < END && !localStorage.getItem(KEY)) {
        var nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
        if (!(nav && nav.type === "back_forward")) mode = "ribbon";
      }
    }
  } catch (e) {}
  if (!mode) return;
  var ar = (localStorage.getItem("manee-lang") || "ar") !== "en";
  var T = function (a, e) { return ar ? a : e; };
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  var css =
    "#mnRib{position:fixed;inset:0;z-index:2147483000;overflow:hidden;font-family:'IBM Plex Sans Arabic','Segoe UI',Tahoma,sans-serif;direction:" + (ar ? "rtl" : "ltr") + "}" +
    "#mnRib .rb-bg{position:absolute;inset:0;background:radial-gradient(900px 520px at 50% 38%,#163F73 0,#0A1C36 62%,#061226 100%);transition:opacity 1.1s ease .15s}" +
    "#mnRib .rb-bg::after{content:'';position:absolute;inset:0;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='64' viewBox='0 0 56 64'%3E%3Cpath d='M28 2 54 17v30L28 62 2 47V17Z' fill='none' stroke='%23E6C77A' stroke-opacity='.07'/%3E%3C/svg%3E\")}" +
    "#mnRib.fly .rb-bg{opacity:0}" +
    "#mnRib .rb-top{position:absolute;left:0;right:0;bottom:calc(50% + 62px);text-align:center;color:#fff;padding:0 16px;transition:opacity .5s}" +
    "#mnRib .rb-top small{display:block;color:#7FD8C3;font-size:.95rem;letter-spacing:.04em;margin-bottom:8px}" +
    "#mnRib .rb-top b{display:block;font-size:clamp(1.5rem,4vw,2.3rem);line-height:1.35}" +
    "#mnRib .rb-top span{display:block;margin-top:8px;color:#E6C77A;font-size:1rem}" +
    "#mnRib.cut .rb-top{opacity:0}" +
    "#mnRib .rb-logo{position:absolute;left:50%;top:50%;height:120px;width:auto;opacity:0;transform:translate(-50%,-50%) scale(.2);pointer-events:none}" +
    "#mnRib.cut .rb-logo{opacity:1;transform:translate(-50%,-50%) scale(1.3);transition:transform .38s cubic-bezier(.2,1.7,.4,1),opacity .15s;animation:rbPulse 1s ease-in-out .4s 3}" +
    "@keyframes rbPulse{0%,100%{transform:translate(-50%,-50%) scale(1.3)}50%{transform:translate(-50%,-50%) scale(1.42)}}" +
    "#mnRib.fly .rb-logo{animation:none;transition:transform 1.3s cubic-bezier(.65,0,.3,1)}" +
    "#mnRib .rb-welcome{position:absolute;left:0;right:0;top:calc(50% + 105px);text-align:center;color:#F3DC9A;font-size:1.2rem;opacity:0;transition:opacity .5s .5s}" +
    "#mnRib.cut .rb-welcome{opacity:1}#mnRib.fly .rb-welcome{opacity:0;transition-delay:0s}" +
    "#mnRib .rb-band{position:absolute;top:50%;left:0;right:0;height:64px;margin-top:-29.5px;cursor:pointer}" +
    "#mnRib .rb-half{position:absolute;top:0;bottom:0;background:url(" + IMG + "band.webp) center/100% 100% no-repeat;transition:transform 1.4s cubic-bezier(.45,.05,.55,.95),opacity 1.4s;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 70px);mask-image:linear-gradient(90deg,transparent 0,#000 70px)}" +
    "#mnRib .rb-l{left:0;right:50%;transform:scaleX(-1)}#mnRib .rb-r{left:50%;right:0}" +
    "#mnRib.cut .rb-l{transform:translate(-8vw,70vh) rotate(-28deg) scaleX(-1);opacity:0}" +
    "#mnRib.cut .rb-r{transform:translate(8vw,70vh) rotate(28deg);opacity:0}" +
    "#mnRib .rb-bow{position:absolute;top:calc(50% - 49px);left:50%;width:285px;height:auto;margin-left:-142.5px;pointer-events:none;transition:transform 1.1s cubic-bezier(.45,.05,.55,.95),opacity 1s}" +
    "#mnRib.cut .rb-bow{transform:translateY(60vh) rotate(14deg);opacity:0}" +
    "#mnRib .rb-cut{position:absolute;top:calc(50% + 190px);left:50%;width:120px;margin:-31px 0 0 -60px;padding:0;border:0;background:none;cursor:pointer;transform:rotate(90deg);animation:rbHint 2s ease-in-out infinite}" +
    "#mnRib .rb-cut img{display:block;width:100%;height:auto;filter:drop-shadow(0 6px 10px rgba(0,0,0,.45))}" +
    "#mnRib .rb-cut:focus-visible{outline:2px solid #E6C77A;outline-offset:6px;border-radius:8px}" +
    "@keyframes rbHint{0%,100%{transform:translateY(0) rotate(90deg)}50%{transform:translateY(-8px) rotate(90deg)}}" +
    "#mnRib.snip .rb-cut{animation:rbSnip .62s cubic-bezier(.5,0,.3,1) forwards}" +
    "@keyframes rbSnip{0%{transform:translateY(0) rotate(90deg)}60%{transform:translateY(-158px) rotate(90deg)}75%{transform:translateY(-154px) rotate(90deg) scaleY(.55)}100%{transform:translateY(-158px) rotate(90deg) scaleY(1)}}" +
    "#mnRib.cut .rb-cut{animation:none;transform:translateY(-158px) rotate(90deg);opacity:0;transition:opacity .35s}" +
    "#mnRib .rb-hint{position:absolute;left:0;right:0;top:calc(50% + 250px);text-align:center;color:#B9C6D9;font-size:.85rem}#mnRib.snip .rb-hint{opacity:0}" +
    "#mnRib .rb-skip{position:absolute;top:max(14px,env(safe-area-inset-top));inset-inline-end:14px;border:1px solid rgba(230,199,122,.45);background:rgba(255,255,255,.06);color:#E6C77A;font:600 12px/1 inherit;padding:8px 14px;border-radius:999px;cursor:pointer;opacity:.85}" +
    "#mnRib .rb-skip:hover{opacity:1}#mnRib.cut .rb-skip{opacity:0;pointer-events:none}" +
    "#mnRib canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}" +
    /* شاشة «انتظرونا» */
    "#mnRib .tz{position:absolute;left:0;right:0;top:calc(50% + 80px);text-align:center;color:#fff}" +
    "#mnRib .tz-cd{display:flex;justify-content:center;gap:12px;direction:ltr}" +
    "#mnRib .tz-cd div{min-width:74px;padding:12px 8px;border-radius:16px;background:rgba(255,255,255,.06);border:1px solid rgba(230,199,122,.35)}" +
    "#mnRib .tz-cd b{display:block;font-size:1.9rem;color:#F3DC9A;line-height:1}#mnRib .tz-cd small{color:#B9C6D9;font-size:.75rem}" +
    "#mnRib .tz p{margin:16px 0 0;color:#B9C6D9;font-size:.9rem}" +
    "#mnRib.teaser .rb-band{cursor:default}" +
    "@media(max-width:560px){#mnRib .rb-logo{height:92px}#mnRib .rb-top{bottom:calc(50% + 52px)}#mnRib .rb-band{height:50px;margin-top:-23px}#mnRib .rb-bow{width:220px;margin-left:-110px;top:calc(50% - 37.5px)}#mnRib .rb-cut{width:100px;margin:-26px 0 0 -50px;top:calc(50% + 178px)}#mnRib .tz-cd div{min-width:62px}" +
    "@keyframes rbSnip{0%{transform:translateY(0) rotate(90deg)}60%{transform:translateY(-152px) rotate(90deg)}75%{transform:translateY(-148px) rotate(90deg) scaleY(.55)}100%{transform:translateY(-152px) rotate(90deg) scaleY(1)}}#mnRib.cut .rb-cut{transform:translateY(-152px) rotate(90deg)}}" +
    (still ? "#mnRib *{transition-duration:.01s!important;animation:none!important}" : "");

  function build() {
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var sp = document.getElementById("splash"); if (sp) sp.style.display = "none";
    var o = document.createElement("div"); o.id = "mnRib"; o.setAttribute("role", "dialog"); o.setAttribute("aria-label", T("افتتاح منصة مَنيع", "MANEEA launch"));
    var top = '<div class="rb-top"><small>' + T("قسم مكافحة العدوى · مختبر جدة الإقليمي", "Infection Prevention & Control · Jeddah Regional Laboratory") + '</small><b>' +
      (mode === "teaser" ? T("انتظرونا…<br>منصة مَنيـع قادمة قريبًا", "Stay tuned…<br>MANEEA is coming soon") : T("يسعدنا افتتاح منصة مَنيـع", "Welcome to the launch of MANEEA")) +
      '</b><span>' + T("المنصة الرقمية للوقاية ومكافحة العدوى", "The Digital Platform for Infection Prevention & Control") + '</span></div>';
    o.innerHTML = '<div class="rb-bg"></div>' + top +
      '<div class="rb-band" aria-hidden="true"><span class="rb-half rb-l"></span><span class="rb-half rb-r"></span></div>' +
      '<img class="rb-bow" src="' + IMG + 'bow.webp" alt="" aria-hidden="true">' +
      (mode === "teaser"
        ? '<div class="tz"><div class="tz-cd" id="tzCd"></div><p>' + T("الافتتاح الرسمي قريبًا — ترقّبوا قص الشريطة", "Official opening soon — stay tuned for the ribbon cutting") + '</p></div>'
        : '<img class="rb-logo" src="' + LOGO + '" alt="مَنيع">' +
          '<button type="button" class="rb-cut" aria-label="' + T("قص الشريطة", "Cut the ribbon") + '"><img src="' + IMG + 'scissors.webp" alt=""></button>' +
          '<div class="rb-hint">' + T("اضغط على المقص لقص الشريطة", "Tap the scissors to cut the ribbon") + '</div>' +
          '<div class="rb-welcome">' + T("أهلًا بكم في مَنيـع", "Welcome to MANEEA") + '</div>' +
          '<button type="button" class="rb-skip">' + T("تخطي", "Skip") + '</button>');
    if (mode === "teaser") o.classList.add("teaser");
    document.body.appendChild(o);
    var root = document.documentElement, ov = root.style.overflow, sg = root.style.scrollbarGutter;
    root.style.scrollbarGutter = "stable"; root.style.overflow = "hidden";
    function finish() { root.style.overflow = ov; root.style.scrollbarGutter = sg; o.remove(); st.remove(); }

    if (mode === "teaser") {
      var target = isNaN(L) ? now + 4 * 864e5 : L;
      var tick = function () {
        var d = Math.max(0, target - Date.now()), u = [[864e5, T("يوم", "days")], [36e5, T("ساعة", "hrs")], [6e4, T("دقيقة", "min")], [1e3, T("ثانية", "sec")]], r = d;
        document.getElementById("tzCd").innerHTML = u.map(function (x) { var v = Math.floor(r / x[0]); r -= v * x[0]; return "<div><b>" + String(v).padStart(2, "0") + "</b><small>" + x[1] + "</small></div>"; }).join("");
        if (d <= 0 && !forceTeaser) location.reload();
      };
      tick(); setInterval(tick, 1000);
      return;
    }
    var done = false;
    function remember() { try { localStorage.setItem(KEY, "1"); } catch (e) {} }
    function flyHome() {
      var logo = o.querySelector(".rb-logo"), t = document.querySelector(".hdr .brand img") || document.querySelector(".sub-top .brand img");
      o.classList.add("fly");
      if (logo && t && t.getBoundingClientRect().width) {
        var a = logo.getBoundingClientRect(), b = t.getBoundingClientRect(), s = b.height / logo.offsetHeight;
        logo.style.transform = "translate(" + ((b.left + b.width / 2) - (a.left + a.width / 2)) + "px," + ((b.top + b.height / 2) - (a.top + a.height / 2)) + "px) translate(-50%,-50%) scale(" + s + ")";
        setTimeout(finish, 1450);
      } else { if (logo) { logo.style.transition = "opacity .6s"; logo.style.opacity = "0"; } setTimeout(finish, 700); }
    }
    function cut() {
      if (done) return; done = true; remember(); unlockAudio();
      o.classList.add("snip");
      setTimeout(function () { o.classList.add("cut"); confetti(o); applause(); setTimeout(flyHome, still ? 300 : 3400); }, still ? 0 : 600);
    }
    o.querySelector(".rb-cut").addEventListener("click", cut);
    o.querySelector(".rb-band").addEventListener("click", cut);
    o.querySelector(".rb-skip").addEventListener("click", function () { if (done) return; done = true; remember(); o.style.transition = "opacity .4s"; o.style.opacity = "0"; setTimeout(finish, 420); });
    document.addEventListener("keydown", function k(e) { if (e.key === "Escape" && !done) { o.querySelector(".rb-skip").click(); document.removeEventListener("keydown", k); } });
  }

  function confetti(o) {
    if (still) return;
    var c = document.createElement("canvas"), x = c.getContext("2d"), dpr = Math.min(2, window.devicePixelRatio || 1);
    var W = innerWidth, H = innerHeight; c.width = W * dpr; c.height = H * dpr; x.scale(dpr, dpr); o.appendChild(c);
    var cols = ["#E6C77A", "#F3DC9A", "#7FD8C3", "#2A9D8F", "#FFFFFF", "#5FB8F5", "#C9A14A"], P = [];
    for (var i = 0; i < 180; i++) { var a = Math.random() * Math.PI * 2, v = 4 + Math.random() * 9; P.push({ x: W / 2, y: H / 2, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 6, w: 6 + Math.random() * 6, h: 8 + Math.random() * 8, r: Math.random() * 6, vr: (Math.random() - .5) * .35, c: cols[i % cols.length] }); }
    var t0 = performance.now();
    (function f(t) {
      var k = (t - t0) / 1000; x.clearRect(0, 0, W, H);
      P.forEach(function (p) { p.vy += .3; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.globalAlpha = Math.max(0, 1 - k / 2.6); x.fillStyle = p.c; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 2))); x.restore(); });
      if (k < 2.7) requestAnimationFrame(f);
    })(t0);
  }

  var CLIP = null, AUD = null;
  if (mode === "ribbon") { try { CLIP = fetch(SND).then(function (r) { return r.ok ? r.arrayBuffer() : null; }).catch(function () { return null; }); } catch (e) {} }
  function unlockAudio() { try { var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; AUD = new AC(); if (AUD.resume) AUD.resume(); } catch (e) { AUD = null; } }
  function applause() {
    var ac = AUD; if (!ac || !CLIP) return;
    CLIP.then(function (ab) {
      if (!ab) return;
      ac.decodeAudioData(ab.slice(0), function (buf) {
        var src = ac.createBufferSource(), g = ac.createGain(), t = ac.currentTime + .02, VOL = .28;
        src.buffer = buf; src.connect(g); g.connect(ac.destination);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(VOL, t + 1.1); g.gain.setValueAtTime(VOL, t + 2.6); g.gain.linearRampToValueAtTime(0, t + 3.8);
        src.start(t, .45, 4); src.stop(t + 4);
        setTimeout(function () { try { ac.close(); } catch (e) {} }, 4600);
      });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
})();
