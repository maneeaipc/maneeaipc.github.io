/* بيانات افتراضية قابلة للمراجعة — لاحقًا يمكن استبدالها بملف JSON أو واجهة API */
window.MANEE_DATA = {
  // access: public = خدمة عامة | secured = نظام إداري يتطلب صلاحيات
  sections: [
    { id: 'about', icon: 'shield', access: 'public', status: 'live', href: 'department/', ar: ['التعريف بالقسم', 'الرؤية والرسالة والخدمات ونطاق العمل.'], en: ['About the Department', 'Vision, mission, services and scope.'] },
    { id: 'academy', icon: 'academy', access: 'public', status: 'live', href: 'academy/', ar: ['أكاديمية مَنيـع', 'مسارات تدريبية واختبارات وشهادات.'], en: ['MANEEA Academy', 'Training tracks, exams and certificates.'] },
    { id: 'lab', icon: 'lab', access: 'public', status: 'live', href: 'lab/', ar: ['مختبر مَنيـع التفاعلي', 'ألعاب تعليمية واكتشاف الأخطاء ومحاكاة التفشي.'], en: ['MANEEA Interactive Lab', 'Learning games, error spotting and outbreak simulation.'] },
    { id: 'knowledge', icon: 'book', access: 'public', status: 'live', href: 'knowledge/', ar: ['مركز المعرفة', 'السياسات والأدلة والمراجع العلمية.'], en: ['Knowledge Hub', 'Policies, guidelines and scientific references.'] },
    { id: 'awareness', icon: 'megaphone', access: 'public', status: 'live', href: 'awareness/', ar: ['التثقيف الصحي', 'سؤال اليوم والمقاطع والبطاقات التوعوية.'], en: ['Health Education', 'Daily question, videos and awareness cards.'] },
    { id: 'biosafety', icon: 'biohazard', access: 'public', status: 'live', href: 'biosafety/', ar: ['السلامة والأمن البيولوجي', 'مستويات الاحتواء وإدارة الانسكابات والنفايات.'], en: ['Biosafety & Biosecurity', 'Containment levels, spills and waste.'] },
    { id: 'innovation', icon: 'bulb', access: 'public', status: 'live', href: 'innovation/', ar: ['الابتكار والمبادرات', 'استقبال المقترحات وتطوير الأفكار.'], en: ['Innovation & Initiatives', 'Proposals and idea development.'] },
    { id: 'ambassadors', icon: 'ambassadors', access: 'public', status: 'live', href: 'ambassadors/', ar: ['سفراء مكافحة العدوى', 'شبكة السفراء والأنشطة والتكريم.'], en: ['IPC Ambassadors', 'Ambassador network, activities and recognition.'] },
    { id: 'cbahi', icon: 'checklist', access: 'public', status: 'live', href: 'cbahi/', ar: ['جاهزية معايير سباهي', 'أسئلة المقيّمين وقائمة تحقق اللجان.'], en: ['CBAHI Readiness', 'Surveyor questions and committee checklist.'] },
    { id: 'contact', icon: 'mail', access: 'public', status: 'live', href: 'contact/', ar: ['تواصل معنا', 'قنوات التواصل والاستفسارات والإبلاغ عن ملاحظة.'], en: ['Contact us', 'Channels, inquiries and observation reports.'] },
  ],
  facts: [
    ['فرك اليدين بالمطهر الكحولي يستغرق 20–30 ثانية، وغسلهما بالماء والصابون 40–60 ثانية.', 'Alcohol hand rub takes 20–30 seconds; washing with soap and water takes 40–60 seconds.'],
    ['تُستبدل حاوية الأدوات الحادة عند امتلائها إلى ثلاثة أرباعها.', 'Replace sharps containers when they are three-quarters full.'],
    ['ارتداء القفازات لا يغني عن تطهير اليدين قبل لبسها وبعد خلعها.', 'Gloves never replace hand hygiene before donning and after removal.']
  ]
};
