/* أكاديمية مَنيـع — محتوى تعليمي افتراضي قابل للمراجعة والاعتماد.
   كل سؤال: [نص عربي، نص إنجليزي]، خيارات، رقم الإجابة الصحيحة، التفسير */
window.ACADEMY = [
  { id: 'hh', icon: 'hand', mins: 10, level: ['أساسي', 'Basic'],
    t: ['نظافة الأيدي', 'Hand Hygiene'],
    d: ['أهم إجراء منفرد للوقاية من العدوى المرتبطة بالرعاية الصحية.', 'The single most important measure to prevent healthcare-associated infections.'],
    pts: [
      ['اللحظات الخمس: قبل لمس المريض، قبل الإجراء النظيف، بعد التعرض لسوائل الجسم، بعد لمس المريض، بعد لمس محيطه.', 'The 5 Moments: before patient contact, before aseptic task, after body fluid exposure, after patient contact, after touching surroundings.'],
      ['الفرك بالمطهر الكحولي 20–30 ثانية، والغسل بالماء والصابون 40–60 ثانية.', 'Alcohol rub for 20–30 seconds; soap-and-water wash for 40–60 seconds.'],
      ['يُفضّل الماء والصابون عند اتساخ اليدين بشكل ظاهر.', 'Use soap and water when hands are visibly soiled.'],
      ['القفازات لا تغني عن نظافة الأيدي، والأظافر الصناعية غير مسموحة.', 'Gloves never replace hand hygiene; artificial nails are not allowed.']
    ],
    q: [
      [['كم مدة فرك اليدين بالمطهر الكحولي؟', 'How long should an alcohol hand rub take?'], [['10 ثوانٍ', '10 seconds'], ['20–30 ثانية', '20–30 seconds'], ['دقيقة كاملة', 'A full minute'], ['دقيقتان', 'Two minutes']], 1, ['المدة الموصى بها 20–30 ثانية حتى تجف اليدان.', 'The recommended time is 20–30 seconds, until hands are dry.']],
      [['متى يُفضّل الغسل بالماء والصابون بدل المطهر؟', 'When is soap and water preferred over hand rub?'], [['عند اتساخ اليدين بشكل ظاهر', 'When hands are visibly soiled'], ['قبل كل لمس للمريض', 'Before every patient contact'], ['بعد استخدام الحاسوب', 'After using a computer'], ['لا فرق بينهما', 'There is no difference']], 0, ['المطهر الكحولي لا يزيل الأوساخ الظاهرة، لذا يُستخدم الماء والصابون.', 'Alcohol rub does not remove visible dirt, so soap and water are needed.']],
      [['أي مما يلي ليس من اللحظات الخمس؟', 'Which of these is NOT one of the 5 Moments?'], [['قبل لمس المريض', 'Before touching a patient'], ['بعد التعرض لسوائل الجسم', 'After body fluid exposure'], ['قبل دخول المكاتب الإدارية', 'Before entering admin offices'], ['بعد لمس محيط المريض', 'After touching patient surroundings']], 2, ['اللحظات الخمس مرتبطة بنقاط الرعاية حول المريض.', 'The 5 Moments relate to points of care around the patient.']],
      [['هل يغني لبس القفازات عن نظافة الأيدي؟', 'Do gloves replace hand hygiene?'], [['نعم دائمًا', 'Yes, always'], ['لا، تُطهّر اليدان قبل اللبس وبعد الخلع', 'No — clean hands before donning and after removal'], ['فقط مع القفازات المعقمة', 'Only with sterile gloves'], ['فقط في غرف العزل', 'Only in isolation rooms']], 1, ['قد تتلوث اليدان عبر ثقوب دقيقة أو أثناء الخلع.', 'Hands can be contaminated through micro-holes or during removal.']],
      [['الأظافر الصناعية لمقدمي الرعاية:', 'Artificial nails for care providers are:'], [['مسموحة إن كانت قصيرة', 'Allowed if short'], ['غير مسموحة لأنها تحمل الميكروبات', 'Not allowed — they harbour microbes'], ['مسموحة مع القفازات', 'Allowed with gloves'], ['لا تأثير لها', 'Of no concern']], 1, ['ارتبطت الأظافر الصناعية بتفشيات عدوى، لذا تُمنع في الرعاية المباشرة.', 'Artificial nails have been linked to outbreaks and are not permitted in direct care.']]
    ] },
  { id: 'ppe', icon: 'shield', mins: 12, level: ['أساسي', 'Basic'],
    t: ['معدات الحماية الشخصية', 'Personal Protective Equipment'],
    d: ['اختيار المعدات المناسبة ولبسها وخلعها بأمان.', 'Selecting, donning and doffing PPE safely.'],
    pts: [
      ['اللبس: نظافة اليدين ← الرداء ← الكمامة ← النظارة ← القفازات.', 'Donning: hand hygiene → gown → mask → eyewear → gloves.'],
      ['الخلع: القفازات ← النظارة ← الرداء ← الكمامة ← نظافة اليدين.', 'Doffing: gloves → eyewear → gown → mask → hand hygiene.'],
      ['جهاز التنفس N95 لاحتياطات الانتقال الهوائي مع اختبار الملاءمة.', 'N95 respirators for airborne precautions, with fit testing.'],
      ['تُختار المعدات حسب طريقة الانتقال وتقييم المخاطر.', 'Choose PPE by transmission route and risk assessment.']
    ],
    q: [
      [['ما الترتيب الصحيح للبس المعدات؟', 'What is the correct donning order?'], [['القفازات ← الرداء ← الكمامة ← النظارة', 'Gloves → gown → mask → eyewear'], ['الرداء ← الكمامة ← النظارة ← القفازات', 'Gown → mask → eyewear → gloves'], ['الكمامة ← القفازات ← الرداء ← النظارة', 'Mask → gloves → gown → eyewear'], ['النظارة ← الرداء ← القفازات ← الكمامة', 'Eyewear → gown → gloves → mask']], 1, ['القفازات أخيرًا لتغطي أكمام الرداء.', 'Gloves go on last to cover the gown cuffs.']],
      [['ما أول ما يُخلع؟', 'What is removed first?'], [['القفازات', 'Gloves'], ['الكمامة', 'Mask'], ['النظارة', 'Eyewear'], ['الرداء', 'Gown']], 0, ['القفازات هي الأكثر تلوثًا.', 'Gloves are the most contaminated item.']],
      [['ما آخر ما يُخلع قبل نظافة اليدين؟', 'What is removed last before hand hygiene?'], [['الرداء', 'Gown'], ['القفازات', 'Gloves'], ['الكمامة / جهاز التنفس', 'Mask / respirator'], ['النظارة', 'Eyewear']], 2, ['تُخلع الكمامة أخيرًا من الأربطة لحماية الجهاز التنفسي.', 'The mask comes off last, by the ties, to protect the airway.']],
      [['متى يُستخدم جهاز التنفس N95؟', 'When is an N95 respirator required?'], [['مع كل المرضى', 'With all patients'], ['في احتياطات الانتقال الهوائي مثل السل', 'For airborne precautions, e.g. TB'], ['في الاحتياطات التلامسية فقط', 'For contact precautions only'], ['عند قياس الضغط', 'When taking blood pressure']], 1, ['يُستخدم N95 للأمراض المنقولة بالهواء.', 'N95 is used for airborne-transmitted diseases.']],
      [['لماذا يُجرى اختبار الملاءمة لجهاز N95؟', 'Why is N95 fit testing done?'], [['للتأكد من إحكامه على الوجه', 'To confirm a tight face seal'], ['لتحديد لونه', 'To choose its colour'], ['لتقليل سعره', 'To reduce its cost'], ['ليس ضروريًا', 'It is not necessary']], 0, ['الجهاز غير المحكم يسمح بتسرب الهواء الملوث.', 'A poorly fitted respirator lets contaminated air leak in.']]
    ] },
  { id: 'sharps', icon: 'rounds', mins: 8, level: ['أساسي', 'Basic'],
    t: ['سلامة الأدوات الحادة', 'Sharps Safety'],
    d: ['الوقاية من إصابات الوخز والتعامل الصحيح معها.', 'Preventing needlestick injuries and responding correctly.'],
    pts: [
      ['يُمنع إعادة تغطية الإبر باليدين.', 'Never recap needles by hand.'],
      ['يتخلص المستخدم من الأداة الحادة فور استخدامها.', 'The user disposes of the sharp immediately after use.'],
      ['تُستبدل الحاوية عند امتلائها إلى ¾ سعتها.', 'Replace the container at ¾ capacity.'],
      ['عند الوخز: اغسل بالماء والصابون دون عصر، وأبلغ فورًا.', 'After a stick: wash with soap and water, do not squeeze, report immediately.']
    ],
    q: [
      [['إعادة تغطية الإبرة المستعملة باليدين:', 'Recapping a used needle by hand is:'], [['مسموحة بحذر', 'Allowed with care'], ['ممنوعة', 'Prohibited'], ['مسموحة للممرضين فقط', 'Allowed for nurses only'], ['ضرورية قبل التخلص', 'Required before disposal']], 1, ['إعادة التغطية من أكثر أسباب إصابات الوخز.', 'Recapping is a leading cause of needlestick injuries.']],
      [['متى تُستبدل حاوية الأدوات الحادة؟', 'When is a sharps container replaced?'], [['عند امتلائها تمامًا', 'When completely full'], ['عند ¾ سعتها', 'At ¾ capacity'], ['كل شهر', 'Monthly'], ['عند فتحها', 'Once opened']], 1, ['الامتلاء الزائد يعرّض المستخدم للوخز.', 'Overfilling exposes the user to injury.']],
      [['ما أول إجراء بعد وخز إبرة؟', 'What is the first action after a needlestick?'], [['عصر الجرح بقوة', 'Squeeze the wound hard'], ['غسل الموضع بالماء والصابون ثم الإبلاغ فورًا', 'Wash with soap and water, then report immediately'], ['تجاهله إن كان صغيرًا', 'Ignore it if small'], ['الإبلاغ نهاية المناوبة', 'Report at end of shift']], 1, ['الإبلاغ الفوري يتيح تقييم الحاجة للعلاج الوقائي في الوقت المناسب.', 'Immediate reporting allows timely post-exposure assessment.']],
      [['من المسؤول عن التخلص من الأداة الحادة؟', 'Who disposes of a used sharp?'], [['عامل النظافة', 'Housekeeping'], ['المستخدم نفسه فور الاستخدام', 'The user, immediately after use'], ['الممارس الصحي', 'The healthcare practitioner'], ['أي شخص', 'Anyone']], 1, ['نقل الأداة بين الأشخاص يزيد خطر الإصابة.', 'Passing sharps between people raises the risk.']],
      [['أين توضع حاوية الأدوات الحادة؟', 'Where should a sharps container be placed?'], [['على الأرض', 'On the floor'], ['قريبة من نقطة الاستخدام وفي مستوى مناسب', 'Close to the point of use at a safe height'], ['في المستودع', 'In the storeroom'], ['خارج الغرفة', 'Outside the room']], 1, ['القرب من نقطة الاستخدام يقلل نقل الأداة المكشوفة.', 'Proximity reduces carrying exposed sharps.']]
    ] },
  /* ---------- المستوى الثاني: السلامة الحيوية في المختبر (من محتوى صفحة السلامة والأمن البيولوجي المعتمد) ---------- */
  { id: 'risk', icon: 'shield', mins: 10, level: ['متقدم', 'Advanced'],
    t: ['تقييم المخاطر ومستويات السلامة الحيوية', 'Risk Assessment & Biosafety Levels'],
    d: ['كيف تُحدَّد ضوابط العمل المخبري حسب الخطورة الفعلية.', 'How laboratory controls are set according to the actual risk.'],
    src: ['المرجع الوطني: وقاية — الدليل الوطني للسلامة والأمن الحيوي في المختبرات · المرجع الداعم: دليل منظمة الصحة العالمية للسلامة الحيوية (الإصدار الرابع) ودليل BMBL.', 'National reference: Weqaya — National Laboratory Biosafety & Biosecurity Manual · Supporting: WHO Laboratory Biosafety Manual (4th ed.) and BMBL.'],
    pts: [
      ['السلامة الحيوية تحمي الناس والبيئة من العوامل البيولوجية، والأمن البيولوجي يحمي المواد البيولوجية من الوصول غير المصرّح به أو الفقد أو السرقة أو سوء الاستخدام.', 'Biosafety protects people and the environment from biological agents; biosecurity protects biological materials from unauthorized access, loss, theft or misuse.'],
      ['تقييم المخاطر هو الأساس: تُحدَّد الضوابط حسب العامل البيولوجي والإجراء نفسه (مثل توليد الرذاذ واستخدام الأدوات الحادة) وكفاءة العاملين والمعدات المتاحة.', 'Risk assessment comes first: controls depend on the agent, the procedure itself (such as aerosol generation or sharps use), staff competence and the equipment available.'],
      ['مستويات السلامة الحيوية من BSL-1 إلى BSL-4 تزداد صرامتها مع خطورة العوامل، وBSL-3 للعوامل التي قد تسبب مرضًا خطيرًا عبر الاستنشاق مثل السل.', 'Biosafety levels BSL-1 to BSL-4 grow stricter with agent hazard; BSL-3 is for agents that can cause serious disease by inhalation, such as TB.'],
      ['في BSL-2: تقييد الدخول أثناء العمل، وكابينة سلامة حيوية للإجراءات المولّدة للرذاذ، ومعدات حماية مناسبة، وتدريب موثق.', 'In BSL-2: restricted access during work, a biosafety cabinet for aerosol-generating procedures, suitable PPE and documented training.'],
      ['الممارسات الأساسية: لا أكل ولا شرب في المختبر، ولا سحب للسوائل بالفم بالماصة، ونظافة اليدين قبل المغادرة.', 'Core practices: no eating or drinking in the lab, no mouth pipetting, and hand hygiene before leaving.']
    ],
    q: [
      [['ما الفرق بين السلامة الحيوية والأمن البيولوجي؟', 'What is the difference between biosafety and biosecurity?'], [['السلامة الحيوية تحمي الناس والبيئة، والأمن البيولوجي يمنع الوصول غير المصرّح به للمواد وفقدها وسوء استخدامها', 'Biosafety protects people and the environment; biosecurity prevents unauthorized access, loss and misuse of materials'], ['لا فرق، هما اسمان لشيء واحد', 'None — they are two names for the same thing'], ['الأمن البيولوجي خاص بالنفايات فقط', 'Biosecurity is only about waste'], ['السلامة الحيوية تخص الحريق والكهرباء', 'Biosafety is about fire and electricity']], 0, ['الأولى تحمي الناس من العوامل، والثانية تحمي العوامل من سوء الاستخدام.', 'One protects people from agents; the other protects agents from misuse.']],
      [['ما الذي يحدد الضوابط المطلوبة لعمل مخبري معيّن؟', 'What determines the controls needed for a laboratory task?'], [['لون المعطف', 'The colour of the lab coat'], ['تقييم المخاطر للعامل البيولوجي والإجراء', 'A risk assessment of the agent and the procedure'], ['عدد العاملين في المناوبة', 'The number of staff on shift'], ['مساحة المختبر فقط', 'Only the size of the lab']], 1, ['الضوابط تُبنى على تقييم المخاطر، فقد يحتاج إجراء في مختبر BSL-2 ضوابط معززة.', 'Controls follow the risk assessment; a task in a BSL-2 lab may need heightened controls.']],
      [['عامل قد يسبب مرضًا خطيرًا عبر الاستنشاق مثل السل يُتعامل معه في:', 'An agent that can cause serious disease by inhalation, such as TB, is handled in:'], [['BSL-1', 'BSL-1'], ['BSL-2', 'BSL-2'], ['BSL-3', 'BSL-3'], ['لا يحتاج احتواء', 'No containment needed']], 2, ['BSL-3 مخصص للعوامل الخطيرة المنتقلة عبر الهواء.', 'BSL-3 is for serious airborne agents.']],
      [['أي إجراء يتطلب كابينة سلامة حيوية في مختبر BSL-2؟', 'Which task needs a biosafety cabinet in a BSL-2 lab?'], [['كتابة التقرير', 'Writing the report'], ['الإجراءات المولّدة للرذاذ مثل الخلط بقوة', 'Aerosol-generating procedures such as vigorous mixing'], ['استلام عينة مغلقة من الناقل', 'Receiving a sealed specimen from the courier'], ['إدخال البيانات في النظام', 'Entering data into the system']], 1, ['الرذاذ أهم طريق للتعرض، والكابينة تحتويه.', 'Aerosols are a key exposure route, and the cabinet contains them.']],
      [['أي ممارسة ممنوعة في المختبر؟', 'Which practice is prohibited in the lab?'], [['نظافة اليدين قبل المغادرة', 'Hand hygiene before leaving'], ['سحب السوائل بالفم بالماصة', 'Mouth pipetting'], ['تغطية الجروح قبل العمل', 'Covering cuts before work'], ['لبس المعطف مغلقًا', 'Wearing the coat fully closed']], 1, ['السحب بالفم قد يُدخل العينة مباشرة إلى الجسم، فتُستخدم أدوات السحب الآلية دائمًا.', 'Mouth pipetting can take the specimen straight into the body; always use pipetting aids.']]
    ] },
  { id: 'bsc', icon: 'lab', mins: 10, level: ['متقدم', 'Advanced'],
    t: ['كابينة السلامة الحيوية', 'Biological Safety Cabinets'],
    d: ['كيف تحميك الكابينة، وكيف تستخدمها دون أن تُضعف حمايتها.', 'How the cabinet protects you, and how to use it without weakening that protection.'],
    src: ['المرجع الوطني: وقاية — الدليل الوطني للسلامة والأمن الحيوي في المختبرات · المرجع الداعم: دليل منظمة الصحة العالمية للسلامة الحيوية ودليل BMBL.', 'National reference: Weqaya — National Laboratory Biosafety & Biosecurity Manual · Supporting: WHO Laboratory Biosafety Manual and BMBL.'],
    pts: [
      ['كابينة الفئة الثانية تحمي العامل (هواء يدخل من الأمام)، والعينة (هواء نقي مفلتر بـHEPA ينزل على منطقة العمل)، والبيئة (الهواء الخارج يمر عبر فلتر HEPA).', 'A Class II cabinet protects the worker (inflow at the front), the specimen (HEPA-filtered downflow over the work area) and the environment (HEPA-filtered exhaust).'],
      ['شغّل الكابينة قبل العمل حسب تعليمات المصنّع، وطهّر الأسطح قبل العمل وبعده.', 'Run the cabinet before work as the manufacturer instructs, and disinfect surfaces before and after work.'],
      ['لا تحجب الفتحات الأمامية والخلفية، واعمل في عمق الكابينة بعيدًا عن الفتحة الأمامية.', 'Never block the front or rear grilles; work deep inside, away from the front opening.'],
      ['حرّك ذراعيك ببطء، وقلّل الأدوات داخل الكابينة حتى لا يضطرب تدفق الهواء.', 'Move your arms slowly and keep few items inside so the airflow is not disrupted.'],
      ['تحقق من تاريخ المعايرة قبل الاستخدام، فالكابينة لا تغني عن معدات الحماية والممارسات الجيدة.', 'Check the certification date before use — the cabinet does not replace PPE and good practice.']
    ],
    q: [
      [['ما الذي يحمي العينة من التلوث داخل كابينة الفئة الثانية؟', 'What protects the specimen from contamination in a Class II cabinet?'], [['هواء نقي مفلتر بـHEPA ينزل على منطقة العمل', 'HEPA-filtered clean air flowing down over the work area'], ['الزجاج الأمامي وحده', 'The front sash alone'], ['ضوء الأشعة فوق البنفسجية', 'The UV light'], ['القفازات', 'Gloves']], 0, ['التدفق الهابط المفلتر يحمي العينة، والهواء الداخل من الأمام يحمي العامل.', 'The filtered downflow protects the specimen; the front inflow protects the worker.']],
      [['أين تعمل داخل الكابينة؟', 'Where do you work inside the cabinet?'], [['عند الفتحة الأمامية مباشرة', 'Right at the front opening'], ['في عمق الكابينة بعيدًا عن الفتحة الأمامية', 'Deep inside, away from the front opening'], ['فوق الشبكة الأمامية', 'On the front grille'], ['خارجها ثم تُدخل العينة', 'Outside it, then move the specimen in']], 1, ['العمل في العمق يبقي الرذاذ داخل منطقة الحماية.', 'Working deep inside keeps aerosols within the protected zone.']],
      [['لماذا تحرك ذراعيك ببطء داخل الكابينة؟', 'Why move your arms slowly inside the cabinet?'], [['لتوفير الوقت', 'To save time'], ['حتى لا يضطرب تدفق الهواء الحامي', 'So the protective airflow is not disrupted'], ['لحماية الزجاج', 'To protect the glass'], ['لا يهم', 'It does not matter']], 1, ['الحركة السريعة تكسر ستارة الهواء وقد تُخرج الرذاذ.', 'Fast movements break the air curtain and can let aerosols escape.']],
      [['زميل وضع ملفات فوق الشبكة الأمامية للكابينة. ما الصحيح؟', 'A colleague placed files on the front grille. Which is right?'], [['صحيح، فهي تحمي المكان', 'Fine — it protects the space'], ['خطأ، لأنها تحجب الفتحات وتُضعف الحماية', 'Wrong — it blocks the grille and weakens protection'], ['صحيح إن كانت نظيفة', 'Fine if they are clean'], ['خطأ في BSL-3 فقط', 'Wrong only in BSL-3']], 1, ['حجب الفتحات يغيّر تدفق الهواء فيفقد العامل حمايته.', 'Blocking the grilles changes the airflow and removes the worker’s protection.']],
      [['قبل استخدام الكابينة تتحقق من:', 'Before using the cabinet, you check:'], [['تاريخ المعايرة وتشغيلها حسب تعليمات المصنّع', 'The certification date and running it as the manufacturer instructs'], ['لون الكابينة', 'The cabinet colour'], ['امتلائها بالأدوات، فكلما زادت كان أفضل', 'That it is full of supplies — the more the better'], ['أن الزجاج مرفوع لأعلى حد', 'That the sash is raised as high as possible']], 0, ['الكابينة غير المعايرة قد لا تعطي الحماية المتوقعة.', 'An uncertified cabinet may not give the expected protection.']]
    ] },
  { id: 'spill', icon: 'biohazard', mins: 8, level: ['متقدم', 'Advanced'],
    t: ['التعامل مع الانسكابات', 'Spill Response'],
    d: ['خطوات احتواء الانسكاب البيولوجي وتطهيره بأمان.', 'Steps to contain and disinfect a biological spill safely.'],
    src: ['المرجع الوطني: وقاية — الدليل الوطني للسلامة والأمن الحيوي في المختبرات · دليل BICSL — 2025 · المرجع الداعم: دليل منظمة الصحة العالمية للسلامة الحيوية.', 'National reference: Weqaya — National Laboratory Biosafety & Biosecurity Manual · BICSL Manual 2025 · Supporting: WHO Laboratory Biosafety Manual.'],
    pts: [
      ['نبّه الزملاء وأخلِ المنطقة.', 'Alert colleagues and clear the area.'],
      ['البس معدات الحماية المناسبة وأحضر حقيبة الانسكاب.', 'Put on suitable PPE and bring the spill kit.'],
      ['غطِّ الانسكاب بمادة ماصة، وضع المطهر من الأطراف إلى الداخل.', 'Cover the spill with absorbent material and apply disinfectant from the edges inward.'],
      ['اترك المطهر مدة التلامس المطلوبة حسب نوعه.', 'Leave the disinfectant for the contact time its type requires.'],
      ['اجمع الزجاج المكسور بملقط لا باليد، وتخلّص من المخلفات كنفايات بيولوجية، ونظّف مجددًا، ثم أبلغ ووثّق.', 'Pick up broken glass with forceps, never by hand; discard waste as biohazard, clean again, then report and document.']
    ],
    q: [
      [['ما أول خطوة عند انسكاب عينة بيولوجية؟', 'What is the first step after a biological spill?'], [['مسحه فورًا بمنديل', 'Wipe it straight away with a tissue'], ['تنبيه الزملاء وإخلاء المنطقة', 'Alert colleagues and clear the area'], ['إكمال العمل ثم التنظيف', 'Finish the work, then clean'], ['المغادرة دون إبلاغ', 'Leave without telling anyone']], 1, ['التنبيه أولًا يمنع تعرض الآخرين وانتشار التلوث.', 'Alerting first prevents others being exposed and contamination spreading.']],
      [['كيف يوضع المطهر على الانسكاب؟', 'How is disinfectant applied to a spill?'], [['من المنتصف إلى الأطراف', 'From the centre outward'], ['من الأطراف إلى الداخل', 'From the edges inward'], ['رشًّا في الهواء', 'Sprayed into the air'], ['لا يحتاج مطهرًا', 'No disinfectant is needed']], 1, ['البدء من الأطراف يمنع اتساع رقعة الانسكاب.', 'Starting at the edges stops the spill from spreading.']],
      [['كم تترك المطهر على الانسكاب؟', 'How long do you leave the disinfectant?'], [['ثوانٍ قليلة', 'A few seconds'], ['مدة التلامس المطلوبة لنوع المطهر', 'The contact time its type requires'], ['يُمسح فورًا', 'Wipe it off immediately'], ['يومًا كاملًا', 'A whole day']], 1, ['لكل مطهر مدة تلامس تضمن قتل الميكروبات.', 'Each disinfectant has a contact time that ensures microbes are killed.']],
      [['في الانسكاب زجاج مكسور. كيف تجمعه؟', 'There is broken glass in the spill. How do you collect it?'], [['باليد مع القفاز', 'By hand with gloves on'], ['بملقط أو أداة، ثم في حاوية الأدوات الحادة', 'With forceps or a tool, into the sharps container'], ['يُترك لعامل النظافة', 'Leave it for housekeeping'], ['في الكيس الأسود', 'Into the black bag']], 1, ['الزجاج قد يخترق القفاز ويسبب إصابة ملوثة.', 'Glass can cut through gloves and cause a contaminated injury.']],
      [['ماذا تفعل بعد تنظيف الانسكاب؟', 'What do you do after cleaning the spill?'], [['لا شيء', 'Nothing'], ['التخلص من المخلفات كنفايات بيولوجية ثم الإبلاغ والتوثيق', 'Discard the waste as biohazard, then report and document'], ['إعادة استخدام المواد الماصة', 'Reuse the absorbent material'], ['الإبلاغ فقط إذا حدثت إصابة', 'Report only if someone was injured']], 1, ['الإبلاغ يساعد على التقييم ومنع التكرار، حتى دون إصابة.', 'Reporting supports review and prevention, even with no injury.']]
    ] },
  { id: 'wastetr', icon: 'checklist', mins: 12, level: ['متقدم', 'Advanced'],
    t: ['النفايات الطبية ونقل العينات', 'Medical Waste & Specimen Transport'],
    d: ['فرز النفايات من المصدر، والتغليف الثلاثي لنقل العينات.', 'Segregating waste at source, and triple packaging for specimen transport.'],
    src: ['المرجع الوطني: النظام الموحد لإدارة نفايات الرعاية الصحية · وقاية — دليل إدارة النفايات الطبية الخطرة (2026) · وقاية — إرشادات نقل المواد البيولوجية.', 'National reference: GCC Unified System for Healthcare Waste · Weqaya — Hazardous Healthcare Waste Guide (2026) · Weqaya — Guidelines for Transport of Biological Substances.'],
    pts: [
      ['الفرز من المصدر حسب الترميز اللوني: الكيس الأسود للنفايات العامة، والكيس الأصفر للنفايات المعدية، والحاوية الصفراء المقاومة للثقب للأدوات الحادة.', 'Segregate at source by colour: black bag for general waste, yellow bag for infectious waste, yellow puncture-resistant container for sharps.'],
      ['المزارع الميكروبية تُعقّم بالأوتوكلاف ثم توضع في كيس أصفر، وبقايا العينات في حاوية مانعة للتسرب مع كيس أصفر.', 'Microbial cultures are autoclaved, then placed in a yellow bag; specimen residues go in a leak-proof container with a yellow bag.'],
      ['لا تملأ الحاويات فوق الحد، وأحكم غلقها وعلّمها، ووثّق نقلها إلى منطقة التخزين المؤقت.', 'Never overfill containers; seal and label them, and document transfer to temporary storage.'],
      ['تُنقل العينات في تغليف ثلاثي: وعاء أولي محكم مع مادة ماصة تكفي محتواه، ثم تغليف ثانوي مانع للتسرب، ثم صندوق خارجي صلب.', 'Specimens travel in triple packaging: a sealed primary container with enough absorbent, a leak-proof secondary packaging, then a rigid outer box.'],
      ['الصندوق الخارجي يحمل علامة UN3373 للمواد البيولوجية من الفئة B، وتوضع النماذج خارج التغليف الثانوي، ويكون النقل أفقيًا وبالحرارة المطلوبة.', 'The outer box carries the UN3373 mark for Category B biological substances; forms go outside the secondary packaging; transport upright at the required temperature.']
    ],
    q: [
      [['شاش ملوث بالدم يوضع في:', 'Blood-soaked gauze goes into:'], [['الكيس الأسود', 'The black bag'], ['الكيس الأصفر', 'The yellow bag'], ['سلة الأوراق', 'The paper bin'], ['حاوية الأدوات الحادة', 'The sharps container']], 1, ['النفايات المعدية تُفرز في الكيس الأصفر.', 'Infectious waste is segregated into the yellow bag.']],
      [['كيف يُتخلص من المزارع الميكروبية؟', 'How are microbial cultures disposed of?'], [['مباشرة في الكيس الأسود', 'Straight into the black bag'], ['تُعقّم بالأوتوكلاف ثم توضع في كيس أصفر', 'Autoclaved, then placed in a yellow bag'], ['تُغسل في المغسلة', 'Washed down the sink'], ['تُترك في الحاضنة', 'Left in the incubator']], 1, ['المزارع تحمل تركيزًا عاليًا من الميكروبات، فتُعالج قبل خروجها.', 'Cultures hold high microbial loads, so they are treated before leaving the lab.']],
      [['ما الذي يوضع مع الوعاء الأولي داخل التغليف؟', 'What goes with the primary container inside the packaging?'], [['مادة ماصة تكفي لامتصاص محتواه كاملًا', 'Enough absorbent material to soak up its entire contents'], ['نموذج الطلب', 'The request form'], ['ثلج مباشرة على الأنبوب', 'Ice placed directly on the tube'], ['لا شيء', 'Nothing']], 0, ['المادة الماصة تحتوي أي تسرب داخل التغليف.', 'The absorbent contains any leak inside the packaging.']],
      [['أين توضع نماذج الطلب عند نقل العينات؟', 'Where do request forms go when transporting specimens?'], [['داخل الوعاء الأولي', 'Inside the primary container'], ['ملفوفة حول الأنبوب', 'Wrapped around the tube'], ['خارج التغليف الثانوي', 'Outside the secondary packaging'], ['لا تُرسل', 'They are not sent']], 2, ['وضعها خارج التغليف الثانوي يحميها من التلوث إن تسربت العينة.', 'Keeping them outside the secondary packaging protects them if the specimen leaks.']],
      [['ما العلامة على الصندوق الخارجي للمواد البيولوجية من الفئة B؟', 'Which mark goes on the outer box for Category B biological substances?'], [['UN3373', 'UN3373'], ['UN1845', 'UN1845'], ['علامة «قابل للكسر» فقط', 'A “fragile” label only'], ['لا يحتاج علامة', 'No mark needed']], 0, ['UN3373 هي علامة المواد البيولوجية من الفئة B، أما UN1845 فللثلج الجاف.', 'UN3373 marks Category B biological substances; UN1845 is for dry ice.']]
    ] }
];

