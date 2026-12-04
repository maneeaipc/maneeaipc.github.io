/* مركز السياسات والمراجع — سياسات وإجراءات قسم مكافحة العدوى المعتمدة (JRL) + مراجع خارجية.
   type: policy (سياسة داخلية) | guide (دليل إجرائي) | ref (مرجع علمي خارجي)
   الوثائق الداخلية نماذج افتراضية، والمراجع الخارجية روابط لمصادرها الرسمية. */
window.KNOWLEDGE = [
  /* ===== السياسات والإجراءات المعتمدة — قسم مكافحة العدوى، مختبر جدة الإقليمي =====
     المصدر: ملفات JRL الرسمية (الإصدار 4، سارية من 11/2022، المراجعة المستحقة 11/2024).
     النص مُلخَّص تعليميًا من الوثائق كما هي، دون إضافة معلومات من خارجها. */
  { id: 'JRL.3.10.F0', type: 'policy', cat: 'hh', status: 'due', ver: '4', date: '2022-11', due: '2024-11', real: true,
    t: ['نظافة الأيدي', 'Hand Hygiene'],
    s: ['أهم إجراء منفرد لمنع انتشار الأمراض وتقليل العدوى المرتبطة بالرعاية الصحية: متى وكيف تنظّف يديك.', 'The single most important way to prevent the spread of disease and reduce healthcare-associated infections: when and how to clean your hands.'],
    sec: [
      { h: ['أنواع نظافة الأيدي', 'Types of hand hygiene'], pts: [
        ['ثلاثة أنواع: الفرك بالمطهر الكحولي، والغسل بالماء والصابون، والفرك الجراحي.', 'Three types: alcohol-based hand rub, washing with soap and water, and surgical hand scrub.'],
        ['المطهر الكحولي هو المفضّل في أغلب المواقف: أكثر فعالية في قتل الميكروبات، وأسرع، وأقل تهيجًا وجفافًا، ومتاح أكثر من المغاسل.', 'Alcohol-based rub is preferred in most situations: more effective at killing germs, faster, less irritation and dryness, and more accessible than sinks.'],
        ['الغسل بالماء والصابون إلزامي عند اتساخ اليدين الظاهر، وعند التعامل مع الكائنات المكوّنة للأبواغ مثل المطثية العسيرة (C. difficile).', 'Soap and water is mandatory when hands are visibly soiled, and with spore-forming pathogens such as Clostridium difficile.'],
        ['القفازات لا تغني عن نظافة الأيدي: قفازات + نظافة أيدٍ = يد نظيفة، وقفازات بدونها = نقل للميكروبات.', 'Gloves never replace hand hygiene: gloves + hand hygiene = clean hands; gloves without it = germ transmission.']] },
      { h: ['اللحظات الخمس ولماذا', 'The five moments — and why'], pts: [
        ['1) قبل لمس المريض: لحمايته من الميكروبات التي تحملها يداك.', '1) Before touching a patient: to protect them from germs carried on your hands.'],
        ['2) قبل الإجراء النظيف أو المعقّم: لمنع دخول الميكروبات — ومنها ميكروبات المريض نفسه — إلى جسمه.', '2) Before a clean/aseptic procedure: to stop germs — including the patient’s own — entering the body.'],
        ['3) بعد خطر التعرض لسوائل الجسم: لحمايتك وحماية بيئة الرعاية.', '3) After body-fluid exposure risk: to protect you and the care environment.'],
        ['4) بعد لمس المريض.', '4) After touching a patient.'],
        ['5) بعد لمس محيط المريض: فالأسطح والأدوات حوله قد تحمل ميكروباته.', '5) After touching patient surroundings: nearby surfaces and objects may carry their germs.']] },
      { h: ['فرص أخرى في المختبر', 'Other opportunities in the lab'], pts: [
        ['عند الانتقال من موضع ملوث إلى آخر لنفس المريض.', 'Moving from a contaminated body site to another on the same patient.'],
        ['قبل بداية المناوبة وبعد نهايتها، وقبل دخول غرفة المختبر وبعد مغادرتها.', 'Before and after the work shift, and before entering and after leaving a lab room.'],
        ['قبل لبس معدات الحماية وبعد خلعها، وبعد التعامل مع النفايات الملوثة.', 'Before putting on and after removing PPE, and after handling contaminated waste.'],
        ['عند تحضير الطعام أو الشراب أو الدواء، وكلما اتسخت اليدان.', 'When preparing food, drinks or medication, and whenever hands are visibly soiled.'],
        ['تذكّر: الشخص «الحامل» للبكتيريا دون أعراض قد ينقلها للآخرين عبر الأيدي.', 'Remember: a colonized person without symptoms can still pass bacteria on through hands.']] }
    ] },
  { id: 'JRL.3.5.F0', type: 'guide', cat: 'ppe', status: 'due', ver: '4', date: '2022-11', due: '2024-11', real: true,
    t: ['معدات الحماية الشخصية', 'Personal Protective Equipment'],
    s: ['ملابس أو معدات متخصصة يرتديها الموظف للحماية من المواد المعدية: الأجزاء الملوثة والنظيفة، واستخدام جهاز PAPR.', 'Specialized clothing or equipment worn for protection against infectious materials: contaminated vs clean parts, and PAPR use.'],
    sec: [
      { h: ['الأجزاء الملوثة والنظيفة', 'Contaminated and clean parts'], pts: [
        ['ملوثة: الواجهة الأمامية والأكمام للرداء، والواجهة الأمامية للنظارة والكمامة وجهاز التنفس وواقي الوجه، وخارج القفازات — حتى لو بدت نظيفة.', 'Contaminated: the front and sleeves of the gown, the front of goggles, mask, respirator and face shield, and the outside of gloves — even if they look clean.'],
        ['نظيفة: داخل القفازات، وداخل الرداء وظهره وأربطته، وأربطة ومطاط وأذرع الكمامة والنظارة وواقي الوجه.', 'Clean: inside the gloves, the inside and back of the gown and its ties, and the ties, elastic or earpieces of masks, goggles and face shields.'],
        ['الأجزاء النظيفة هي فقط ما يُلمس أثناء الخلع.', 'Only the clean parts are touched when removing PPE.']] },
      { h: ['جهاز تنقية الهواء الآلي (PAPR)', 'Powered air-purifying respirator (PAPR)'], pts: [
        ['جهاز بمروحة وبطارية يدفع هواءً عبر فلاتر HEPA بكفاءة ترشيح 99.97% للحماية من الممرضات المنقولة بالهواء.', 'A battery-powered blower pushing air through HEPA filters (99.97% efficiency) to protect against airborne pathogens.'],
        ['يُستخدم عند: وجود لحية أو تشوّه يمنع إحكام N95، أو عدم توفر N95 المعتمد أو عدم معرفة نتيجة اختبار الملاءمة، أو الفشل في اختبار الملاءمة مع كل الأنواع المتاحة.', 'Used when: a beard or facial deformity prevents an N95 seal, an approved N95 is unavailable or fit-test status is unknown, or the person failed fit testing with all available masks.'],
        ['مكوّناته: غطاء الرأس، وأنبوب التنفس، ووحدة النفخ والترشيح، والبطارية، والحزام.', 'Parts: hood/helmet, breathing tube, blower/filtration unit, battery pack and belt.'],
        ['يُشغَّل قبل دخول منطقة التعرض، وغادر غرفة المختبر فورًا إذا انقطع تدفق الهواء أو أطلق إنذارًا.', 'Switch it on before entering the exposure area; leave the lab room immediately if airflow stops or it alarms.'],
        ['لا تستخدمه إذا كان أي جزء تالفًا. لا تغمر البطارية أو الوحدة أو الغطاء في سائل، ولا تنظّف الفلاتر — تُستبدل بعد انتهاء عمرها.', 'Do not use it if any part is damaged. Never submerge the battery, blower or hood, and never clean filters — replace them at end of service life.'],
        ['إذا كان لعدة مستخدمين يُطهَّر داخل الغطاء بكحول 70%.', 'If shared, disinfect the inside of the hood with 70% alcohol.']] }
    ] },
  { id: 'JRL.3.18.F0', type: 'guide', cat: 'bio', status: 'due', ver: '5', date: '2022-11', due: '2024-11', real: true,
    t: ['التحكم في الانسكابات الخطرة وإدارتها', 'Hazardous Spills Control and Management'], st: ['الانسكابات الخطرة', 'Hazardous spills'],
    s: ['الانسكاب الخطر انطلاق غير متحكم به لمادة قد تضر الأشخاص والبيئة: أنواع حقائب الانسكاب، ومتى تُستخدم، ومسؤوليات المنسوبين.', 'A hazardous spill is an uncontrolled release of a substance that may harm people and the environment: spill-kit types, when to use them, and staff duties.'],
    sec: [
      { h: ['أنواع حقائب الانسكاب', 'Spill-kit types'], pts: [
        ['حقيبة الانسكاب البيولوجي: للدم.', 'Biohazard spill kit: for blood.'],
        ['حقيبة البول والقيء، وحقيبة الأدوية السامة للخلايا، وحقيبة الانسكاب الكيميائي.', 'Urine & vomit kit, cytotoxic drug kit, and chemical spill kit.'],
        ['تكون الحقيبة مناسبة للقسم، في مكان ظاهر وسهل الوصول.', 'The kit must suit the section and be kept in a visible, accessible place.']] },
      { h: ['متى تستخدم الحقيبة؟', 'When to use a kit'], pts: [
        ['الانسكاب الكبير (أكثر من 10 سم قطرًا): استخدم حقيبة الانسكاب.', 'Large spills (over 10 cm in diameter): use a spill kit.'],
        ['البقع والانسكابات الصغيرة (حتى 10 سم): لا تحتاج حقيبة.', 'Spots or small spills (up to 10 cm): no kit needed.'],
        ['البول والقيء: حقيبة غير كلورية؛ لأن الكلور مع القيء قد يطلق غاز الكلور، ومع البول يسبب روائح كريهة.', 'Urine and vomit: a non-chlorine kit — chlorine on vomit may release chlorine gas, and on urine causes strong odours.'],
        ['في كل الحالات الأولوية لحماية العاملين، واتبع تعليمات الشركة المصنعة، وأبلغ عن كل انسكاب.', 'In every case protecting staff comes first; follow the manufacturer’s instructions and report every spill.']] },
      { h: ['مسؤوليات منسوبي المختبر', 'Staff responsibilities'], pts: [
        ['معرفة مكان حقائب الانسكاب والاستجابة فورًا.', 'Know where spill kits are and respond promptly.'],
        ['التحقق من تاريخ صلاحية الحقيبة، وتعبئة قائمة فحص الحقيبة أسبوعيًا.', 'Check the kit’s expiry date and complete the spill-pack checklist weekly.'],
        ['إبلاغ قسم مكافحة العدوى عند استخدام الحقيبة داخل القسم.', 'Inform the Infection Control Department whenever a kit is used in the section.']] }
    ] },
  { id: 'JRL.3.42.F0', type: 'guide', cat: 'sharps', status: 'due', ver: '4', date: '2022-11', due: '2024-11', real: true,
    t: ['إصابات الوخز بالإبر', 'Needle Stick Injury'],
    s: ['إصابات تحدث عند اختراق الإبرة للجلد عرضيًا، وتنقل الممرضات المنقولة بالدم مثل HIV والتهاب الكبد B وC: الوقاية وما تفعله عند الإصابة.', 'Accidental skin punctures by needles that can transmit blood-borne pathogens such as HIV, hepatitis B and C: prevention and what to do if injured.'],
    sec: [
      { h: ['توصيات التعامل مع الأدوات الحادة', 'Working safely with sharps'], pts: [
        ['وفّر صندوق الأدوات الحادة دائمًا عند نقطة الاستخدام.', 'Always have a sharps box at the point of use.'],
        ['لا تُعِد تغطية الإبر أبدًا؛ ممارسة ممنوعة عالميًا.', 'Never re-cap needles — a practice banned worldwide.'],
        ['يُستبدل الصندوق عند امتلائه إلى ¾ سعته وفق دليل BICSL الوطني (2025) الذي يُحدِّث حد الثلثين الوارد في نسخة السياسة 2022، ولا يُرجّ محتواه لأن الأدوات قد تقفز منه.', 'Replace the box when it is ¾ full, per the national BICSL Manual (2025), which updates the two-thirds limit in the 2022 policy; never shake it down — sharps can fly out.'],
        ['ضع الصندوق بعيدًا عن أماكن العامة على ارتفاع مناسب (سطح العمل أو مستوى الخصر)، وليس على الأرض.', 'Place boxes away from public areas at a suitable height (work surface or waist level), never on the floor.'],
        ['لا تترك إبرة أو شفرة مستعملة دون التخلص منها قبل الانتقال لمهمة أخرى.', 'Never leave a used needle or blade unattended — dispose of it before moving to another task.']] },
      { h: ['ماذا أفعل إذا تعرّضت للوخز؟', 'What to do after a needle stick'], pts: [
        ['لا تهلع، ولا تعصر مكان الإصابة.', 'Don’t panic, and don’t squeeze the site.'],
        ['اغسل المكان فورًا بالماء والصابون.', 'Wash immediately with soap and water.'],
        ['أبلغ مشرفك واكتب تقرير الحادثة (NCER).', 'Notify your supervisor and write an incident report (NCER).'],
        ['تؤخذ عينة دم (فحص مصلي) لك وللمريض مصدر العينة.', 'Take a blood sample (serology) from you and from the source patient.'],
        ['راجع قسم مكافحة العدوى ليحدد لك خطة المتابعة.', 'Go to the Infection Control Department for your follow-up plan.']] }
    ] },
  { id: 'JRL.3.38.F0', type: 'guide', cat: 'env', status: 'due', ver: '4', date: '2022-11', due: '2024-11', real: true,
    t: ['نظافة المختبر السريري', 'Clinical Laboratory Cleaning'],
    s: ['نظافة بيئة العمل تقلل الأخطاء والعدوى والتلوث: قواعد المختبر، وتنظيف الأسطح بكحول 70%، وتعقيم الهواء، وتنظيف كابينة السلامة.', 'A clean workplace reduces errors, infections and contamination: lab rules, bench cleaning with 70% alcohol, air sterilization and BSC cleaning.'],
    sec: [
      { h: ['قواعد الحفاظ على نظافة المختبر', 'Keeping the lab clean'], pts: [
        ['الدخول مقصور على منسوبي المختبر، ولا أكل ولا شرب ولا تدخين داخله.', 'Entry is restricted to lab staff; no eating, drinking or smoking.'],
        ['ارتداء الكمامة، وغسل اليدين بصابون مضاد للبكتيريا وتجفيفهما بمناشف ورقية.', 'Wear a mask; wash hands with a bactericidal soap and dry with disposable paper towels.'],
        ['كل الأسطح والأجهزة تُعامل كمصدر عدوى محتمل وتُنظّف بانتظام، ويُعقّم الهواء عند الحاجة.', 'Treat all surfaces and equipment as potentially infectious and clean them regularly; sterilize the air when needed.'],
        ['تنظف فرق النظافة الأرضيات بانتظام للحد من الغبار.', 'Housekeeping cleans floors regularly to limit dust.'],
        ['المسؤولية مشتركة: رئيس مكافحة العدوى، وجميع منسوبي المختبر، وفريق النظافة.', 'Shared responsibility: the head of infection control, all lab staff and housekeeping.']] },
      { h: ['تنظيف أسطح العمل', 'Cleaning benches'], pts: [
        ['ينظفها المنسوبون بإيثانول 70% أو أيزوبروبيل 70%: عند دخول المختبر، وقبل مغادرته، وبعد التعامل مع عينة ملوثة، وبعد خلع الملابس الواقية، وبعد أي إجراء بكتيري.', 'Staff clean benches with 70% ethanol or isopropyl alcohol: on entering, before leaving, after handling contaminated specimens, after removing protective clothing and after any bacteriological procedure.'],
        ['لماذا 70% وليس 100%؟ الكحول 70% يخترق جدار الخلية ببطء ويخثّر بروتيناته فيقتل الميكروب، أما 100% فيتبخر قبل أن يكمل عمله.', 'Why 70% not 100%? 70% alcohol penetrates the cell wall more slowly and coagulates its proteins; 100% evaporates before it can finish the job.'],
        ['التحضير: 70 مل كحول نقي + 30 مل ماء مقطّر.', 'Preparation: 70 mL pure alcohol + 30 mL distilled water.']] },
      { h: ['تعقيم الهواء', 'Air sterilization'], pts: [
        ['ثبّت العبوة وأدخل الأنبوب وأحكم الغطاء، ثم وصّل الجهاز بالكهرباء واضبط المؤقت حسب حجم الغرفة.', 'Fit the bottle and tube, close the cap, plug in the device and set the timer by room volume.'],
        ['مثال من الجدول: 50 م³ = 3 دقائق (50 مل)، 100 م³ = 6 دقائق، 500 م³ = 30 دقيقة.', 'From the table: 50 m³ = 3 min (50 mL), 100 m³ = 6 min, 500 m³ = 30 min.'],
        ['بعد المعالجة انتظر 10 دقائق على الأقل قبل دخول الغرفة.', 'After treatment, wait at least 10 minutes before entering the room.']] }
    ] },
  { id: 'JRL.3.8.F0', type: 'guide', cat: 'bio', status: 'due', ver: '4', date: '2022-11', due: '2024-11', real: true,
    t: ['كابينة السلامة الحيوية', 'Biological Safety Cabinet'],
    s: ['كابينات تحمي العامل من الرذاذ والجسيمات المحمولة جوًا: فئاتها، وخطوات العمل قبل الجلسة وأثناءها وبعدها، والصيانة والاعتماد.', 'Cabinets that protect the worker from aerosols and airborne particles: classes, steps before, during and after work, and maintenance and certification.'],
    sec: [
      { h: ['الفئات', 'Classes'], pts: [
        ['الفئة الأولى: تحمي العامل والبيئة، وفي العادم فلتر HEPA؛ لمستويات السلامة الحيوية 1–3.', 'Class I: protects the worker and environment, with a HEPA filter on the exhaust; for BSL 1–3.'],
        ['الفئة الثانية: تحمي العامل (هواء داخل من الأمام) والعينة (هواء نازل مفلتر) والبيئة (عادم مفلتر)؛ لمستويات 1–3. أنواعها A1 وA2 وB1 وB2، وB2 وحدها تسمح بكميات صغيرة من المواد الكيميائية المتطايرة.', 'Class II: protects the worker (front inflow), the product (HEPA downflow) and the environment (HEPA exhaust); for BSL 1–3. Types A1, A2, B1, B2 — only B2 allows small amounts of volatile chemicals.'],
        ['الفئة الثالثة: محكمة الإغلاق بقفازات مطاطية مثبتة؛ لمستويات 1–4.', 'Class III: fully enclosed and leak-tight with attached rubber gloves; for BSL 1–4.']] },
      { h: ['قبل العمل', 'Before the work session'], pts: [
        ['أطفئ مصباح UV وشغّل الإضاءة، وتأكد أن فتحات الهواء غير مسدودة وشغّل المروحة، واترك الهواء يتجدد 5 دقائق.', 'Turn off the UV lamp, switch on the light, check the grilles are clear, start the blower and let air purge for 5 minutes.'],
        ['تحقق أن ضغط الهواء ضمن الحدود وسجّله، ثم امسح الأسطح الداخلية بإيثانول 70% واتركها تجف.', 'Confirm air pressure is within limits and record it, then wipe interior surfaces with 70% ethanol and let them dry.'],
        ['أدخل فقط ما يلزم للإجراء، ورتّبه من النظيف إلى الملوث، وضع حاوية المواد الملوثة في الخلف يمينًا، وثبّت الزجاج في مكانه.', 'Bring in only what the procedure needs, arranged clean → dirty, with the contaminated container at the right rear and the sash secured.'],
        ['اترك 10 دقائق لتجدد الهواء دون أي نشاط بالداخل، ثم البس معدات الحماية.', 'Allow a 10-minute purge with no activity inside, then put on PPE.']] },
      { h: ['أثناء العمل وبعده', 'During and after work'], pts: [
        ['اعمل بهدوء ومنهجية (من النظيف إلى منطقة العمل ثم المخلفات)، ولا تُخرج يديك حتى ينتهي الإجراء.', 'Work carefully and methodically (clean → work area → discard), and keep your hands inside until the procedure is complete.'],
        ['عند الانسكاب: طهّر كل الأدوات قبل إخراجها، وطهّر الأسطح الداخلية والكابينة ما زالت تعمل.', 'If a spill occurs: decontaminate all items before removal and disinfect the interior while the cabinet is still running.'],
        ['اخلع القفازات في حاوية الملوث، واترك 10 دقائق لتجدد الهواء بعد الاستخدام.', 'Discard gloves into the contaminated container and allow a 10-minute post-use purge.'],
        ['بعد الجلسة: اخلع المعدات واغسل يديك، وطهّر الأسطح، وأطفئ المروحة والإضاءة، وشغّل مصباح UV.', 'After the session: remove PPE and wash hands, disinfect surfaces, switch off the blower and light, and turn on the UV lamp.']] },
      { h: ['الصيانة والاعتماد', 'Maintenance and certification'], pts: [
        ['يوميًا: تطهير الأسطح بكحول 70% قبل الاستخدام وبعده، وتسجيل ذلك في نموذج المتابعة.', 'Daily: disinfect surfaces with 70% alcohol before and after use, and record it on the monitoring form.'],
        ['ربع سنويًا: تنظيف وتطهير شامل يشمل اللوح والشبكة، وتنظيف مصابيح UV بقطعة مبللة بالكحول.', 'Quarterly: thorough cleaning and disinfection including the panel and grill, and wiping UV lamps with an alcohol-dampened cloth.'],
        ['سنويًا: اعتماد وصيانة وقائية من فني مؤهل وفق معيار NSF/ANSI، تشمل اختبار تسرب فلتر HEPA وسرعة الهواء.', 'Annually: certification and preventive maintenance by a qualified technician to NSF/ANSI, including HEPA leak and airflow tests.'],
        ['يُستبدل فلتر HEPA عند عدم القدرة على الحفاظ على تدفق الهواء (مع مراعاة عمر 8–10 سنوات)، ثم يُعاد الاعتماد.', 'HEPA filters are replaced when airflow can’t be maintained (considering an 8–10-year age), followed by recertification.']] }
    ] },
  { id: 'JRL.3.39.F0', type: 'guide', cat: 'env', status: 'due', ver: '5', date: '2022-11', due: '2024-11', real: true,
    t: ['المناطق الملوثة والنظيفة', 'Contaminated and Clean Areas'],
    s: ['تقسيم مكان العمل إلى مناطق ملوّنة يقلل خطر التعرض للمخاطر.', 'Dividing the workplace into colour-coded areas reduces the risk of hazard exposure.'],
    sec: [
      { h: ['المناطق الثلاث', 'The three areas'], pts: [
        ['المنطقة النظيفة (أخضر): لا مواد ملوثة، والعمل فيها دون معدات حماية.', 'Clean area (green): no contaminated items; work without PPE.'],
        ['المنطقة الملوثة (أصفر وأسود): يُتعامل فيها مع المواد المعدية والمخاطر البيولوجية، ويجب لبس معدات الحماية.', 'Contaminated area (yellow and black): infectious materials and biohazards are handled; PPE is required.'],
        ['منطقة المخوّلين (أحمر): لا يدخلها إلا العاملون الصحيون المصرّح لهم.', 'Authorized-personnel area (red): only authorized healthcare workers may enter.']] },
      { h: ['المسؤولية', 'Responsibility'], pts: [
        ['يلتزم بها الجميع: رئيس مكافحة العدوى، ورئيس السلامة، والأطباء، والأخصائيون، والمشرفون، والمتدربون، والزوار.', 'Everyone complies: the heads of infection control and safety, doctors, technologists, supervisors, trainees and visitors.']] }
    ] },
  { id: 'JRL.3.51.F0', type: 'guide', cat: 'ppe', status: 'due', ver: '4', date: '2022-12', due: '2024-12', real: true,
    t: ['غرفة الضغط السلبي', 'Negative Pressure Room'],
    s: ['غرفة تمنع خروج المواد الخطرة إلى المناطق المجاورة لحماية العاملين والبيئة: احتياطات العزل، ومعايير التهوية، والصيانة، وخطة التعامل مع رذاذ السل.', 'A room that keeps hazardous material from escaping to surrounding areas to protect staff and the environment: isolation precautions, ventilation standards, maintenance and the TB aerosol plan.'],
    sec: [
      { h: ['احتياطات العزل وأنواع الغرف', 'Isolation precautions and room types'], pts: [
        ['احتياطات الرذاذ: مثل الإنفلونزا والتهاب السحايا البكتيري. الهوائية: مثل السل والحصبة. التلامسية: مثل المطثية العسيرة والكائنات المقاومة للأدوية.', 'Droplet: e.g. influenza, bacterial meningitis. Airborne: e.g. tuberculosis, measles. Contact: e.g. C. difficile, multidrug-resistant organisms.'],
        ['أربعة أنواع: S قياسية (للتلامس والرذاذ)، P ضغط موجب (لمرضى نقص المناعة الشديد)، N ضغط سالب (للانتقال الهوائي)، Q حجر (للممرضات شديدة العدوى مثل الحمى النزفية).', 'Four types: S standard (contact/droplet), P positive pressure (profoundly immunocompromised), N negative pressure (airborne), Q quarantine (highly infectious pathogens such as haemorrhagic fevers).'],
        ['في غرفة الضغط السلبي يتجه الهواء من الممرات إلى الداخل، ويُرشَّح قبل طرده للخارج.', 'In a negative-pressure room air flows from corridors inward and is filtered before being exhausted outside.']] },
      { h: ['المعايير', 'Standards'], pts: [
        ['أكثر من 15 تغيير هواء فعّال في الساعة، والعادم أعلى من الهواء الداخل بنسبة 10%.', 'More than 15 effective air changes per hour, with exhaust 10% higher than supply.'],
        ['معيار وزارة الصحة: فرق ضغط لا يقل عن −2.5 باسكال، وجهاز قياس بإنذار صوتي ومرئي بجانب الباب.', 'MOH standard: at least −2.5 Pa pressure difference, with an audio-visual pressure alarm beside the door.'],
        ['غرفة انتظار (anteroom) بمغسلة ومعدات حماية، وأبواب ذاتية الإغلاق، وجدران وأرضيات ملساء قابلة للتطهير، ونافذة مغلقة بإحكام.', 'An anteroom with a sink and PPE, self-closing doors, smooth cleanable walls and floors, and a sealed, non-opening window.']] },
      { h: ['الصيانة', 'Maintenance'], pts: [
        ['فحص الضغط يوميًا وتسجيل عمل الإنذار.', 'Check room pressure daily and record that the alarm works.'],
        ['برنامج صيانة كل 13 أسبوعًا كحد أقصى: معدل تغيير الهواء، والفلاتر، والمراوح، والأختام، والإنذارات.', 'Maintenance at intervals of no more than 13 weeks: air-change rate, filters, fans, seals and alarms.'],
        ['اعتماد سنوي من فني مؤهل، ومصدر كهرباء احتياطي للمراوح والإنذارات.', 'Annual certification by a qualified technician, with backup power for fans and alarms.']] },
      { h: ['خطة التعامل مع رذاذ السل', 'TB aerosol exposure plan'], pts: [
        ['حادث رذاذ كبير (أكثر من 10 مل): أخلِ الغرفة فورًا تاركًا الملابس الملوثة، ولا تعد قبل ساعتين على الأقل، ثم انقع الانسكاب بالمطهر 30 دقيقة.', 'Large aerosol accident (over 10 mL): evacuate immediately leaving contaminated clothing, stay out at least 2 hours, then soak the spill with disinfectant for 30 minutes.'],
        ['إذا وقع داخل الكابينة: أخلِ الغرفة واترك الكابينة تعمل ساعتين على الأقل، ثم تبخير بفوق أكسيد الهيدروجين.', 'Inside the BSC: evacuate and leave the cabinet running for at least 2 hours, then fumigate with hydrogen peroxide.'],
        ['حادث صغير (أقل من 10 مل) في الكابينة: غطِّه فورًا بمناشف ورقية واغمره بإيثانول 70% أو مُبيّض 10%.', 'Small accident (under 10 mL) in the BSC: cover at once with paper towels and soak with 70% ethanol or 10% bleach.']] }
    ] },
  { id: 'JRL.3.41.F0', type: 'policy', cat: 'safety', status: 'due', ver: '4', date: '2022-11', due: '2024-11', real: true,
    t: ['حقيبة الإسعافات الأولية', 'First Aid Kit'],
    s: ['مستلزمات طبية لتقديم الإسعافات الأولية للإصابات البسيطة، ومسار الإبلاغ، وخطوات الإنعاش القلبي الرئوي.', 'Medical supplies for basic first aid of minor injuries, the reporting pathway and CPR steps.'],
    sec: [
      { h: ['المكان والإبلاغ', 'Location and reporting'], pts: [
        ['الحقيبة بجانب منطقة غسل اليدين.', 'The kit is kept near the hand-wash area.'],
        ['عند الإصابة: ابدأ الإسعاف الذاتي، وأبلغ مشرفك في أقرب وقت (NCER)، وأبلغ قسم مكافحة العدوى.', 'If injured: start self-care, report to your supervisor as soon as possible (NCER) and inform the Infection Control Department.'],
        ['يتحمّل المشرف مساعدة الموظف في الحصول على العلاج المناسب وإعادة تعبئة الحقيبة.', 'Supervisors help the employee obtain appropriate treatment and restock the kit.']] },
      { h: ['محتويات تُفحص أسبوعيًا', 'Contents checked weekly'], pts: [
        ['شريط لاصق، مقص، لصقات قماشية، قفازات فينيل، مسحات كحول، ضماد شاش، قطن، شاش معقّم، ضماد مثلث، ملقط بلاستيكي، خافض لسان، ضماد مرن، رقعة عين.', 'Tape, scissors, fabric plasters, vinyl gloves, alcohol swabs, gauze bandage, cotton, sterile gauze, triangular bandage, plastic tweezers, tongue depressor, elastic crepe bandage, eye pad.'],
        ['استبدل ما يُستخدم فورًا، وتأكد من صلاحية كل المحتويات.', 'Replace items as they are used and make sure everything is in date.']] },
      { h: ['الإنعاش القلبي الرئوي للبالغ', 'Adult CPR'], pts: [
        ['تأكد من أمان المكان، والبس معدات الحماية، وتحقق من الاستجابة والتنفس.', 'Check the scene is safe, use PPE, and check for responsiveness and breathing.'],
        ['إذا لم يستجب ولا يتنفس: اطلب الإسعاف وجهاز AED، وضعه على ظهره فوق سطح صلب.', 'If unresponsive and not breathing: call for help and an AED, and lay the person on their back on a firm surface.'],
        ['30 ضغطة بعمق 5 سم على الأقل (2 بوصة) وبمعدل 100–120 في الدقيقة، ثم نفَسان؛ وكرر مع تقليل التوقف إلى أقل من 10 ثوانٍ، واستخدم AED فور توفره.', '30 compressions at least 5 cm (2 in) deep at 100–120 per minute, then 2 breaths; repeat with pauses under 10 seconds and use the AED as soon as it arrives.']] }
    ] },
  { id: 'POL-03', type: 'policy', cat: 'waste', status: 'draft', ver: '0.2', date: '2026-10',
    t: ['سياسة إدارة النفايات الطبية', 'Medical Waste Management Policy'], st: ['إدارة النفايات الطبية', 'Medical waste management'],
    s: ['مسودة مؤقتة بانتظار رفع السياسة المعتمدة للقسم.', 'Temporary draft pending upload of the department’s approved policy.'],
    pts: [['الفرز من المصدر حسب الترميز اللوني.', 'Segregate at source by colour code.'], ['عدم تعبئة الأكياس والحاويات فوق ¾.', 'Never fill bags or containers beyond ¾.'], ['توثيق النقل إلى منطقة التخزين المؤقت.', 'Document transfer to temporary storage.']] },
  { id: 'REF-00', type: 'ref', cat: 'ppe', pub: 'MOH · GDIPC', year: '2025', url: '../assets/docs/bicsl-manual-2025.pdf', file: true, featured: true,
    t: ['دليل رخصة مهارات مكافحة العدوى الأساسية (BICSL) — الإصدار 3.0', 'Basic Infection Control Skills License (BICSL) Manual — Version 3.0'], st: ['دليل BICSL', 'BICSL Manual'],
    s: ['الدليل الرسمي من الإدارة العامة لمكافحة عدوى المنشآت الصحية (فبراير 2025): برنامج إلزامي لجميع الممارسين الصحيين يغطي نظافة الأيدي، ومعدات الحماية، وإدارة الانسكابات، وإصابات الوخز، واحتياطات العزل، واختبار ملاءمة الكمامات، وأجهزة PAPR، مع أدوات التقييم العملي.', 'Official manual from the General Directorate of Infection Prevention and Control (February 2025): a mandatory programme for all healthcare workers covering hand hygiene, PPE, spill management, needlestick injuries, transmission-based precautions, respirator fit testing and PAPR, with practical evaluation tools.'] },
  /* المراجع الوطنية — هيئة الصحة العامة (وقاية) — تأتي قبل المراجع الدولية الداعمة */
  { id: 'REF-05', type: 'ref', cat: 'bio', pub: 'Weqaya · PHA', year: '2024', url: 'https://www.pha.gov.sa/en-us/EvidenceAndProcedures/Documents/National%20Laboratory%20Biosafety%20and%20Biosecurity%20Standards%20v1.0_E2.pdf',
    t: ['الدليل الوطني للسلامة والأمن الحيوي في المختبرات — الإصدار 1.0', 'National Laboratory Biosafety and Biosecurity Manual — v1.0'], st: ['السلامة والأمن الحيوي', 'Biosafety & biosecurity'],
    s: ['المرجع الوطني من هيئة الصحة العامة (وقاية): تقييم المخاطر الحيوية، ومستويات السلامة الحيوية في المملكة، ومعدات الحماية وكابينة السلامة، والأمن الحيوي وضبط الدخول والجرد وخطط الحوادث.', 'The national reference from the Public Health Authority (Weqaya): biological risk assessment, biosafety levels in the Kingdom, PPE and safety cabinets, biosecurity, access control, inventory and incident plans.'] },
  { id: 'REF-06', type: 'ref', cat: 'bio', pub: 'Weqaya · PHA', year: '2024', url: 'https://www.pha.gov.sa/en-us/EvidenceAndProcedures/Documents/Guidelines%20for%20Transport%20of%20Biological%20Substances%20v1.0.pdf',
    t: ['إرشادات نقل المواد البيولوجية — الإصدار 1.0', 'Guidelines for Transport of Biological Substances — v1.0'], st: ['نقل المواد البيولوجية', 'Transport of biological substances'],
    s: ['تصنيف العينات والمواد المعدية، والتغليف الثلاثي، ومسؤوليات المرسل والناقل والمستلم.', 'Classifying specimens and infectious substances, triple packaging, and the roles of shipper, carrier and receiver.'] },
  { id: 'REF-07', type: 'ref', cat: 'waste', pub: 'Weqaya · PHA', year: '2026', url: 'https://www.pha.gov.sa/en-us/EvidenceAndProcedures/Documents/Healthcare_Hazardous_Waste_Management_Guide.pdf',
    t: ['الدليل الإرشادي لمراحل إدارة النفايات الطبية الخطرة داخل المنشآت الصحية', 'Guide to Managing Hazardous Healthcare Waste in Health Facilities'], st: ['النفايات الطبية الخطرة', 'Hazardous healthcare waste'],
    s: ['مراحل إدارة النفايات الطبية الخطرة من الفرز حتى التسليم للمعالجة، ويُطبَّق مع النظام الموحد لإدارة نفايات الرعاية الصحية.', 'Stages of hazardous healthcare waste management from segregation to handover for treatment, applied with the GCC Unified System.'] },
  { id: 'REF-08', type: 'ref', cat: 'env', pub: 'Weqaya · PHA', year: '2025', url: 'https://www.pha.gov.sa/en-us/EvidenceAndProcedures/Documents/Manual%20of%20cleaning%20and%20disinfection.pdf',
    t: ['دليل التنظيف والتطهير في المنشآت الصحية — الإصدار 1.0', 'Manual of Cleaning & Disinfection in Healthcare Settings — v1.0'], st: ['التنظيف والتطهير', 'Cleaning & disinfection'],
    s: ['إجراءات تنظيف البيئة وتطهيرها، والمناطق المستهدفة، والتعامل مع ممرضات بعينها، وطرق المتابعة والتقييم.', 'Environmental cleaning and disinfection procedures, target areas, specific pathogens, and monitoring methods.'] },
  { id: 'REF-09', type: 'ref', cat: 'ppe', pub: 'Weqaya · PHA', year: '2026', url: 'https://www.pha.gov.sa/en-us/EvidenceAndProcedures/Documents/Infection%20Prevention%20and%20Control%20Guidelines%20in%20Emergency%20Medical%20Services%20%E2%80%93%202026.pdf',
    t: ['إرشادات مكافحة العدوى في الخدمات الإسعافية — 2026', 'IPC Guidelines in Emergency Medical Services — 2026'], st: ['مكافحة العدوى في الإسعاف', 'IPC in EMS'],
    s: ['مرجع سعودي مساند: الاحتياطات القياسية والمبنية على طريقة الانتقال، وملاحق اللحظات الخمس وطريقة فرك اليدين وغسلهما، ولبس معدات الحماية وخلعها، وبطاقات العزل.', 'Supporting Saudi reference: standard and transmission-based precautions, with appendices on the 5 Moments, hand rub and hand wash, PPE donning and doffing, and precaution cards.'] },
  { id: 'REF-01', type: 'ref', cat: 'hh', pub: 'WHO', year: '2009', url: 'https://www.who.int/publications/i/item/9789241597906',
    t: ['إرشادات منظمة الصحة العالمية لنظافة الأيدي في الرعاية الصحية', 'WHO Guidelines on Hand Hygiene in Health Care'], st: ['نظافة الأيدي', 'Hand hygiene'],
    s: ['المرجع الأساسي لمفهوم اللحظات الخمس ونظافة الأيدي.', 'The core reference for the 5 Moments and hand hygiene.'] },
  { id: 'REF-02', type: 'ref', cat: 'bio', pub: 'WHO', year: '2020', url: 'https://www.who.int/publications/i/item/9789240011311',
    t: ['دليل السلامة الحيوية في المختبرات — الإصدار الرابع', 'Laboratory Biosafety Manual, 4th edition'], st: ['السلامة الحيوية في المختبرات', 'Laboratory biosafety'],
    s: ['منهجية تقييم المخاطر في المختبرات وإجراءات الاحتواء.', 'Risk-based approach to laboratory biosafety and containment.'] },
  { id: 'REF-03', type: 'ref', cat: 'ppe', pub: 'CDC', year: '2007', url: 'https://www.cdc.gov/infection-control/hcp/isolation-precautions/index.html',
    t: ['إرشادات احتياطات العزل', 'Guideline for Isolation Precautions'], st: ['احتياطات العزل', 'Isolation precautions'],
    s: ['الاحتياطات القياسية والاحتياطات المبنية على طريقة الانتقال.', 'Standard and transmission-based precautions.'] },
  { id: 'REF-04', type: 'ref', cat: 'env', pub: 'CDC', year: '2008', url: 'https://www.cdc.gov/infection-control/hcp/disinfection-and-sterilization/index.html',
    t: ['إرشادات التطهير والتعقيم في المنشآت الصحية', 'Guideline for Disinfection and Sterilization'], st: ['التطهير والتعقيم', 'Disinfection & sterilization'],
    s: ['اختيار المطهرات ومستويات التطهير والتعقيم.', 'Choosing disinfectants and levels of disinfection and sterilization.'] }
];
window.KCATS = {
  hh: ['نظافة الأيدي', 'Hand hygiene'], ppe: ['الحماية والعزل', 'PPE & isolation'], sharps: ['الأدوات الحادة', 'Sharps'],
  bio: ['السلامة الحيوية', 'Biosafety'], env: ['البيئة والتطهير', 'Environment'], waste: ['النفايات الطبية', 'Medical waste'], safety: ['الإسعافات والسلامة', 'First aid & safety']
};
