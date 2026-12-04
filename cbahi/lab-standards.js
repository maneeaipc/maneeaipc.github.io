/* معايير مكافحة العدوى في المختبرات الطبية — ما يلاحظه المقيّم
   المصدر: دليل «معايير مكافحة العدوى في المختبرات الطبية» — إعداد أ. مطلق دخيل المالكي وشيرمان بخاري، قسم مكافحة العدوى بمختبر جدة الإقليمي.
   k: 'no' ممنوع · 'do' مطلوب · ask: يسأل عنه المقيّم أو يتحقق منه بنفسه */
window.LAB_STD = [
  { ic: 'flag', t: ['السلوك داخل الأقسام', 'Conduct in the sections'], r: [
    { k: 'no', t: ['الأكل والشرب ممنوعان قطعيًا، ومنها علب الماء وأكواب القهوة في الأدراج وعلى البنشات؛ ملاحظة قد تمنع شهادة الاعتماد.', 'No eating or drinking at all — including water bottles and coffee cups in drawers or on benches; a finding that can block accreditation.'], ask: true },
    { k: 'no', t: ['التدخين بكل أنواعه، ومنها السيجارة الإلكترونية وجميع منتجات التبغ، داخل المبنى وحوله.', 'Smoking of any kind — including e-cigarettes and all tobacco products — in and around the building.'] },
    { k: 'no', t: ['سحب المحاليل والعينات بالفم (Mouth pipetting).', 'Mouth pipetting of solutions or specimens.'] },
    { k: 'no', t: ['العلك واللبان.', 'Chewing gum.'] },
    { k: 'no', t: ['الأحذية المفتوحة أو ذات الكعب العالي.', 'Open-toed or high-heeled shoes.'], ask: true },
    { k: 'no', t: ['المجوهرات والإكسسوارات والساعات، والأظافر الطويلة.', 'Jewellery, accessories, watches and long nails.'] },
    { k: 'no', t: ['العدسات اللاصقة؛ وعند العذر الطبي تُلبس النظارة الواقية أثناء التعامل مع العينات.', 'Contact lenses — with a medical exemption, wear protective goggles when handling specimens.'] },
    { k: 'no', t: ['سلال النفايات المفتوحة داخل الأقسام الفنية؛ تُستبدل بحاويات مغلقة.', 'Open waste bins inside technical sections — use closed bins.'] }
  ] },
  { ic: 'hand', t: ['اليدان والمغاسل', 'Hands and sinks'], r: [
    { k: 'do', t: ['مغاسل نظيفة في كل قسم وعليها إرشادات طريقة غسل اليدين.', 'Clean sinks in every section with hand-washing instructions posted.'] },
    { k: 'do', t: ['صابون متوفر وعليه صحيفة بيانات السلامة (SDS).', 'Soap available, with its Safety Data Sheet (SDS).'] },
    { k: 'do', t: ['تمييز مغاسل اليدين عن مغاسل المحاليل بعلامات واضحة.', 'Hand-wash sinks clearly marked apart from solution sinks.'] },
    { k: 'do', t: ['أسفل المغسلة نظيف وخالٍ من أي محاليل أو مواد تنظيف.', 'The area under the sink is clean and free of solutions or cleaning materials.'] },
    { k: 'do', t: ['المقيّم يتوقع أن تغسل يديك وتطهّرهما أمامه بالطريقة الصحيحة وفي الوقت المناسب.', 'Surveyors expect to see you wash and sanitize your hands correctly and at the right time.'], ask: true },
    { k: 'do', t: ['معقّمات اليدين متوفرة على طاولات الاجتماعات وفي مكاتب رؤساء الأقسام.', 'Hand sanitizer on meeting tables and in heads’ offices.'] }
  ] },
  { ic: 'shield', t: ['معدات الحماية الشخصية', 'Personal protective equipment'], r: [
    { k: 'do', t: ['الكمامة والرداء والقفاز أساسية مع كل العينات والمرضى لكسر سلسلة العدوى.', 'Mask, gown and gloves are essential with all specimens and patients to break the chain of infection.'] },
    { k: 'do', t: ['واقي الوجه وكمامة N95 في قسم الدرن، أو عند الحاجة في بعض الانسكابات.', 'Face shield and N95 in the TB section, or when needed for some spills.'] },
    { k: 'do', t: ['توفير المعدات بكل المقاسات، وللضيوف والمقيّمين والمهندسين.', 'PPE in all sizes, also for guests, surveyors and engineers.'] },
    { k: 'do', t: ['معرفة التسلسل المعتمد للبس المعدات وخلعها.', 'Know the approved sequence for putting on and taking off PPE.'], ask: true },
    { k: 'do', t: ['المنطقة النظيفة تعني العمل دون معدات حماية، ولا تعني السماح بالأكل والشرب.', 'The clean area means working without PPE — it does not mean eating or drinking is allowed.'] },
    { k: 'do', t: ['معرفة الطريقة الصحيحة لاستخدام جهاز PAPR في قسم الدرن.', 'Know how to use the PAPR correctly in the TB section.'] }
  ] },
  { ic: 'lab', t: ['الأجهزة والمرافق', 'Equipment and facilities'], r: [
    { k: 'do', t: ['كابينة السلامة الحيوية: صيانة يومية ودورية، وحفظ تقارير تغيير الفلاتر والشهادات السارية، وتطهيرها بعد العمل ثم تشغيل UV.', 'Biosafety cabinet: daily and periodic maintenance, filter-change reports and valid certificates kept, disinfected after work then UV on.'], ask: true },
    { k: 'do', t: ['العمل داخل الكابينة من النظيف إلى الملوث: المواد النظيفة في جهة، والعمل في الوسط، وحاوية النفايات في الجهة الأخرى.', 'Work in the cabinet from clean to dirty: clean materials on one side, work in the centre, the waste container on the other side.'] },
    { k: 'do', t: ['ثلاجة العينات نظيفة ومرتبة ليسهل إخراج أي عينة، ومنفصلة عن ثلاجة المحاليل، مع متابعة الحرارة وتقارير الصيانة.', 'Specimen fridges clean and organised for easy retrieval, separate from reagent fridges, with temperature logs and maintenance reports.'] },
    { k: 'do', t: ['غرفة الضغط السلبي: متابعة يومية بنموذج خاص، وصيانة سنوية، وشهادة معايرة سارية.', 'Negative-pressure room: daily checks on a dedicated form, annual maintenance and a valid calibration certificate.'] },
    { k: 'no', t: ['دخول غرفة الضغط السلبي قبل التدريب الجيد ولبس كل معدات الحماية.', 'Entering the negative-pressure room before proper training and full PPE.'] },
    { k: 'do', t: ['علامة الخطر البيولوجي على كل المعدات التي قد تنقل العدوى.', 'The biohazard sign on all equipment that may transmit infection.'] }
  ] },
  { ic: 'biohazard', t: ['الحوادث والتعرض', 'Incidents and exposure'], r: [
    { k: 'do', t: ['محلول وحقيبة الانسكاب متوفران ويعرف الجميع مكانهما وطريقة استخدامهما، مع نموذج المتابعة؛ وبعد الاستخدام تقرير NCER لرئيس القسم ثم الجودة.', 'Spill solution and kit available, everyone knows where they are and how to use them, with the follow-up form; after use, an NCER report to the head of section then Quality.'] },
    { k: 'do', t: ['حقيبة الإسعافات الأولية متوفرة ومعروف مكانها، مع نموذج المتابعة الأسبوعي.', 'A first-aid kit available and its location known, with the weekly follow-up form.'] },
    { k: 'no', t: ['إعادة تغطية الإبرة بعد السحب؛ ممنوعة عالميًا وتعدّها مكافحة العدوى «جريمة».', 'Re-capping a needle after drawing blood — banned worldwide, and treated as a “crime” by infection control.'] },
    { k: 'no', t: ['رمي القفازات أو الشاش أو الأوراق أو المسحات الكحولية في حاوية الأدوات الحادة؛ فهي للأدوات الحادة فقط.', 'Putting gloves, gauze, paper or alcohol swabs in the sharps container — it is for sharps only.'], ask: true },
    { k: 'do', t: ['حاوية الأدوات الحادة في مكان الاستخدام، على سطح العمل أو بمستوى الخصر بعيدًا عن الممرات، ولا توضع على الأرض.', 'The sharps container at the point of use, on the work surface or at waist level away from walkways — never on the floor.'], ask: true },
    { k: 'no', t: ['هزّ حاوية الأدوات الحادة لكبس محتواها، أو ترك إبرة مستعملة دون التخلص منها قبل بدء مهمة أخرى.', 'Shaking the sharps container to settle its contents, or leaving a used needle unattended before starting another task.'] },
    { k: 'do', t: ['الإبرة الموجودة في غير مكانها تُلتقط بملقط أو بمجرفة وفرشاة إلى أقرب حاوية أدوات حادة، ويُبلَّغ المشرف.', 'A needle found out of place is picked up with forceps or a dustpan and brush into the nearest sharps container, and the supervisor is told.'] },
    { k: 'do', t: ['معرفة الطريقة الصحيحة لاستخدام غسيل العين اليدوي والأوتوماتيكي بعد التعرض للدم وسوائل الجسم.', 'Know how to use manual and automatic eyewash stations after blood or body-fluid exposure.'], ask: true }
  ] },
  { ic: 'rounds', t: ['النفايات والعينات والنظافة', 'Waste, specimens and cleaning'], r: [
    { k: 'do', t: ['النفايات الطبية مغلقة وفي الحاوية المخصصة لنوعها.', 'Medical waste closed and in the container for its type.'] },
    { k: 'do', t: ['ألوان الفرز: الكيس الأسود للنفايات العامة، والأصفر للمعدية، والحاوية الصفراء المقاومة للثقب للأدوات الحادة، والكيس الأحمر للأنسجة والأعضاء البشرية، والسوائل في حاوية محكمة مانعة للتسرب.', 'Segregation colours: black bag for general waste, yellow for infectious, yellow puncture-proof container for sharps, red bag for human tissue and body parts, liquids in a sealed leak-proof container.'], ask: true },
    { k: 'do', t: ['نقل العينات في حافظات مخصصة بدرجة الحرارة المطلوبة، وبوضع أفقي منعًا للانسكاب.', 'Specimens transported in dedicated carriers at the required temperature, laid horizontally to prevent spills.'] },
    { k: 'no', t: ['أن ينظف عامل النظافة الأجهزة الطبية والبنشات؛ الفني هو المسؤول عنها، والأجهزة حسب تعليمات الشركة المصنعة.', 'Housekeepers cleaning medical equipment or benches — the technician is responsible, and equipment follows the manufacturer’s instructions.'] },
    { k: 'do', t: ['مراقبة عامل النظافة وتنبيهه لمعدات الحماية وتطهير اليدين، وتوضيح الأماكن التي لا يُسمح له بتنظيفها.', 'Supervise housekeepers, remind them about PPE and hand hygiene, and show them where they may not clean.'] }
  ] },
  { ic: 'book', t: ['الوثائق والتدريب', 'Documents and training'], r: [
    { k: 'do', t: ['قراءة سياسات مكافحة العدوى وفهمها والتوقيع على ذلك.', 'Read and understand the infection-control policies, and sign that you have.'] },
    { k: 'do', t: ['ملف السياسات (ورقي أو إلكتروني) موجود في القسم ويعرف الجميع مكانه.', 'The policy file (paper or electronic) is in the section and everyone knows where it is.'], ask: true },
    { k: 'do', t: ['صورة شهادة BICSL في ملف كل موظف، وحمل بطاقة BICSL أثناء الدوام الرسمي.', 'A copy of each employee’s BICSL certificate in their file, and the BICSL card carried on duty.'] }
  ] }
];
/* مقاطع من مصادرنا المعتمدة لكل محور (مفاتيح VIDEOS في assets/js/vidbtn.js).
   مقاطع الدليل الأصلية (PAPR وحقيبة الانسكاب وغسيل العين) من قنوات خاصة أو شركات مصنّعة، فلم تُضف. */
