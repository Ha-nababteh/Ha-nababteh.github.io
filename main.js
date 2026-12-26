{
/* =====================================================================
   EDIT YOUR DETAILS HERE
   Leave a field empty ('') to hide it from the contact section.
   ===================================================================== */
const CONFIG = {
  email: 'hammamnababteh098@gmail.com',
  phone: '',   // shown as WhatsApp
  linkedin: 'https://www.linkedin.com/in/hammam-abd-alkader/',
  github: 'https://github.com/HammamAlnababteh',
  cv: ''   // replace this PDF to update your CV
};

const IMG = 'assets/img/';
const VID = 'assets/video/';

/* ---------- Interface text (English / Arabic) ---------- */
const T = {
  en: {
    'skip': 'Skip to content',
    'logo': 'Hammam',
    'nav.work': 'Work', 'nav.about': 'About', 'nav.exp': 'Experience', 'nav.certs': 'Certificates', 'nav.contact': 'Contact', 'nav.cv': 'CV',
    'lang': 'عربي', 'menu': 'Menu',
    'hero.kicker': 'Full-stack developer at Sukkari Investments · Amman, Jordan',
    'hero.name': 'Hammam\nAbedalkadeer',
    'hero.lead': 'I build production web applications with React, TypeScript, Node.js and PostgreSQL: the app your customers use, the dashboard your team runs, and the API that connects them.',
    'hero.cta1': 'See my work', 'hero.cta2': 'Get in touch', 'hero.cv': 'Download CV',
    'f1.n': '1+ yr', 'f1.l': 'of industry experience, from internships to production',
    'f2.n': '5', 'f2.l': 'projects below, each with a recorded demo',
    'f3.n': 'B.Sc.', 'f3.l': 'Computer Science (AI), Al al-Bayt University',
    'hero.cap': 'Luqma: QR ordering and restaurant management',
    'work.title': 'Selected work',
    'work.sub': 'Every project here is a working product, recorded in use. Press play to watch the demo, or open the screenshots.',
    'p.watch': 'Watch demo', 'p.latest': 'Latest', 'p.high': 'Highlights', 'p.shot': 'Screenshot', 'p.code': 'View code on GitHub',
    'about.title': 'About me',
    'about.cap': 'Amman, Jordan',
    'cur.play': 'Play', 'cur.view': 'View', 'pre.role': 'Full-stack developer · Portfolio',
    'about.alt': 'Portrait of Hammam Abedalkadeer',
    'about.p1': "I'm a full-stack developer with a B.Sc. in Computer Science specialising in Artificial Intelligence. At Sukkari Investments I build and maintain a production platform end to end: React dashboards, REST APIs and database schemas, payments, cloud storage and authentication.",
    'about.p2': 'I test what I ship with Playwright and Vitest, and I use AI tools such as Claude Code and Cursor to code, debug and review faster. Arabic is my native language, and I work professionally in English.',
    'sk.fe': 'Frontend', 'sk.be': 'Backend', 'sk.db': 'Data and storage', 'sk.test': 'Testing',
    'sk.ai': 'AI-assisted development', 'sk.tools': 'Tools and practices',
    'exp.title': 'Experience and education', 'exp.view': 'View certificate', 'exp.now': 'Current role',
    'certs.title': 'Certificates', 'certs.sub': 'Select a certificate to view it full size.',
    'contact.title': "Let's talk",
    'contact.p': 'Have a role or a project in mind? Email or LinkedIn is the fastest way to reach me.',
    'c.linkedin': 'LinkedIn', 'c.linkedin.s': 'Send me a message',
    'c.email': 'Email', 'c.phone': 'WhatsApp', 'c.github': 'GitHub',
    'c.cv': 'Download CV', 'c.cv.s': 'PDF, one page',
    'foot.made': 'Hammam Abedalkadeer', 'foot.top': 'Back to top',
    'lb.prev': 'Previous', 'lb.next': 'Next', 'lb.close': 'Close',
    'title': 'Hammam Abedalkadeer | Full-Stack Developer'
  },
  ar: {
    'skip': 'انتقل إلى المحتوى',
    'logo': 'همام',
    'nav.work': 'الأعمال', 'nav.about': 'نبذة', 'nav.exp': 'الخبرات', 'nav.certs': 'الشهادات', 'nav.contact': 'تواصل', 'nav.cv': 'CV',
    'lang': 'English', 'menu': 'القائمة',
    'hero.kicker': 'مطوّر Full-Stack في Sukkari Investments · عمّان، الأردن',
    'hero.name': 'همام\nعبد القادر',
    'hero.lead': 'أبني تطبيقات ويب تعمل في بيئة الإنتاج باستخدام React وTypeScript وNode.js وPostgreSQL: التطبيق الذي يستخدمه عملاؤك، ولوحة التحكم التي يديرها فريقك، والـ API الذي يربط بينهما.',
    'hero.cta1': 'شاهد أعمالي', 'hero.cta2': 'تواصل معي', 'hero.cv': 'تحميل السيرة الذاتية',
    'f1.n': '1+', 'f1.l': 'سنة خبرة عملية، من التدريب إلى بيئة الإنتاج',
    'f2.n': '5', 'f2.l': 'مشاريع معروضة بالأسفل، لكل منها فيديو',
    'f3.n': '2025', 'f3.l': 'بكالوريوس علم الحاسوب – ذكاء اصطناعي، جامعة آل البيت',
    'hero.cap': 'لقمة: نظام طلبات QR وإدارة المطاعم',
    'work.title': 'أعمال مختارة',
    'work.sub': 'كل مشروع هنا منتج يعمل فعلياً ومسجّل أثناء الاستخدام. اضغط «شاهد العرض» أو افتح صور المشروع.',
    'p.watch': 'شاهد العرض', 'p.latest': 'الأحدث', 'p.high': 'أبرز ما فيه', 'p.shot': 'صورة', 'p.code': 'شاهد الكود على GitHub',
    'about.title': 'نبذة عني',
    'about.cap': 'عمّان، الأردن',
    'cur.play': 'تشغيل', 'cur.view': 'عرض', 'pre.role': 'مطوّر Full-Stack · معرض أعمال',
    'about.alt': 'صورة همام عبد القادر',
    'about.p1': 'أنا مطوّر Full-Stack حاصل على بكالوريوس علم الحاسوب بتخصص الذكاء الاصطناعي. أعمل في Sukkari Investments على تطوير منصة تعمل في بيئة الإنتاج من البداية للنهاية: لوحات React، وREST APIs وتصميم قواعد البيانات، والدفع الإلكتروني، والتخزين السحابي، والمصادقة.',
    'about.p2': 'أختبر ما أطلقه باستخدام Playwright وVitest، وأستخدم أدوات الذكاء الاصطناعي مثل Claude Code وCursor لتسريع البرمجة وتتبّع الأخطاء ومراجعة الكود. العربية لغتي الأم، وأعمل بالإنجليزية بكفاءة مهنية.',
    'sk.fe': 'الواجهات', 'sk.be': 'الخوادم', 'sk.db': 'البيانات والتخزين', 'sk.test': 'الاختبار',
    'sk.ai': 'التطوير بمساعدة الذكاء الاصطناعي', 'sk.tools': 'أدوات وممارسات',
    'exp.title': 'الخبرات والتعليم', 'exp.view': 'عرض الشهادة', 'exp.now': 'عملي الحالي',
    'certs.title': 'الشهادات', 'certs.sub': 'اضغط على أي شهادة لعرضها بالحجم الكامل.',
    'contact.title': 'لنتحدث',
    'contact.p': 'عندك فرصة عمل أو مشروع؟ أسرع طريقة للتواصل معي عبر البريد الإلكتروني أو لينكد إن.',
    'c.linkedin': 'LinkedIn', 'c.linkedin.s': 'أرسل لي رسالة',
    'c.email': 'البريد الإلكتروني', 'c.phone': 'واتساب', 'c.github': 'GitHub',
    'c.cv': 'تحميل السيرة الذاتية', 'c.cv.s': 'ملف PDF من صفحة واحدة',
    'foot.made': 'همام عبد القادر', 'foot.top': 'إلى الأعلى',
    'lb.prev': 'السابق', 'lb.next': 'التالي', 'lb.close': 'إغلاق',
    'title': 'همام عبد القادر | مطوّر Full-Stack'
  }
};

/* ---------- Projects ---------- */
const PROJECTS = [
  {
    id: 'support-system', year: '2026', bar: 'support-system / supervisor',
    video: 'support-system.mp4', poster: 'support-poster.jpg', dur: '1:52',
    title: { en: 'Multi-Agent Customer Support', ar: 'دعم عملاء متعدد الوكلاء' },
    kind: { en: 'AI agents · Online store support', ar: 'وكلاء ذكاء اصطناعي · دعم متجر إلكتروني' },
    role: {
      en: 'Extended from an open-source project. I added the review desk, customer accounts, Arabic support and automated tests.',
      ar: 'مبني على مشروع مفتوح المصدر. أضفت مكتب المراجعة وحسابات العملاء ودعم العربية والاختبارات الآلية.'
    },
    summary: {
      en: "An AI support assistant for an online store, running on sample data. Customers ask about their orders and the store's policies in English or Arabic, and specialised agents look up the answer. The AI never approves a refund: that decision always goes to a person.",
      ar: 'مساعد دعم ذكي لمتجر إلكتروني، يعمل على بيانات تجريبية. يسأل العميل عن طلباته وسياسات المتجر بالعربية أو الإنجليزية، ويبحث وكلاء متخصصون عن الإجابة. لا يوافق الذكاء الاصطناعي على أي استرداد، فالقرار دائماً لإنسان.'
    },
    features: {
      en: [
        'Five agents built with LangGraph: supervisor, order, policy, approval and answer',
        'Uses the conversation to tell a question about cancelling from a request to cancel',
        'Policy answers found by meaning, using RAG with Titan embeddings and Pinecone',
        'Refund requests pause until a reviewer decides, then the same conversation continues',
        'Review desk showing the policy advice and each agent step behind a request',
        'Safety check before any agent runs, using fixed rules and NeMo Guardrails',
        'Customers see only their own orders, enforced in the database query'
      ],
      ar: [
        'خمسة وكلاء مبنيون بـ LangGraph: المشرف والطلبات والسياسات والموافقة والرد',
        'يميّز من سياق المحادثة بين السؤال عن الإلغاء وطلب الإلغاء نفسه',
        'إجابات السياسات بالبحث حسب المعنى (RAG) باستخدام Titan وPinecone',
        'يتوقف طلب الاسترداد حتى يقرر المراجع، ثم تكمل المحادثة نفسها',
        'مكتب مراجعة يعرض توصية السياسة وكل خطوة نفذها الوكلاء',
        'فحص أمان قبل تشغيل أي وكيل، بقواعد ثابتة وNeMo Guardrails',
        'يرى كل عميل طلباته فقط، والتحقق يتم في استعلام قاعدة البيانات'
      ]
    },
    tags: ['Python', 'FastAPI', 'LangGraph', 'AWS Bedrock', 'Pinecone', 'PostgreSQL', 'NeMo Guardrails', 'JavaScript', 'Docker'],
    repo: 'https://github.com/Ha-nababteh/Enterprise-Multi-Agent-Customer-Support-System',
    gallery: [
      { src: 'support-review.jpg', cap: { en: 'Review desk: a refund waiting for a decision', ar: 'مكتب المراجعة: طلب استرداد ينتظر القرار' } },
      { src: 'support-chat.jpg', cap: { en: 'Customer chat in Arabic', ar: 'محادثة العميل بالعربية' } },
      { src: 'support-poster.jpg', cap: { en: 'Supervisor: a policy question, not a cancellation', ar: 'المشرف: سؤال عن السياسة وليس طلب إلغاء' } },
      { src: 'support-policy.jpg', cap: { en: 'Policy agent: searching by meaning', ar: 'وكيل السياسات: البحث حسب المعنى' } },
      { src: 'support-guardrails.jpg', cap: { en: 'Guardrails: an unsafe message is refused', ar: 'فحص الأمان: رفض رسالة غير آمنة' } },
      { src: 'support-flow.jpg', cap: { en: 'How the agents connect', ar: 'كيف يرتبط الوكلاء ببعضهم' } }
    ]
  },
  {
    id: 'luqma', year: '2026', tall: true,
    video: 'luqma.mp4', poster: 'luqma-03.jpg', dur: '1:02',
    title: { en: 'Luqma', ar: 'لقمة' },
    kind: { en: 'SaaS · Restaurant ordering and management', ar: 'منصة SaaS · طلبات وإدارة المطاعم' },
    summary: {
      en: 'A complete QR ordering system for restaurants. Guests scan the code on their table, browse an Arabic and English menu and send their order, with no app to download. The staff side runs the kitchen, the bills and the reports in real time.',
      ar: 'نظام متكامل للطلب عبر QR في المطاعم. يمسح الزبون الكود على طاولته، ويتصفح قائمة بالعربية والإنجليزية، ويرسل طلبه دون تحميل أي تطبيق. أما الفريق فيدير المطبخ والفواتير والتقارير لحظياً.'
    },
    features: {
      en: [
        'Menu in Arabic and English with photos, prep times, sizes and extras',
        'Ordering from the table, paid by cash, card or CliQ',
        'Waiter calls with a reason: the bill, water, fresh coal',
        'Kitchen display that gets orders instantly, with sound alert and auto-print',
        "Closing a table's check with service charge and tax in one tap",
        'Reports on revenue, top dishes and the share of orders placed by QR',
        'Roles for managers, cashiers, waiters and kitchen staff'
      ],
      ar: [
        'قائمة بالعربية والإنجليزية مع الصور ووقت التحضير والأحجام والإضافات',
        'الطلب من الطاولة مباشرة، والدفع نقداً أو بالبطاقة أو عبر CliQ',
        'استدعاء النادل مع السبب: الفاتورة، ماء، تبديل الفحم',
        'شاشة مطبخ تستقبل الطلبات فوراً مع تنبيه صوتي وطباعة تلقائية',
        'إغلاق فاتورة الطاولة مع رسوم الخدمة والضريبة بضغطة واحدة',
        'تقارير عن الإيرادات والأطباق الأكثر مبيعاً ونسبة الطلبات عبر QR',
        'صلاحيات للمدير والكاشير والنادل وطاقم المطبخ'
      ]
    },
    tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Socket.IO', 'Tailwind CSS'],
    gallery: [
      { src: 'luqma-03.jpg', cap: { en: 'Menu with photos, in Arabic and English', ar: 'قائمة بالصور بالعربية والإنجليزية' } },
      { src: 'luqma-07.jpg', cap: { en: 'Choosing sizes and extras', ar: 'اختيار الحجم والإضافات' } },
      { src: 'luqma-10.jpg', cap: { en: 'Kitchen display system', ar: 'شاشة المطبخ' } },
      { src: 'luqma-14.jpg', cap: { en: "Closing a table's check", ar: 'إغلاق فاتورة الطاولة' } },
      { src: 'hero-dashboard.jpg', cap: { en: 'Reports and analytics', ar: 'التقارير والتحليلات' } },
      { src: 'luqma-19.jpg', cap: { en: 'Guest app, staff dashboard and real-time API', ar: 'تطبيق الزبائن ولوحة الفريق والـ API اللحظي' } }
    ]
  },
  {
    id: 'ezy-skills', year: '2026', bar: 'ezy-skills / courses',
    video: 'ezy-skills.mp4', poster: 'ezy-poster.jpg', dur: '5:07',
    title: { en: 'EZY Skills', ar: 'EZY Skills' },
    kind: { en: 'E-learning platform', ar: 'منصة تعليم إلكتروني' },
    summary: {
      en: 'A career up-skilling platform. Learners find a course, subscribe to a plan and start studying, while teachers and admins run everything from their own dashboards.',
      ar: 'منصة لتطوير المهارات المهنية. يجد المتعلم الدورة المناسبة ويشترك في خطة ويبدأ التعلم، بينما يدير المدرّسون والمشرفون كل شيء من لوحات تحكم خاصة بهم.'
    },
    features: {
      en: [
        'Course catalogue with search, status filters and sorting',
        'Course selector that suggests a path through a chat-style flow',
        "Subscription plans, with each learner's courses and approval status in My Plan",
        'Teacher dashboard: create courses, review enrollments, follow student stats',
        'Real-time chat between teachers and students with Socket.IO',
        'Admin dashboard: teachers, courses, enrollments and subscription plans',
        'JWT authentication with student, teacher and admin roles'
      ],
      ar: [
        'كتالوج دورات مع بحث وتصفية حسب الحالة وترتيب',
        'مساعد لاختيار الدورة يقترح المسار المناسب بأسلوب المحادثة',
        'خطط اشتراك، وصفحة «خطتي» تعرض دورات المتعلم وحالة الموافقة عليها',
        'لوحة المدرّس: إنشاء الدورات ومراجعة طلبات التسجيل ومتابعة إحصائيات الطلاب',
        'دردشة لحظية بين المدرّس والطلاب باستخدام Socket.IO',
        'لوحة المشرف: المدرّسون والدورات وطلبات التسجيل وخطط الاشتراك',
        'مصادقة JWT مع أدوار للطالب والمدرّس والمشرف'
      ]
    },
    tags: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL', 'Sequelize', 'Socket.IO', 'JWT'],
    repo: 'https://github.com/HammamAlnababteh/EZY',
    gallery: [
      { src: 'ezy-poster.jpg', cap: { en: 'Course catalogue', ar: 'كتالوج الدورات' } },
      { src: 'ezy-13.jpg', cap: { en: 'Choosing a course', ar: 'اختيار الدورة' } },
      { src: 'ezy-03.jpg', cap: { en: 'Chat-style course selector', ar: 'مساعد اختيار الدورة' } },
      { src: 'ezy-08.jpg', cap: { en: 'My Plan: subscription and courses', ar: 'خطتي: الاشتراك والدورات' } },
      { src: 'ezy-11.jpg', cap: { en: 'Teacher: managing enrollments', ar: 'المدرّس: إدارة طلبات التسجيل' } },
      { src: 'ezy-14.jpg', cap: { en: 'Admin dashboard', ar: 'لوحة تحكم المشرف' } }
    ]
  },
  {
    id: 'stylesync', year: '2025', bar: 'stylesync / booking',
    video: 'stylesync.mp4', poster: 'stylesync-poster.jpg', dur: '4:24',
    title: { en: 'StyleSync', ar: 'StyleSync' },
    kind: { en: 'Barbershop booking · Team of three', ar: 'حجز مواعيد صالون حلاقة · فريق من ثلاثة' },
    role: { en: 'My role: full-stack developer', ar: 'دوري: مطوّر Full-Stack' },
    summary: {
      en: 'An appointment booking app for a barbershop, built by a team of three at LTUC. Customers book in a few steps, barbers manage their schedule, and the admin runs services and staff.',
      ar: 'تطبيق لحجز المواعيد في صالون حلاقة، بنيناه كفريق من ثلاثة أشخاص في LTUC. يحجز الزبون بخطوات قليلة، ويدير الحلاق جدوله، ويتحكم المشرف بالخدمات والموظفين.'
    },
    features: {
      en: [
        'Step-by-step booking: services, barber, time, confirmation',
        "Live view of each barber's available time slots",
        'Upcoming and past bookings, with cancellation, reviews and ratings',
        'Barber dashboard with schedule, appointment status and performance stats',
        'Admin panel to manage barbers, services and pricing',
        'Register, log in and reset password, with JWT, bcrypt and role checks',
        'Profiles with avatar upload (Multer) and safe account deletion'
      ],
      ar: [
        'حجز على خطوات: الخدمة، ثم الحلاق، ثم الوقت، ثم التأكيد',
        'عرض مباشر للأوقات المتاحة لكل حلاق',
        'الحجوزات القادمة والسابقة، مع الإلغاء والتقييم',
        'لوحة للحلاق: الجدول وحالة المواعيد وإحصائيات الأداء',
        'لوحة للمشرف لإدارة الحلاقين والخدمات والأسعار',
        'تسجيل ودخول واستعادة كلمة المرور، مع JWT وbcrypt والتحقق من الصلاحيات',
        'ملفات شخصية مع رفع صورة (Multer) وحذف آمن للحساب'
      ]
    },
    tags: ['React', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'JWT', 'Multer'],
    repo: 'https://github.com/HammamAlnababteh/Haircut-Workshop',
    gallery: [
      { src: 'stylesync-poster.jpg', cap: { en: 'Choosing services, with a booking summary', ar: 'اختيار الخدمات مع ملخص الحجز' } },
      { src: 'stylesync-03.jpg', cap: { en: 'Confirming the booking', ar: 'تأكيد الحجز' } },
      { src: 'stylesync-06.jpg', cap: { en: 'Barber: updating appointment status', ar: 'الحلاق: تحديث حالة الموعد' } },
      { src: 'stylesync-10.jpg', cap: { en: 'Admin dashboard', ar: 'لوحة تحكم المشرف' } },
      { src: 'stylesync-11.jpg', cap: { en: 'Admin: managing services', ar: 'المشرف: إدارة الخدمات' } }
    ]
  },
  {
    id: 'flavor-table', year: '2025', bar: 'flavor-table / search',
    video: 'flavor-table.mp4', poster: 'flavor-poster.jpg', dur: '2:10',
    title: { en: 'Flavor Table', ar: 'Flavor Table' },
    kind: { en: 'Recipe finder', ar: 'تطبيق وصفات طعام' },
    summary: {
      en: 'A recipe web app with its own Node.js API. Search by ingredient, get a random idea, and save favourites to your account.',
      ar: 'تطبيق ويب للوصفات مع API خاص مبني بـ Node.js. ابحث بالمكونات، أو اطلب وصفة عشوائية، واحفظ وصفاتك المفضلة في حسابك.'
    },
    features: {
      en: [
        'Recipe search by ingredients through the Spoonacular API',
        'Random recipe generator',
        'Register and log in with JWT, with favourites saved per user',
        'Edit and remove saved recipes (full CRUD)',
        'Express server with routes, auth middleware and a PostgreSQL database',
        'Responsive layout for mobile and desktop'
      ],
      ar: [
        'البحث عن الوصفات حسب المكونات عبر Spoonacular API',
        'مولّد وصفات عشوائية',
        'إنشاء حساب وتسجيل دخول باستخدام JWT، مع حفظ المفضلة لكل مستخدم',
        'تعديل الوصفات المحفوظة وحذفها (CRUD كامل)',
        'خادم Express مع Routes وMiddleware للمصادقة وقاعدة بيانات PostgreSQL',
        'تصميم متجاوب للموبايل والكمبيوتر'
      ]
    },
    tags: ['Node.js', 'Express', 'PostgreSQL', 'JWT', 'JavaScript', 'HTML & CSS', 'Spoonacular API'],
    repo: 'https://github.com/HammamAlnababteh/flavor-table2',
    gallery: [
      { src: 'flavor-poster.jpg', cap: { en: 'Search results by ingredient', ar: 'نتائج البحث حسب المكونات' } },
      { src: 'flavor-07.jpg', cap: { en: 'Random recipe', ar: 'وصفة عشوائية' } },
      { src: 'flavor-11.jpg', cap: { en: 'Saved favourites', ar: 'الوصفات المفضلة' } },
      { src: 'flavor-00.jpg', cap: { en: 'Express server connected to PostgreSQL', ar: 'خادم Express متصل بـ PostgreSQL' } }
    ]
  }
];

/* ---------- Skills ---------- */
const SKILLS = [
  { t: 'sk.fe', items: ['React', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Redux', 'Vite', { en: 'Responsive and RTL design', ar: 'تصاميم متجاوبة وRTL' }] },
  { t: 'sk.be', items: ['Node.js', 'Express.js', 'REST APIs', 'Socket.IO', { en: 'Authentication and authorization', ar: 'المصادقة والصلاحيات' }, { en: 'Payment gateways', ar: 'بوابات الدفع' }] },
  { t: 'sk.db', items: ['PostgreSQL', 'MongoDB', 'SQL', 'Drizzle ORM', 'Google Cloud Storage'] },
  { t: 'sk.test', items: ['Playwright', 'Vitest', { en: 'API testing', ar: 'اختبار الـ API' }, { en: 'Debugging', ar: 'تتبّع الأخطاء' }, { en: 'Code review', ar: 'مراجعة الكود' }] },
  { t: 'sk.ai', items: ['Claude Code', 'Cursor', 'ChatGPT', { en: 'AI API integration', ar: 'ربط APIs الذكاء الاصطناعي' }, { en: 'Test generation', ar: 'توليد الاختبارات' }, { en: 'Refactoring', ar: 'إعادة هيكلة الكود' }] },
  { t: 'sk.tools', items: ['Git', 'GitHub', 'Postman', 'CI/CD', 'Replit', 'Agile', { en: 'MVC architecture', ar: 'معمارية MVC' }] }
];

/* ---------- Experience and education ---------- */
// `points` shows as a bullet list, `text` as a paragraph; `cert` links to CERTS below
const EXP = [
  {
    now: true,
    date: { en: 'Apr 2026 – Present', ar: 'نيسان 2026 – الآن' },
    title: { en: 'Full-stack developer', ar: 'مطوّر Full-Stack' },
    org: { en: 'Sukkari Investments', ar: 'Sukkari Investments' },
    points: {
      en: [
        'Develop and maintain a production web platform with React, TypeScript, Node.js, Express and PostgreSQL',
        'Build data-driven dashboards and reusable React components; design REST APIs and schemas with Drizzle ORM',
        'Integrate a payment gateway and Google Cloud Storage; implement authentication and authorization',
        'Write end-to-end and unit tests with Playwright and Vitest, fix production issues and deploy on Replit'
      ],
      ar: [
        'تطوير منصة ويب تعمل في بيئة الإنتاج وصيانتها باستخدام React وTypeScript وNode.js وExpress وPostgreSQL',
        'بناء لوحات بيانات ومكوّنات React قابلة لإعادة الاستخدام، وتصميم REST APIs وجداول قاعدة البيانات باستخدام Drizzle ORM',
        'ربط بوابة دفع وGoogle Cloud Storage، وتنفيذ المصادقة والصلاحيات',
        'كتابة اختبارات E2E واختبارات وحدات باستخدام Playwright وVitest، ومعالجة مشاكل بيئة الإنتاج والنشر على Replit'
      ]
    }
  },
  {
    date: { en: 'Jan – Apr 2026', ar: 'كانون الثاني – نيسان 2026' },
    title: { en: 'Full-stack developer intern (PERN stack)', ar: 'متدرّب مطوّر Full-Stack (PERN)' },
    org: { en: 'Ionbit · Design and development agency', ar: 'Ionbit · وكالة تصميم وتطوير' },
    text: {
      en: 'Built full-stack applications with PostgreSQL, Express, React and Node.js, including REST APIs and authentication, in an agile team. Awarded a certificate of appreciation at the end of the program.',
      ar: 'بناء تطبيقات متكاملة باستخدام PostgreSQL وExpress وReact وNode.js، تشمل REST APIs والمصادقة، ضمن فريق يعمل بمنهجية Agile. حصلت على شهادة تقدير في نهاية البرنامج.'
    },
    cert: 0
  },
  {
    date: { en: 'Oct 2025 – Jan 2026', ar: 'تشرين الأول 2025 – كانون الثاني 2026' },
    title: { en: 'Frontend developer intern (ERP system)', ar: 'متدرّب مطوّر واجهات أمامية (نظام ERP)' },
    org: { en: 'Otech', ar: 'Otech' },
    text: {
      en: 'Built reusable React components for an ERP system and connected them to backend APIs.',
      ar: 'بناء مكوّنات React قابلة لإعادة الاستخدام لنظام ERP وربطها مع الـ APIs الخلفية.'
    }
  },
  {
    date: { en: 'Jun – Dec 2025', ar: 'حزيران – كانون الأول 2025' },
    title: { en: 'Full-stack development training', ar: 'تدريب تطوير Full-Stack' },
    org: { en: 'Luminus Technical University College (LTUC)', ar: 'كلية لومينوس الجامعية التقنية (LTUC)' },
    text: {
      en: '334 accredited hours in Software Development – JavaScript. Built full-stack apps with the MERN and PERN stacks, working with MongoDB and PostgreSQL. StyleSync was built here as a team project.',
      ar: '334 ساعة معتمدة في تطوير البرمجيات – جافا سكريبت. بناء تطبيقات متكاملة باستخدام MERN وPERN، والعمل مع MongoDB وPostgreSQL. بنينا خلالها مشروع StyleSync كفريق.'
    },
    cert: 1
  },
  {
    date: { en: '2021 – 2025', ar: '2021 – 2025' },
    title: { en: 'B.Sc. in Computer Science – Artificial Intelligence', ar: 'بكالوريوس علم الحاسوب – الذكاء الاصطناعي' },
    org: { en: 'Al al-Bayt University', ar: 'جامعة آل البيت' },
    text: {
      en: 'Prince Hussein Bin Abdullah II Faculty of Information Technology.',
      ar: 'كلية الأمير الحسين بن عبدالله الثاني لتكنولوجيا المعلومات.'
    },
    cert: 2
  }
];

/* ---------- Certificates ---------- */
const CERTS = [
  { img: 'cert-ionbit.jpg', title: { en: 'Certificate of appreciation: full-stack web developer', ar: 'شهادة تقدير: مطوّر ويب Full-Stack' }, issuer: { en: 'Ionbit', ar: 'Ionbit' }, date: { en: 'April 2026', ar: 'نيسان 2026' } },
  { img: 'cert-ltuc.jpg', title: { en: 'Software Development – JavaScript, 334 hours', ar: 'تطوير البرمجيات – جافا سكريبت، 334 ساعة' }, issuer: { en: 'Luminus Technical University College', ar: 'كلية لومينوس الجامعية التقنية' }, date: { en: 'December 2025', ar: 'كانون الأول 2025' } },
  { img: 'cert-degree.jpg', title: { en: "Bachelor's degree in Computer Science", ar: 'شهادة البكالوريوس في علم الحاسوب' }, issuer: { en: 'Al al-Bayt University', ar: 'جامعة آل البيت' }, date: { en: 'June 2025', ar: 'حزيران 2025' } }
];

/* ---------- Icons ---------- */
const svg = (d, fill) => `<svg viewBox="0 0 24 24" width="20" height="20" ${fill ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true">${d}</svg>`;
const ICON = {
  play: svg('<path d="M8 5.5v13l10.5-6.5z"/>', true),
  arrow: '<svg class="ar" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  linkedin: svg('<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.84-2.05 3.79-2.05C20.6 8.65 21 11.2 21 14.5V21h-4v-5.8c0-1.4-.03-3.2-1.95-3.2-1.95 0-2.25 1.52-2.25 3.1V21H9z"/>', true),
  mail: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),
  phone: svg('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>'),
  github: svg('<path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/>', true),
  download: svg('<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>')
};

// one icon per skill group
const SKICON = {
  'sk.fe': svg('<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8M12 18v3M9.5 8.5 7 11l2.5 2.5M14.5 8.5 17 11l-2.5 2.5"/>'),
  'sk.be': svg('<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>'),
  'sk.db': svg('<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>'),
  'sk.test': svg('<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'),
  'sk.ai': svg('<path d="M11 3l1.8 4.7L17.5 9.5l-4.7 1.8L11 16l-1.8-4.7L4.5 9.5l4.7-1.8z"/><path d="M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8z"/>'),
  'sk.tools': svg('<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="8" r="2.5"/><path d="M6 8.5v7M18 10.5c0 4-6 3-10 5.8"/>')
};

/* ---------- Helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let lang = 'en';
try { lang = localStorage.getItem('lang') === 'ar' ? 'ar' : 'en'; } catch (e) {}
// a link ending in ?lang=ar (or ?lang=en) opens the site in that language
const qLang = new URLSearchParams(location.search).get('lang');
if (qLang === 'ar' || qLang === 'en') lang = qLang;
const t = k => T[lang][k] ?? T.en[k] ?? '';
const L = o => (o && typeof o === 'object' && !Array.isArray(o)) ? (o[lang] ?? o.en) : o;

/* ---------- Rendering ---------- */
function projectHTML(p, i) {
  const title = esc(L(p.title));
  const shots = p.gallery.map((g, k) =>
    `<button type="button" data-gal="${i}" data-k="${k}" aria-label="${esc(L(g.cap))}"><img src="${IMG}${g.src}" alt="" loading="lazy"></button>`).join('');
  return `<article class="proj${p.tall ? ' tall' : ''}${i % 2 ? ' flip' : ''}" id="${p.id}">
    <div class="media rv">
      <div class="frame">
        ${p.tall ? '' : `<div class="bar"><i></i><i></i><i></i><span>${esc(p.bar)}</span></div>`}
        <div class="screen">
          <img src="${IMG}${p.poster}" alt="${title}" ${i ? 'loading="lazy"' : ''}>
          <button type="button" class="play" data-play="${i}" aria-label="${esc(t('p.watch'))}: ${title}"><b><i>${ICON.play}</i>${esc(t('p.watch'))} · ${p.dur}</b></button>
        </div>
      </div>
      <div class="thumbs" style="--n:${p.gallery.length}">${shots}</div>
    </div>
    <div class="info rv" style="--d:.12s">
      <div class="meta"><span>${p.year}</span><span>${esc(L(p.kind))}</span>${i === 0 ? `<span class="new">${esc(t('p.latest'))}</span>` : ''}</div>
      <h3>${title}</h3>
      ${p.role ? `<p class="role">${esc(L(p.role))}</p>` : ''}
      <p>${esc(L(p.summary))}</p>
      <h4>${esc(t('p.high'))}</h4>
      <ul>${L(p.features).map((f, k) => `<li style="--i:${k}">${esc(f)}</li>`).join('')}</ul>
      <div class="tags">${p.tags.map((x, k) => `<span style="--i:${k + L(p.features).length}">${esc(x)}</span>`).join('')}</div>
      ${p.repo ? `<a class="link code" href="${esc(p.repo)}" target="_blank" rel="noopener">${ICON.github}${esc(t('p.code'))}${ICON.arrow}</a>` : ''}
    </div>
  </article>`;
}

function contactLinks() {
  const rows = [
    CONFIG.email && { href: 'mailto:' + CONFIG.email, icon: ICON.mail, b: t('c.email'), s: CONFIG.email },
    CONFIG.phone && { href: 'https://wa.me/' + CONFIG.phone.replace(/\D/g, ''), icon: ICON.phone, b: t('c.phone'), s: CONFIG.phone, ext: true },
    CONFIG.linkedin && { href: CONFIG.linkedin, icon: ICON.linkedin, b: t('c.linkedin'), s: t('c.linkedin.s'), ext: true },
    CONFIG.github && { href: CONFIG.github, icon: ICON.github, b: t('c.github'), s: CONFIG.github.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''), ext: true },
    CONFIG.cv && { href: CONFIG.cv, icon: ICON.download, b: t('c.cv'), s: t('c.cv.s'), dl: true }
  ].filter(Boolean);
  return rows.map((r, i) => `<li class="rv" style="--d:${i * .07}s"><a href="${esc(r.href)}"${r.ext ? ' target="_blank" rel="noopener"' : ''}${r.dl ? ' download' : ''}>
      <span class="ic">${r.icon}</span><span class="tx"><b>${esc(r.b)}</b><small>${esc(r.s)}</small></span>${ICON.arrow}</a></li>`).join('');
}

// headline split into letters (whole words in Arabic, so letters stay joined)
function split(text) {
  let n = 0;
  return text.split('\n').map(line => `<span class="ln" aria-hidden="true">${
    (lang === 'ar' ? line.split(' ') : [...line]).map((c, k, a) =>
      `<span class="ch" style="--i:${n++}">${esc(c)}</span>${lang === 'ar' && k < a.length - 1 ? ' ' : ''}`).join('')
  }</span>`).join('');
}

function render() {
  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t('title');
  document.querySelectorAll('[data-t]').forEach(el => { const v = t(el.dataset.t); if (v) el.textContent = v; });
  $('#lang').textContent = t('lang');
  $('#lang').lang = lang === 'ar' ? 'en' : 'ar';
  $('#menu').setAttribute('aria-label', t('menu'));
  $('#hname').innerHTML = split(t('hero.name'));
  $('#hname').setAttribute('aria-label', t('hero.name').replace('\n', ' '));
  if ($('#pre-name')) { $('#pre-name').innerHTML = split(t('hero.name')); $('#pre-role').textContent = t('pre.role'); }
  document.querySelectorAll('h2[data-t]').forEach(h => {
    h.innerHTML = t(h.dataset.t).split(' ').map((w, i) => `<span class="w"><span style="--i:${i}">${esc(w)}</span></span>`).join(' ');
  });
  $('#portrait-img').alt = t('about.alt');
  $('#lb-prev').setAttribute('aria-label', t('lb.prev'));
  $('#lb-next').setAttribute('aria-label', t('lb.next'));
  $('#lb-close').setAttribute('aria-label', t('lb.close'));
  $('#hero-in').href = CONFIG.linkedin;
  $('#hero-in').hidden = !CONFIG.linkedin;
  const cv = $('#cv'), cta2 = $('#hero-cta2');
  cv.hidden = !CONFIG.cv;
  if (CONFIG.cv) {
    cv.href = CONFIG.cv;
    cta2.href = CONFIG.cv;
    cta2.setAttribute('download', '');
    cta2.textContent = t('hero.cv');
  }

  $('#projects').innerHTML = PROJECTS.map(projectHTML).join('');

  $('#skills').innerHTML = SKILLS.map((g, i) => `<div class="skill spot rv" style="--d:${(i % 3) * .08}s"><h3><i>${SKICON[g.t] || ''}</i>${esc(t(g.t))}</h3><ul class="chips">${
    g.items.map((x, k) => `<li style="--i:${k}"${typeof x === 'object' ? ' class="t"' : ''}>${esc(L(x))}</li>`).join('')}</ul></div>`).join('');

  $('#tl').innerHTML = EXP.map(x => `<li class="rv spot">
      <div><time>${esc(L(x.date))}</time>${x.now ? `<br><span class="now">${esc(t('exp.now'))}</span>` : ''}</div>
      <div><h3>${esc(L(x.title))}</h3><p class="org">${esc(L(x.org))}</p>${
        x.points ? `<ul>${L(x.points).map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : `<p>${esc(L(x.text))}</p>`}</div>
      ${x.cert != null ? `<button type="button" class="link" data-cert="${x.cert}">${esc(t('exp.view'))}${ICON.arrow}</button>` : ''}
    </li>`).join('');

  $('#certs').innerHTML = CERTS.map((c, i) => `<button type="button" class="cert spot rv" style="--d:${i * .1}s" data-cert="${i}">
      <span class="pic"><img src="${IMG}${c.img}" alt="" loading="lazy"></span>
      <span class="txt"><b>${esc(L(c.title))}</b><span>${esc(L(c.issuer))} · ${esc(L(c.date))}</span></span>
    </button>`).join('');

  $('#clinks').innerHTML = contactLinks();
  $('#yr').textContent = new Date().getFullYear();
  reveal();
}

/* ---------- Lightbox ---------- */
const lb = $('#lb');
const lbImg = $('#lb img');
let lbList = [], lbI = 0;
function showLB() {
  const it = lbList[lbI];
  lbImg.src = it.src;
  lbImg.alt = it.cap;
  $('#lb-cap').textContent = it.cap;
  $('#lb-num').textContent = lbList.length > 1 ? `${lbI + 1} / ${lbList.length}` : '';
  $('#lb-prev').hidden = $('#lb-next').hidden = lbList.length < 2;
}
function openLB(list, i) {
  lbList = list; lbI = i; showLB();
  if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
}
const step = d => { lbI = (lbI + d + lbList.length) % lbList.length; showLB(); };
$('#lb-prev').addEventListener('click', () => step(-1));
$('#lb-next').addEventListener('click', () => step(1));
$('#lb-close').addEventListener('click', () => lb.close());
lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
document.addEventListener('keydown', e => {
  if (!lb.open || lbList.length < 2) return;
  const rtl = lang === 'ar';
  if (e.key === 'ArrowRight') step(rtl ? -1 : 1);
  if (e.key === 'ArrowLeft') step(rtl ? 1 : -1);
});

/* ---------- Clicks ---------- */
document.addEventListener('click', e => {
  const play = e.target.closest('[data-play]');
  if (play) {
    const p = PROJECTS[+play.dataset.play];
    const screen = play.parentElement;
    screen.innerHTML = `<video src="${VID}${p.video}" poster="${IMG}${p.poster}" controls autoplay playsinline preload="auto"></video>`;
    const v = screen.querySelector('video');
    const pr = v.play && v.play();
    if (pr && pr.catch) pr.catch(() => {});
    return;
  }
  const g = e.target.closest('[data-gal]');
  if (g) {
    const p = PROJECTS[+g.dataset.gal];
    openLB(p.gallery.map(x => ({ src: IMG + x.src, cap: `${L(p.title)} · ${L(x.cap)}` })), +g.dataset.k);
    return;
  }
  const c = e.target.closest('[data-cert]');
  if (c) {
    openLB(CERTS.map(x => ({ src: IMG + x.img, cap: `${L(x.title)} · ${L(x.issuer)}` })), +c.dataset.cert);
    return;
  }
  if (e.target.closest('.links a')) closeMenu();
});

// only one video plays at a time
document.addEventListener('play', e => {
  document.querySelectorAll('video').forEach(v => { if (v !== e.target) v.pause(); });
}, true);

/* ---------- Language and menu ---------- */
$('#lang').addEventListener('click', () => {
  lang = lang === 'ar' ? 'en' : 'ar';
  try { localStorage.setItem('lang', lang); } catch (e) {}
  render();
});
const header = $('header');
function closeMenu() { header.classList.remove('open'); $('#menu').setAttribute('aria-expanded', 'false'); }
$('#menu').addEventListener('click', () => {
  const open = header.classList.toggle('open');
  $('#menu').setAttribute('aria-expanded', String(open));
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

/* ---------- Motion ---------- */
const root = document.documentElement;
const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
root.classList.add('mready');

// reveal on scroll (render() below calls reveal())
const revealIO = (!reduce && 'IntersectionObserver' in window)
  ? new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); revealIO.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0 })
  : null;
function reveal() {
  document.querySelectorAll('.rv:not(.in)').forEach(el => revealIO ? revealIO.observe(el) : el.classList.add('in'));
}

render();

// technology strip
const TECH = ['React', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'Socket.IO', 'Tailwind CSS', 'Drizzle ORM', 'Playwright', 'Vitest', 'MongoDB', 'REST APIs', 'Claude Code'];
const track = $('#track');
const half = TECH.concat(TECH).map(x => `<span>${esc(x)}</span>`).join('');
track.innerHTML = half + half;

// count a number up with an ease-out curve
function countUp(el, to, ms, fmt) {
  const t0 = performance.now();
  const frame = now => {
    const k = Math.min(1, (now - t0) / ms);
    el.textContent = fmt(Math.round(to * (1 - Math.pow(1 - k, 3))));
    if (k < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

// intro: random code characters decode into the name, then a line of code types out
function typeTerminal() {
  const el = $('#scr'), cl = $('#cl'), word = 'Hammam', glyphs = '01{}[]<>/;=*$#&ABCDEFabcdef';
  const t0 = performance.now();
  const frame = now => {
    const e = now - t0;
    el.textContent = [...word].map((c, i) => e > 350 + i * 110 ? c : glyphs[Math.random() * glyphs.length | 0]).join('');
    if (e < 350 + word.length * 110) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  const code = 'const dev = new Developer("Hammam Abedalkadeer");';
  let k = 0;
  const type = () => {
    const s = code.slice(0, k);
    cl.innerHTML = esc(s).replace(/^const/, '<i class="kw">const</i>').replace(/new/, '<i class="kw">new</i>').replace(/Developer/, '<i class="fn">Developer</i>').replace(/(&quot;.*?(&quot;|$))/, '<i class="st">$1</i>') + '<span class="caret"></span>';
    if (k++ < code.length) setTimeout(type, 18);
  };
  setTimeout(type, 500);
}

// intro: counter runs, the panel lifts, then the hero plays in
const pre = $('.pre');
let heroStart = 0;
if (root.classList.contains('no-intro') || reduce || !pre) {
  root.classList.add('go');
  if (pre) pre.remove();
} else {
  try { sessionStorage.setItem('intro', '1'); } catch (e) {}
  typeTerminal();
  heroStart = 2500;
  setTimeout(() => root.classList.add('go'), heroStart);
  setTimeout(() => pre.remove(), 3600);
}

// hero figures count up as they appear
if (!reduce) {
  const facts = [...document.querySelectorAll('.facts b')]
    .map(b => ({ b, m: b.textContent.match(/^(\D*)(\d+)(.*)$/) }))
    .filter(x => x.m && +x.m[2] <= 100);
  facts.forEach(x => { x.b.textContent = x.m[1] + 0 + x.m[3]; });
  setTimeout(() => facts.forEach(x => countUp(x.b, +x.m[2], 1300, n => x.m[1] + n + x.m[3])), heroStart + 750);
}

// scroll: progress bar, header state, parallax, timeline rail
const prog = $('#prog'), portrait = $('#portrait'), hero = $('#hero'), tlw = $('.tlw'), railFill = $('#rail');
let lastY = window.scrollY, ticking = false, vel = 0;
function onScroll() {
  ticking = false;
  const y = window.scrollY, vh = innerHeight;
  const max = document.documentElement.scrollHeight - vh;
  prog.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
  const hh = hero.offsetHeight;
  header.classList.toggle('scrolled', y > 10);
  vel += y - lastY;
  lastY = y;

  const tr = tlw.getBoundingClientRect();
  railFill.style.setProperty('--tp', Math.max(0, Math.min(1, (vh * .6 - tr.top) / tr.height)).toFixed(3));
  document.querySelectorAll('.tl>li').forEach(li => li.classList.toggle('lit', li.getBoundingClientRect().top < vh * .6));

}
window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
window.addEventListener('resize', onScroll);
onScroll();

// back to top: the header is fixed, so #top never scrolls; scroll the window instead
document.querySelectorAll('.foot a[href="#top"]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
}));

// scrollspy: mark the section in view
if ('IntersectionObserver' in window) {
  const navLinks = [...document.querySelectorAll('.links a')];
  const spyIO = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    navLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['work', 'about', 'experience', 'certificates', 'contact'].forEach(id => { const s = document.getElementById(id); if (s) spyIO.observe(s); });
}

// one animation loop: cursor ring, hero glow, technology strip
const cursor = $('#cursor'), curLabel = $('#cur-label'), glow = $('#glow');
let mx = -100, my = -100, cx = -100, cy = -100;
let gtx = innerWidth * .68, gty = 340, gx = gtx, gy = gty;
let mqX = 0, mqDir = 1, mqOn = true, mqW = 0, lastT = performance.now();
const measure = () => { mqW = track.scrollWidth / 2; };
measure();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
window.addEventListener('resize', measure);
if ('IntersectionObserver' in window) {
  const mqIO = new IntersectionObserver(en => { mqOn = en[0].isIntersecting; });
  mqIO.observe($('.marquee'));
}
function tick(now) {
  const dt = Math.min(50, now - lastT);
  lastT = now;
  if (mqOn && mqW > 0) {
    mqX -= .03 * dt;
    if (mqX <= -mqW) mqX += mqW;
    if (mqX > 0) mqX -= mqW;
    track.style.transform = `translate3d(${mqX.toFixed(1)}px,0,0)`;
  }
  vel *= .9;
  requestAnimationFrame(tick);
}
if (!reduce) requestAnimationFrame(tick);

}
