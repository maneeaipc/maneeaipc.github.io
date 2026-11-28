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
      [['من المسؤول عن التخلص من الأداة الحادة؟', 'Who disposes of a used sharp?'], [['عامل النظافة', 'Housekeeping'], ['المستخدم نفسه فور الاستخدام', 'The user, immediately after use'], ['الممرض المسؤول', 'The charge nurse'], ['أي شخص', 'Anyone']], 1, ['نقل الأداة بين الأشخاص يزيد خطر الإصابة.', 'Passing sharps between people raises the risk.']],
      [['أين توضع حاوية الأدوات الحادة؟', 'Where should a sharps container be placed?'], [['على الأرض', 'On the floor'], ['قريبة من نقطة الاستخدام وفي مستوى مناسب', 'Close to the point of use at a safe height'], ['في المستودع', 'In the storeroom'], ['خارج الغرفة', 'Outside the room']], 1, ['القرب من نقطة الاستخدام يقلل نقل الأداة المكشوفة.', 'Proximity reduces carrying exposed sharps.']]
    ] },
];