/* المستويات: الشهادة تُمنح للمستوى كاملًا، لا لكل وحدة.
   كل إجابة صحيحة = 10 نقاط (الوحدة 5 أسئلة = 50 نقطة)، وتكتمل الوحدة بـ 40 نقطة فأكثر،
   ويكتمل المستوى عند إكمال كل وحداته — فتُصدر شهادته. */
window.ACADEMY_PTS = { perQ: 10, ratio: 0.8 };
window.ACADEMY_LEVELS = [
  { id: 'l1', n: 1, mods: ['hh', 'ppe', 'sharps'],
    t: ['المستوى الأول: أساسيات مكافحة العدوى', 'Level 1: IPC Foundations'], path: ['أساسيات مكافحة العدوى', 'IPC Foundations'],
    d: ['الممارسات الأساسية التي يحتاجها كل عامل في المختبر يوميًا.', 'The core practices every laboratory worker needs every day.'] },
  { id: 'l2', n: 2, mods: ['risk', 'bsc', 'spill', 'wastetr'],
    t: ['المستوى الثاني: السلامة الحيوية في المختبر', 'Level 2: Laboratory Biosafety'], path: ['السلامة الحيوية في المختبر', 'Laboratory Biosafety'],
    d: ['وحدات متقدمة مبنية على الدليل الوطني للسلامة والأمن الحيوي.', 'Advanced units built on the national biosafety and biosecurity manual.'] }
];