window.LAB_STD_VID = { hand: 'rub', shield: 'labppe', lab: 'bscPrep,bscUse,bscDone', biohazard: 'bscSpill,gmpp3', rounds: 'pahoPack' };
/* طرق التواصل مع مكافحة العدوى بالمختبر */
window.LAB_CONTACT = [
  ['الاتصال المباشر على التحويلة 5555.', 'Call extension 5555.'],
  ['الحضور الشخصي لمكتب مكافحة العدوى.', 'Visit the IPC office in person.'],
  ['عن طريق رؤساء الأقسام والمشرفين، أو منسقي مكافحة العدوى بالأقسام.', 'Through heads of section and supervisors, or the IPC link staff in each section.']
];
/* انسكاب داخل جهاز الطرد المركزي */
window.LAB_CENTRIFUGE = [
  ['أوقف تشغيل الجهاز وانتظر 30 دقيقة.', 'Switch off the centrifuge and wait 30 minutes.'],
  ['أبلغ الزملاء في القسم والمشرف.', 'Alert colleagues in the section and the supervisor.'],
  ['البس معدات الحماية الشخصية.', 'Put on PPE.'],
  ['أزل أي زجاج مكسور بالملقط وارمه في حاوية الأدوات الحادة.', 'Remove broken glass with forceps into the sharps container.'],
  ['نظّف الانسكاب بمناديل ماصة للسوائل.', 'Clean up the spill with absorbent tissues.'],
  ['رش بخاخ التعقيم 70% على كل المناطق الملوثة.', 'Spray 70% disinfectant on all contaminated areas.'],
  ['إذا تعذّر الوصول للمناطق الملوثة اتصل بمهندس الصيانة الطبية واكتب طلب إصلاح.', 'If contaminated areas can’t be reached, call biomedical engineering and log a repair request.'],
  ['اغسل وعاء الطرد المركزي كاملًا وامسح بقية منطقة الانسكاب.', 'Wash the whole rotor bowl and wipe the rest of the spill area.'],
  ['اخلع معدات الحماية.', 'Remove PPE.'],
  ['أبلغ عن الحادث بتقرير NCER.', 'Report the incident on an NCER form.'],
  ['يكتب المهندس تقريرًا بالسماح باستخدام الجهاز، مع معايرته إذا احتاج فك بعض القطع.', 'Engineering issues a clearance report, calibrating the centrifuge if parts were dismantled.']
];
/* مسار التحويل بعد الوخز */
window.LAB_NSI = [
  ['يُحوَّل الممارس إلى مركز الأمراض المعدية بمستشفى شرق جدة فقط إذا كانت عينة المريض مصدر الوخز إيجابية للكبد الوبائي أو HIV.', 'The worker is referred to the Infectious Diseases Centre at East Jeddah Hospital only if the source patient’s sample is positive for hepatitis or HIV.'],
  ['المستندات: تقرير NCER وبطاقة الموظف، وخلال 24 ساعة من الوخز.', 'Documents: the NCER report and staff ID card, within 24 hours of the injury.'],
  ['إذا كانت نتيجة المصدر سليمة فلا حاجة للتحويل.', 'If the source result is negative, no referral is needed.']
];
