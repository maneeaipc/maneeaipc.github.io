/* مَنيـع — الإطلاق والتدشين على ثلاث مراحل (كلها حسب موعد LAUNCH بتوقيت السعودية):
   ١) قبل LAUNCH: صفحة تشويقية لكل الزوار على أي رابط (بلا اسم مَنيـع ولا شعارها).
   ٢) من LAUNCH ولمدة DAYS أيام: تجربة قص الشريطة (منقولة من افتتاح Rawan Hub كما هي)، مرة واحدة لكل متصفح.
   ٣) بعدها: الموقع مباشرة.
   ▸ دخول الفريق قبل الإطلاق: ?preview=1 مرة واحدة على الجهاز (و?preview=0 لإلغائه).
   ▸ للمعاينة في أي وقت: ?teaser=1 للتشويقية، ?ribbon=1 للشريطة.
   ▸ على localhost فقط للاختبار: ?launchAt=<ISO أو ميلي ثانية> يستبدل موعد الإطلاق.
   ▸ بيانات المعاينة (العنوان والأيقونة وOpen Graph) تُبدَّل في HTML يوم الإطلاق عبر GitHub Actions (launch/restore-meta.mjs). */
(function () {
  var LAUNCH = "2026-12-10T09:00:00+03:00";   // موعد التدشين المعتمد: 10 ديسمبر 2026، 9 صباحًا بتوقيت السعودية
  var DAYS = 7;
  var KEY = "manee-ribbon-cut";

  function reveal() { try { document.body.style.visibility = "visible"; } catch (e) {} }
  // داخل العرض التقديمي للمشروع (معاينة مصغّرة) لا يظهر شيء
  try { if (window.self !== window.top && /[?&]embed=1/.test(location.search)) { reveal(); return; } } catch (e) {}
  var q = location.search, me = document.currentScript, B = (me && me.src || "").replace(/assets\/js\/ribbon\.js.*$/, "");
  var IMG = B + "assets/img/launch/", LOGO = B + "assets/img/manee-logo.svg", SND = B + "assets/audio/applause.mp3";
  var forceRib = /[?&]ribbon=1/.test(q), forceTeaser = /[?&]teaser=1/.test(q), team = /[?&]preview=1/.test(q);
  try {
    if (team) localStorage.setItem("manee-team", "1");
    if (/[?&]preview=0/.test(q)) localStorage.removeItem("manee-team");
    team = team || localStorage.getItem("manee-team") === "1";
  } catch (e) {}
  var L = Date.parse(LAUNCH);
  var test = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && /[?&]launchAt=([^&]+)/.exec(q);
  if (test) { var tv = decodeURIComponent(test[1]); L = /^\d+$/.test(tv) ? +tv : Date.parse(tv); }
  var now = Date.now(), END = L + DAYS * 864e5;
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

  // بيانات الصفحة الأصلية: إن كانت ما زالت تشويقية (قبل تحديث GitHub Actions، أو للفريق قبل الإطلاق) تُستعاد هنا
  if (mode !== "teaser") restoreMeta();
  function restoreMeta() {
    var k = document.querySelector('meta[name="manee-key"]'); if (!k) return;
    fetch(B + "launch/meta.json", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (m) {
      var html = m && m[k.content]; if (!html) return;
      var box = document.createElement("div"); box.innerHTML = html.replace(/<title>/i, '<i data-t>').replace(/<\/title>/i, "</i>");
      var t = box.querySelector("[data-t]"); if (t) document.title = t.textContent;
      var ic = box.querySelector('link[rel="icon"]'), cur = document.querySelector('link[rel="icon"]');
      if (ic && cur) cur.setAttribute("href", ic.getAttribute("href"));
    }).catch(function () {});
  }
  if (!mode) { reveal(); return; }
  var ar = (localStorage.getItem("manee-lang") || "ar") !== "en";
  var T = function (a, e) { return ar ? a : e; };
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var FONT = "font-family:'IBM Plex Sans Arabic','Segoe UI',Tahoma,sans-serif;direction:" + (ar ? "rtl" : "ltr");
  var BG = "radial-gradient(900px 560px at 50% 40%,#12436B 0,#0B2A4A 45%,#0A1C36 75%,#061226 100%)";
  var HEX = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='64' viewBox='0 0 56 64'%3E%3Cpath d='M28 2 54 17v30L28 62 2 47V17Z' fill='none' stroke='%23E6C77A' stroke-opacity='.07'/%3E%3C/svg%3E\")";

  /* ===== ١) الصفحة التشويقية ===== */
  var TEASER_CSS =
    "#mnTz{position:fixed;inset:0;z-index:2147483000;visibility:visible;overflow:auto;background:" + BG + ";color:#fff;" + FONT + "}" +
    "#mnTz::before{content:'';position:fixed;inset:0;background:" + HEX + ";pointer-events:none}" +
    "#mnTz .tz-in{position:relative;min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;padding:28px 16px;text-align:center;box-sizing:border-box}" +
    "#mnTz svg{width:min(300px,40vh,78vw);height:auto;display:block;margin-bottom:14px}" +
    "#mnTz .tz-org{color:#7FD8C3;font-size:clamp(.9rem,2.4vw,1.02rem);font-weight:600;letter-spacing:.02em;margin:0 0 10px}" +
    "#mnTz h1{margin:0 0 22px;font-size:clamp(1.9rem,6vw,3rem);font-weight:700;line-height:1.3;color:#fff}" +
    "#mnTz .tz-cd{display:flex;justify-content:center;gap:clamp(8px,2vw,14px);direction:ltr}" +
    "#mnTz .tz-cd div{min-width:clamp(64px,17vw,86px);padding:14px 8px 10px;border-radius:18px;background:linear-gradient(160deg,rgba(255,255,255,.12),rgba(255,255,255,.03));border:1px solid rgba(230,199,122,.38);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 14px 30px -18px rgba(0,0,0,.7);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}" +
    "#mnTz .tz-cd b{display:block;font-size:clamp(1.7rem,5vw,2.3rem);line-height:1;font-weight:700;background:linear-gradient(180deg,#FFF1C4,#E6C77A 55%,#B8913F);-webkit-background-clip:text;background-clip:text;color:transparent;font-variant-numeric:tabular-nums}" +
    "#mnTz .tz-cd small{display:block;margin-top:6px;color:#B9C6D9;font-size:.74rem}" +
    "#mnTz .tz-cta{margin:22px 0 0;color:#F3DC9A;font-size:clamp(1rem,2.8vw,1.15rem);font-weight:600}" +
    "#mnTz .orbit{transform-box:view-box;transform-origin:200px 200px;animation:tzSpin linear infinite}" +
    "@keyframes tzSpin{to{transform:rotate(360deg)}}" +
    (still ? "#mnTz .orbit{animation:none}" : "");

  // الدرع بإطار ذهبي مزدوج وعلامة استفهام، وحلقات بأقواس ذهبية وفيروزية، ونقاط تدور (الحركة الوحيدة)
  var TEASER_SVG =
    '<svg viewBox="0 0 400 400" aria-hidden="true">' +
    '<defs>' +
    '<linearGradient id="tzMetal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF1C4"/><stop offset=".22" stop-color="#E6C77A"/><stop offset=".45" stop-color="#A9802F"/><stop offset=".62" stop-color="#F3DC9A"/><stop offset=".82" stop-color="#C9A14A"/><stop offset="1" stop-color="#7E5E1E"/></linearGradient>' +
    '<linearGradient id="tzIn" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3DC9A"/><stop offset=".5" stop-color="#B8913F"/><stop offset="1" stop-color="#E6C77A"/></linearGradient>' +
    '<linearGradient id="tzNavy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16396B"/><stop offset="1" stop-color="#081830"/></linearGradient>' +
    '<linearGradient id="tzQ" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF1C4"/><stop offset=".55" stop-color="#E6C77A"/><stop offset="1" stop-color="#B8913F"/></linearGradient>' +
    '<radialGradient id="tzGlow"><stop offset="0" stop-color="#7FD8C3" stop-opacity=".2"/><stop offset=".55" stop-color="#1F6FB2" stop-opacity=".1"/><stop offset="1" stop-color="#1F6FB2" stop-opacity="0"/></radialGradient>' +
    '</defs>' +
    '<circle cx="200" cy="200" r="150" fill="url(#tzGlow)"/>' +
    '<circle cx="200" cy="200" r="182" fill="none" stroke="#E6C77A" stroke-opacity=".14"/>' +
    '<circle cx="200" cy="200" r="152" fill="none" stroke="#E6C77A" stroke-opacity=".3"/>' +
    '<circle cx="200" cy="200" r="124" fill="none" stroke="#7FD8C3" stroke-opacity=".35" stroke-dasharray="3 6"/>' +
    // أقواس قصيرة ثابتة على المسارات
    '<circle cx="200" cy="200" r="152" fill="none" stroke="#E6C77A" stroke-width="3" stroke-linecap="round" stroke-dasharray="46 432" transform="rotate(-62 200 200)"/>' +
    '<circle cx="200" cy="200" r="152" fill="none" stroke="#E6C77A" stroke-width="3" stroke-linecap="round" stroke-dasharray="30 448" transform="rotate(128 200 200)"/>' +
    '<circle cx="200" cy="200" r="124" fill="none" stroke="#7FD8C3" stroke-width="3" stroke-linecap="round" stroke-dasharray="38 742" transform="rotate(22 200 200)"/>' +
    '<circle cx="200" cy="200" r="182" fill="none" stroke="#7FD8C3" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="40 1104" transform="rotate(196 200 200)"/>' +
    '<circle cx="200" cy="200" r="182" fill="none" stroke="#E6C77A" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="24 1120" transform="rotate(300 200 200)"/>' +
    // الدرع: إطار خارجي معدني + إطار داخلي
    '<g transform="translate(131 119.5) scale(1.15)">' +
    '<path d="M60 6 108 22v42c0 34-22 58-48 70C34 122 12 98 12 64V22Z" fill="url(#tzNavy)" stroke="url(#tzMetal)" stroke-width="4.5" stroke-linejoin="round"/>' +
    '<path d="M60 14.5 100.5 28v36c0 28.5-18.5 49.5-40.5 60.5C38 113.5 19.5 92.5 19.5 64V28Z" fill="none" stroke="url(#tzIn)" stroke-width="1.8" stroke-linejoin="round"/>' +
    '<text x="60" y="88" text-anchor="middle" font-family="\'IBM Plex Sans Arabic\',\'Segoe UI\',Tahoma,sans-serif" font-weight="700" font-size="62" fill="url(#tzQ)">' + T("؟", "?") + '</text>' +
    '</g>' +
    // النقاط الدوارة
    '<g class="orbit" style="animation-duration:40s"><circle cx="200" cy="48" r="5.5" fill="#F3DC9A"/><circle cx="200" cy="48" r="11" fill="#E6C77A" opacity=".18"/></g>' +
    '<g class="orbit" style="animation-duration:28s;animation-direction:reverse"><circle cx="200" cy="76" r="4.6" fill="#7FD8C3"/><circle cx="200" cy="76" r="10" fill="#7FD8C3" opacity=".18"/></g>' +
    '<g class="orbit" style="animation-duration:55s"><circle cx="18" cy="200" r="4.6" fill="#B0172E"/><circle cx="18" cy="200" r="10" fill="#C2203A" opacity=".22"/></g>' +
    '<g class="orbit" style="animation-duration:34s;animation-direction:reverse"><circle cx="352" cy="200" r="3.4" fill="#E6C77A"/></g>' +
    '<g class="orbit" style="animation-duration:46s"><circle cx="112" cy="312" r="3.2" fill="#7FD8C3"/></g>' +
    '</svg>';

  function teaser() {
    var st = document.createElement("style"); st.textContent = TEASER_CSS; document.head.appendChild(st);
    var sp = document.getElementById("splash"); if (sp) sp.style.display = "none";
    document.title = T("للوقاية أفقٌ جديد", "A new horizon for prevention");
    var o = document.createElement("div"); o.id = "mnTz"; o.setAttribute("role", "dialog"); o.setAttribute("aria-label", T("للوقاية أفقٌ جديد", "A new horizon for prevention"));
    o.innerHTML = '<div class="tz-in">' + TEASER_SVG +
      '<p class="tz-org">' + T("قسم مكافحة العدوى · مختبر جدة الإقليمي", "Infection Control Department · Jeddah Regional Laboratory") + '</p>' +
      '<h1>' + T("للوقاية أفقٌ جديد", "A new horizon for prevention") + '</h1>' +
      '<div class="tz-cd" id="tzCd" role="timer"></div>' +
      '<p class="tz-cta">' + T("كونوا جزءًا من البداية", "Be part of the beginning") + '</p></div>';
    document.body.appendChild(o);
    document.documentElement.style.overflow = "hidden";
    var tick = function () {
      var d = Math.max(0, L - Date.now()), u = [[864e5, T("يوم", "days")], [36e5, T("ساعة", "hrs")], [6e4, T("دقيقة", "min")], [1e3, T("ثانية", "sec")]], r = d;
      document.getElementById("tzCd").innerHTML = u.map(function (x) { var v = Math.floor(r / x[0]); r -= v * x[0]; return "<div><b>" + String(v).padStart(2, "0") + "</b><small>" + x[1] + "</small></div>"; }).join("");
      if (d <= 0 && !forceTeaser) { clearInterval(iv); location.reload(); }   // انتهى العد: تبدأ تجربة التدشين تلقائيًا
    };
    var iv = setInterval(tick, 1000); tick();
  }

  /* ===== ٢) تجربة التدشين: افتتاح Rawan Hub كما هو (ribbon.js الأصلي)، بخلفية مَنيـع وشعارها ونصوصها ===== */
  var css =
    "#mnRib{position:fixed;inset:0;z-index:2147483000;overflow:hidden;visibility:visible;" + FONT + "}" +
    "#mnRib .rb-bg{position:absolute;inset:0;background:" + BG + ";transition:opacity 1.1s ease .15s}" +
    "#mnRib .rb-bg::after{content:'';position:absolute;inset:0;background:" + HEX + "}" +
    "#mnRib.fly .rb-bg{opacity:0}" +
    /* نصوص ما قبل القص فوق الشريطة */
    "#mnRib .rb-top{position:absolute;left:0;right:0;bottom:calc(50% + 70px);text-align:center;color:#fff;padding:0 16px;transition:opacity .5s}" +
    "#mnRib .rb-top small{display:block;color:#7FD8C3;font-size:clamp(.85rem,2.3vw,1rem);font-weight:600;letter-spacing:.02em;margin-bottom:14px}" +
    "#mnRib .rb-top b{display:block;font-size:clamp(1.6rem,4.6vw,2.5rem);font-weight:700;line-height:1.3}" +
    "#mnRib .rb-top span{display:block;margin-top:8px;color:#D7E4F2;font-size:clamp(1rem,2.8vw,1.25rem);line-height:1.6}" +
    "#mnRib .rb-top i{display:block;margin-top:12px;font-style:normal;color:#F3DC9A;font-weight:600;font-size:clamp(.95rem,2.6vw,1.1rem)}" +
    "#mnRib.cut .rb-top{opacity:0}" +
    /* الشعار (بحلقاته ونقاطه الدوارة) مخفي حتى القص، ثم يظهر وينبض ويندمج مع شعار الموقع */
    "#mnRib .rb-logo{position:absolute;left:50%;top:50%;width:220px;height:220px;opacity:0;transform:translate(-50%,-50%) scale(.2);transform-origin:50% 50%;pointer-events:none}" +
    "#mnRib .rb-logo img{position:absolute;left:50%;top:50%;width:52%;height:auto;transform:translate(-50%,-50%);filter:drop-shadow(0 18px 26px rgba(0,0,0,.45))}" +
    "#mnRib .rb-logo .orb{position:absolute;inset:6%;border-radius:50%;border:1px solid rgba(230,199,122,.3);animation:rbSpin 40s linear infinite;transition:opacity .6s}" +
    "#mnRib .rb-logo .orb.o2{inset:18%;border-style:dashed;border-color:rgba(127,216,195,.4);animation-duration:28s;animation-direction:reverse}" +
    "#mnRib .rb-logo .orb::before{content:'';position:absolute;top:-5px;left:50%;width:10px;height:10px;border-radius:50%;background:#E6C77A;box-shadow:0 0 18px #C9A14A}" +
    "#mnRib .rb-logo .orb.o2::before{background:#7FD8C3;box-shadow:0 0 18px #7FD8C3}" +
    "#mnRib .rb-logo::before{content:'';position:absolute;inset:16%;border-radius:50%;background:radial-gradient(circle,rgba(127,216,195,.22) 0,rgba(31,111,178,.12) 50%,transparent 72%);transition:opacity .6s}" +
    "@keyframes rbSpin{to{transform:rotate(360deg)}}" +
    /* بعد القص: الشعار أعلى قليلًا، وتحته الاسم ثم العبارة ثم اسم القسم والمختبر */
    "#mnRib .rb-logo{top:calc(50% - 72px)}" +
    "#mnRib .rb-name{position:absolute;left:0;right:0;top:calc(50% + 92px);text-align:center;padding:0 16px;pointer-events:none}" +
    "#mnRib .rb-name>*{display:block;opacity:0;transform:translateY(10px);transition:opacity .6s ease,transform .6s ease}" +
    "#mnRib.cut .rb-name>*{opacity:1;transform:none}" +
    "#mnRib.cut .rb-name .n1{transition-delay:.7s}#mnRib.cut .rb-name .n2{transition-delay:1.3s}#mnRib.cut .rb-name .n3{transition-delay:1.9s}" +
    "#mnRib .rb-name .n1 b{display:block;font-size:clamp(2.2rem,7vw,3.2rem);font-weight:700;line-height:1.25;background:linear-gradient(100deg,#B8913F 0,#E6C77A 30%,#FFF6D6 45%,#E6C77A 60%,#B8913F 100%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:rbShine 3.2s ease-in-out infinite}" +
    "#mnRib .rb-name .n1 i{display:block;font-style:normal;font-weight:700;letter-spacing:.42em;font-size:clamp(.8rem,2.4vw,1rem);margin-top:2px;padding-inline-start:.42em;background:inherit;background:linear-gradient(100deg,#B8913F 0,#E6C77A 30%,#FFF6D6 45%,#E6C77A 60%,#B8913F 100%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:rbShine 3.2s ease-in-out infinite}" +
    "@keyframes rbShine{0%,100%{background-position:100% 0}50%{background-position:0 0}}" +
    "#mnRib .rb-name .n2{margin-top:14px;color:#fff;font-size:clamp(1rem,3vw,1.2rem);font-weight:600;line-height:1.5}" +
    "#mnRib .rb-name .n2 small{display:block;color:#C9D6E6;font-size:.8em;font-weight:500;direction:ltr}" +
    "#mnRib .rb-name .n3{margin-top:12px;color:#7FD8C3;font-size:clamp(.85rem,2.4vw,.98rem);font-weight:600}" +
    "#mnRib.read .rb-name>*{opacity:0;transform:translateY(-6px);transition-delay:0s!important;transition-duration:.5s}" +
    "#mnRib.cut .rb-logo{opacity:1;transform:translate(-50%,-50%) scale(1.3);transition:transform .38s cubic-bezier(.2,1.7,.4,1),opacity .15s;animation:rbPulse 1s ease-in-out .4s 3}" +
    "@keyframes rbPulse{0%,100%{transform:translate(-50%,-50%) scale(1.3)}50%{transform:translate(-50%,-50%) scale(1.42)}}" +
    "#mnRib.fly .rb-logo{animation:none;transition:transform 1.3s cubic-bezier(.65,0,.3,1)}" +
    "#mnRib.fly .rb-logo .orb,#mnRib.fly .rb-logo::before{opacity:0}" +
    /* الشريطة الحقيقية: النصف الأيمن كما هو والأيسر معكوس لتلتقي الطيّات عند الفيونكة */
    "#mnRib .rb-band{position:absolute;top:50%;left:0;right:0;height:64px;margin-top:-29.5px;cursor:pointer}" +
    "#mnRib .rb-half{position:absolute;top:0;bottom:0;background:url(" + IMG + "band.webp) center/100% 100% no-repeat;transition:transform 1.4s cubic-bezier(.45,.05,.55,.95),opacity 1.4s}" +
    "#mnRib .rb-l{left:0;right:50%}#mnRib .rb-r{left:50%;right:0}" +
    "#mnRib .rb-half{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 70px);mask-image:linear-gradient(90deg,transparent 0,#000 70px)}" +
    "#mnRib .rb-l{transform:scaleX(-1)}" +
    "#mnRib.cut .rb-l{transform:translate(-8vw,70vh) rotate(-28deg) scaleX(-1);opacity:0}" +
    "#mnRib.cut .rb-r{transform:translate(8vw,70vh) rotate(28deg);opacity:0}" +
    "#mnRib .rb-bow{position:absolute;top:calc(50% - 49px);left:50%;width:285px;height:auto;margin-left:-142.5px;pointer-events:none;transition:transform 1.1s cubic-bezier(.45,.05,.55,.95),opacity 1s}" +
    "#mnRib.cut .rb-bow{transform:translateY(60vh) rotate(14deg);opacity:0}" +
    /* المقص الذهبي: عند اللمس يرتفع ويقص */
    "#mnRib .rb-cut{position:absolute;top:calc(50% + 190px);left:50%;width:120px;margin:-31px 0 0 -60px;padding:0;border:0;background:none;cursor:pointer;transform:rotate(90deg);animation:rbHint 2s ease-in-out infinite}" +
    "#mnRib .rb-cut img{display:block;width:100%;height:auto;filter:drop-shadow(0 6px 8px rgba(0,0,0,.4))}" +
    "#mnRib .rb-cut:focus-visible{outline:2px solid #E6C77A;outline-offset:6px;border-radius:8px}" +
    "@keyframes rbHint{0%,100%{transform:translateY(0) rotate(90deg)}50%{transform:translateY(-8px) rotate(90deg)}}" +
    "#mnRib.snip .rb-cut{animation:rbSnip .62s cubic-bezier(.5,0,.3,1) forwards}" +
    "@keyframes rbSnip{0%{transform:translateY(0) rotate(90deg)}60%{transform:translateY(-158px) rotate(90deg)}75%{transform:translateY(-154px) rotate(90deg) scaleY(.55)}100%{transform:translateY(-158px) rotate(90deg) scaleY(1)}}" +
    "#mnRib.cut .rb-cut{animation:none;transform:translateY(-158px) rotate(90deg);opacity:0;transition:opacity .35s}" +
    "#mnRib .rb-skip{position:absolute;top:max(14px,env(safe-area-inset-top));inset-inline-end:14px;border:1px solid rgba(230,199,122,.45);background:rgba(255,255,255,.06);color:#E6C77A;font:600 12px/1 inherit;padding:8px 14px;border-radius:999px;cursor:pointer;opacity:.8}" +
    "#mnRib .rb-skip:hover{opacity:1}#mnRib.cut .rb-skip{opacity:0;pointer-events:none}" +
    "#mnRib canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}" +
    "@media(max-width:560px){#mnRib .rb-logo{width:172px;height:172px;top:calc(50% - 64px)}#mnRib .rb-name{top:calc(50% + 70px)}#mnRib .rb-top{bottom:calc(50% + 56px)}#mnRib .rb-band{height:50px;margin-top:-23px}#mnRib .rb-bow{width:220px;margin-left:-110px;top:calc(50% - 37.5px)}#mnRib .rb-cut{width:100px;margin:-26px 0 0 -50px;top:calc(50% + 178px)}" +
      "@keyframes rbSnip{0%{transform:translateY(0) rotate(90deg)}60%{transform:translateY(-152px) rotate(90deg)}75%{transform:translateY(-148px) rotate(90deg) scaleY(.55)}100%{transform:translateY(-152px) rotate(90deg) scaleY(1)}}#mnRib.cut .rb-cut{transform:translateY(-152px) rotate(90deg)}}" +
    (still ? "#mnRib *{transition-duration:.01s!important;animation:none!important}" : "");

  function build() {
    if (mode === "teaser") return teaser();
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var sp = document.getElementById("splash"); if (sp) sp.style.display = "none";   // شاشة البداية لا تظهر مع الشريطة
    var o = document.createElement("div"); o.id = "mnRib"; o.setAttribute("role", "dialog"); o.setAttribute("aria-label", T("تدشين منصة مَنيـع", "MANEEA launch"));
    o.innerHTML =
      '<div class="rb-bg"></div>' +
      '<div class="rb-top"><small>' + T("قسم مكافحة العدوى · مختبر جدة الإقليمي", "Infection Control Department · Jeddah Regional Laboratory") + '</small>' +
        '<b>' + T("لأن الوقاية مسؤولية مشتركة", "Because prevention is a shared responsibility") + '</b>' +
        '<span>' + T("نطلق اليوم مساحةً للمعرفة والابتكار", "Today we open a space for knowledge and innovation") + '</span>' +
        '<i>' + T("كن جزءًا من البداية", "Be part of the beginning") + '</i></div>' +
      '<div class="rb-band" aria-hidden="true"><span class="rb-half rb-l"></span><span class="rb-half rb-r"></span></div>' +
      '<img class="rb-bow" src="' + IMG + 'bow.webp" alt="" aria-hidden="true">' +
      '<div class="rb-logo"><span class="orb"></span><span class="orb o2"></span><img src="' + LOGO + '" alt="مَنيع"></div>' +
      '<div class="rb-name" aria-live="polite"><span class="n1"><b>مَنيــع</b><i>MANEEA</i></span>' +
        '<span class="n2">المنصة الرقمية للوقاية ومكافحة العدوى<small>The Digital Platform for Infection Prevention &amp; Control</small></span>' +
        '<span class="n3">' + T("قسم مكافحة العدوى · مختبر جدة الإقليمي", "Infection Control Department · Jeddah Regional Laboratory") + '</span></div>' +
      '<button type="button" class="rb-cut" aria-label="' + T("قص الشريطة", "Cut the ribbon") + '"><img src="' + IMG + 'scissors.webp" alt=""></button>' +
      '<button type="button" class="rb-skip">' + T("تخطي", "Skip") + "</button>";
    document.body.appendChild(o);
    reveal();
    // قفل التمرير مع حفظ مساحة شريط التمرير، حتى لا تتحرك الصفحة وشعارها عند إغلاق الشريطة
    var root = document.documentElement, ov = root.style.overflow, sg = root.style.scrollbarGutter;
    root.style.scrollbarGutter = "stable"; root.style.overflow = "hidden";
    var done = false;
    function finish() { root.style.overflow = ov; root.style.scrollbarGutter = sg; o.remove(); st.remove(); }
    function remember() { try { localStorage.setItem(KEY, "1"); } catch (e) {} }

    // بعد الاحتفال: الشعار الكبير ينزلق إلى شعار الهيدر بينما تذوب الشاشة
    function flyHome() {
      var logo = o.querySelector(".rb-logo"), img = logo && logo.querySelector("img"), t = document.querySelector(".hdr .brand img") || document.querySelector(".sub-top .brand img") || document.querySelector(".brand img");
      o.classList.add("fly");
      if (logo && t && t.getBoundingClientRect().width) {
        var a = img.getBoundingClientRect(), b = t.getBoundingClientRect();
        var s = b.height / img.offsetHeight;
        var dx = (b.left + b.width / 2) - (a.left + a.width / 2), dy = (b.top + b.height / 2) - (a.top + a.height / 2);
        logo.style.transform = "translate(" + dx + "px," + dy + "px) translate(-50%,-50%) scale(" + s + ")";
        setTimeout(finish, 1450);   // يستقر على شعار الصفحة تمامًا ثم يسلّمه (نفس الصورة فيبدوان شعارًا واحدًا)
      } else { if (logo) { logo.style.transition = "opacity .6s"; logo.style.opacity = "0"; } setTimeout(finish, 700); }
    }

    function cut() {
      if (done) return; done = true; remember(); unlockAudio();
      o.classList.add("snip");                                   // المقص يرتفع إلى الشريطة ويقص
      setTimeout(function () {
        o.classList.add("cut"); confetti(o); applause();         // تسقط الشريطة ويظهر الشعار مع القصاصات والتصفيق
        // تظهر النصوص تباعًا (تكتمل نحو 2.5 ث)، ثم يثبت المشهد 4.5 ث للقراءة، ثم تختفي النصوص ويندمج الشعار مع الهيدر
        setTimeout(function () { o.classList.add("read"); setTimeout(flyHome, still ? 0 : 550); }, still ? 300 : 7000);
      }, still ? 0 : 600);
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
    for (var i = 0; i < 180; i++) {
      var a = Math.random() * Math.PI * 2, v = 4 + Math.random() * 9;
      P.push({ x: W / 2, y: H / 2, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 6, w: 6 + Math.random() * 6, h: 8 + Math.random() * 8, r: Math.random() * 6, vr: (Math.random() - .5) * .35, c: cols[i % cols.length] });
    }
    var t0 = performance.now();
    (function f(t) {
      var k = (t - t0) / 1000; x.clearRect(0, 0, W, H);
      P.forEach(function (p) { p.vy += .3; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.globalAlpha = Math.max(0, 1 - k / 2.6); x.fillStyle = p.c; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 2))); x.restore(); });
      if (k < 2.7) requestAnimationFrame(f);
    })(t0);
  }

  // التصفيق الأصلي نفسه (Pixabay «Applause, cheer» — Driken5482) بنفس توقيت Rawan Hub: يبدأ هادئًا ويرتفع خلال ثانية ثم يخفت بعد نحو 3 ثوانٍ
  var CLIP = null, AUD = null;
  if (mode === "ribbon") { try { CLIP = fetch(SND).then(function (r) { return r.ok ? r.arrayBuffer() : null; }).catch(function () { return null; }); } catch (e) {} }
  // يجب أن يعمل داخل لمسة المستخدم نفسها، وإلا تمنع الجوالات (آيفون) الصوت
  function unlockAudio() {
    try { var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; AUD = new AC(); if (AUD.resume) AUD.resume(); } catch (e) { AUD = null; }
  }
  function applause() {
    var ac = AUD; if (!ac) return;
    var done = function () { setTimeout(function () { try { ac.close(); } catch (e) {} }, 4600); };
    if (!CLIP) { synthApplause(ac); return done(); }
    CLIP.then(function (ab) {
      if (!ab) { synthApplause(ac); return done(); }
      ac.decodeAudioData(ab.slice(0), function (buf) {
        var src = ac.createBufferSource(), g = ac.createGain(), t = ac.currentTime + .02, VOL = .28;
        src.buffer = buf; src.connect(g); g.connect(ac.destination);
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(VOL, t + 1.1);
        g.gain.setValueAtTime(VOL, t + 2.6);
        g.gain.linearRampToValueAtTime(0, t + 3.8);
        src.start(t, .45, 4); src.stop(t + 4);
        done();
      }, function () { synthApplause(ac); done(); });
    });
  }
  // احتياط إن تعذّر تحميل الملف: تصفيق مُركّب هادئ (كما في الأصل)
  function synthApplause(ac) {
    try {
      var sr = ac.sampleRate, len = Math.floor(sr * .04), buf = ac.createBuffer(1, len, sr), d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
      var master = ac.createGain(), T2 = 2.3, now2 = ac.currentTime + .05; master.connect(ac.destination);
      master.gain.setValueAtTime(0, now2); master.gain.linearRampToValueAtTime(.22, now2 + .8);
      for (var n = 0; n < 140; n++) {
        var at = now2 + Math.pow(Math.random(), 1.6) * T2, s = ac.createBufferSource(), bp = ac.createBiquadFilter(), g = ac.createGain();
        s.buffer = buf; s.playbackRate.value = .8 + Math.random() * .6;
        bp.type = "bandpass"; bp.frequency.value = 900 + Math.random() * 1800; bp.Q.value = .9;
        g.gain.value = (.25 + Math.random() * .5) * (1 - (at - now2) / (T2 + .4));
        s.connect(bp); bp.connect(g); g.connect(master); s.start(at);
      }
      master.gain.setValueAtTime(.22, now2 + T2 - .6); master.gain.linearRampToValueAtTime(0, now2 + T2 + .2);
    } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
})();
