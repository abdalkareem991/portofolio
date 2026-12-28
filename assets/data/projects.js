// Add projects here. Use category: "mobile", "web", or "automation".
// Leave demo, repo, or media empty when a project does not have a public link.
window.portfolioProjects = [
  {
    id: 'financialmind',
    category: 'mobile',
    title: 'FinancialMind (FinMind)',
    titleAr: 'FinancialMind (FinMind)',
    description:
      'A Flutter personal finance app that reads bank SMS notifications, extracts transaction details, and records them automatically, with accounts, debts, analytics, and an AI chat assistant.',
    descriptionAr:
      'تطبيق لإدارة المال بـFlutter يقرأ رسائل البنوك النصية، يحلل تفاصيل المعاملة ويسجلها تلقائياً، مع الحسابات والديون والتحليلات ومحادثة ذكاء اصطناعي.',
    status: 'Graduation project',
    statusAr: 'مشروع تخرج',
    technologies: ['Flutter', 'Dart', 'PostgreSQL', 'Regex101', 'AI Chat', 'Clean Architecture'],
    demo: '',
    repo: 'https://github.com/abdalkareem991/final_project',
    media: 'assets/images/financialmind/01-accounts.png',
    cardImage: 'assets/images/financialmind/financialmind-cover.png',
    gallery: [
      {
        src: 'assets/images/financialmind/01-accounts.png',
        alt: 'FinancialMind accounts and balances',
      },
      {
        src: 'assets/images/financialmind/02-all-transactions.png',
        alt: 'Automatically recorded transactions',
      },
      {
        src: 'assets/images/financialmind/03-analytics-expenses.jpg',
        alt: 'Expense analytics and reports',
      },
      {
        src: 'assets/images/financialmind/04-debt-tracking.jpg',
        alt: 'Debt tracking',
      },
      {
        src: 'assets/images/financialmind/05-transaction-details.jpg',
        alt: 'Transaction details and classification',
      },
      {
        src: 'assets/images/financialmind/06-ai-assistant.jpg',
        alt: 'Financial AI chat assistant',
      },
      {
        src: 'assets/images/financialmind/07-home-light-mode.jpg',
        alt: 'FinancialMind home screen in light mode',
      },
      {
        src: 'assets/images/financialmind/09-sms-notification.png',
        alt: 'Bank SMS notification and detected transaction',
      },
      {
        src: 'assets/images/financialmind/10-app-settings.png',
        alt: 'Application settings',
      },
      {
        src: 'assets/images/financialmind/11-tasks-agenda.png',
        alt: 'Tasks and agenda',
      },
    ],
    cover: 'finance',
    detailsAr: [
      {
        heading: 'الفكرة الأساسية',
        text: 'FinancialMind تطبيق موبايل لإدارة المال الشخصي. فكرته الأساسية تقليل إدخال المعاملات يدوياً عبر قراءة الرسائل النصية الواردة من البنوك وتحويل تفاصيلها إلى سجلات مالية داخل التطبيق.',
      },
      {
        heading: 'قراءة الرسائل وتحليلها تلقائياً',
        text: 'يحلل التطبيق نص الرسالة لاستخراج معلومات المعاملة مثل المبلغ ونوع العملية والبيانات المتاحة، ثم يسجلها تلقائياً لتظهر ضمن قائمة المعاملات. استُخدم Regex101 لتجربة أنماط المطابقة والتحقق منها أثناء بناء التحليل النصي.',
      },
      {
        heading: 'إدارة المال',
        text: 'تُظهر الصور شاشات للحسابات والأرصدة والمعاملات وتفاصيلها، إضافة إلى تتبع الديون وتقارير تحليل المصروفات. كما يتضمن التطبيق قائمة مهام وأجندة للتذكيرات والتنظيم.',
      },
      {
        heading: 'مساعد المحادثة',
        text: 'تتضمن الواجهات مساعد محادثة بالذكاء الاصطناعي لدعم المستخدم في الاستفسارات المتعلقة بإدارة المال، إلى جانب إعدادات التطبيق وخيارات العرض الفاتح والداكن.',
      },
      {
        heading: 'التقنيات والمنصة',
        text: 'بُني التطبيق باستخدام Flutter وDart، مع PostgreSQL للبيانات. قراءة الرسائل النصية وظيفة مرتبطة بمنصة الهاتف وأذوناتها؛ صفحة البورتفوليو تعرض صور المشروع ولا تشغّل التطبيق داخل المتصفح.',
      },
    ],
    detailsEn: [
      {
        heading: 'The core idea',
        text: 'FinancialMind is a mobile personal finance app. Its main goal is to reduce manual transaction entry by reading incoming bank text messages and turning their details into financial records in the app.',
      },
      {
        heading: 'Automatic SMS transaction parsing',
        text: 'The app analyzes message text to extract available transaction details, such as amount and transaction type, then records the result automatically in the transaction list. Regex101 was used to experiment with and validate matching patterns during parser development.',
      },
      {
        heading: 'Personal finance tools',
        text: 'The screenshots show accounts and balances, transaction history and details, debt tracking, and expense analytics. The app also includes a task list and agenda for reminders and organization.',
      },
      {
        heading: 'AI chat assistant',
        text: 'The interface includes an AI chat assistant for questions related to personal finance, alongside app settings and light and dark appearance options.',
      },
      {
        heading: 'Technology and platform',
        text: 'Built with Flutter and Dart, with PostgreSQL for data. SMS reading depends on mobile platform permissions; this portfolio page presents project screenshots and does not run the app in a browser.',
      },
    ],
  },
  {
    id: 'shortcut-customer-service',
    category: 'mobile',
    title: 'Quick Replies — Customer Service',
    titleAr: 'ردودي السريعة — خدمة العملاء',
    description:
      'A Flutter quick-reply manager for customer support, built primarily for phones with a companion wide-screen interface. Organize reusable replies, find them fast, and copy them into conversations.',
    descriptionAr:
      'تطبيق Flutter لإدارة الردود الجاهزة لخدمة العملاء، صُمم أساساً للهاتف مع واجهة مناسبة للشاشات الواسعة. رتّب الردود حسب الفئات، وابحث عنها بسرعة، وانسخها للمحادثات.',
    status: 'Mobile app · Web layout',
    statusAr: 'تطبيق هاتف · واجهة للشاشات الواسعة',
    technologies: ['Flutter', 'Dart', 'SQLite', 'RTL / LTR', 'JSON import / export'],
    demo: '',
    repo: 'https://github.com/abdalkareem991/shortcut-customer-service',
    media: 'assets/images/quick-replies/project-artwork.png',
    cardImage: 'assets/images/quick-replies/app-icon.png',
    coverLabel: 'APP ICON',
    coverLabelAr: 'أيقونة التطبيق',
    gallery: [
      {
        src: 'assets/images/quick-replies/app-icon.png',
        alt: 'Quick Replies app icon',
        altAr: 'أيقونة تطبيق ردودي السريعة',
      },
    ],
    cover: 'quick-replies',
    detailsAr: [
      {
        heading: 'الفكرة',
        text: 'تطبيق يساعد فرق خدمة العملاء على حفظ الردود المتكررة وتنظيمها لتكون جاهزة عند الحاجة. النسخة الأساسية تجربة هاتف، مع تخطيط يتكيّف مع الشاشات الأعرض.',
      },
      {
        heading: 'إدارة الردود والعثور عليها',
        text: 'يمكن تنظيم الردود ضمن فئات مثل الترحيب والاستفسارات والشكاوى، والبحث في العنوان أو النص أو الكلمات المفتاحية. تعرض كل بطاقة نص الرد وتصنيفه وإحصاء الاستخدام، مع خيارات النسخ والمفضلة.',
      },
      {
        heading: 'إضافة الردود ونقل البيانات',
        text: 'تتيح نافذة الإضافة حفظ عنوان الرد ونصه وفئته وكلماته المفتاحية، مع خيار وضعه في المفضلة. يدعم المشروع استيراد الردود وتصديرها بصيغة JSON.',
      },
      {
        heading: 'التقنيات والمنصات',
        text: 'المشروع مبني بـ Flutter ويدعم Android وiOS. تُحفظ البيانات محلياً باستخدام SQLite، وتدعم الواجهة العربية والإنجليزية مع التبديل بين RTL وLTR.',
      },
    ],
    detailsEn: [
      {
        heading: 'Overview',
        text: 'A quick-reply manager that helps customer support teams keep frequently used responses organized and ready to reuse. The phone app is the primary experience, with a layout that adapts to wider screens.',
      },
      {
        heading: 'Organize and find replies',
        text: 'Replies can be grouped into categories such as greetings, inquiries, and complaints. Search covers titles, reply text, and keywords. Each card shows its category and usage count, with copy and favorite actions.',
      },
      {
        heading: 'Create and move reply data',
        text: 'The add-reply form stores a title, message, category, and optional keywords, and can mark a reply as a favorite. Replies can be imported and exported as JSON.',
      },
      {
        heading: 'Technology and platforms',
        text: 'Built with Flutter for Android and iOS. SQLite stores data locally. The interface supports Arabic and English, switching between RTL and LTR layouts.',
      },
    ],
  },
  {
    id: 'telegram-rag-assistant',
    category: 'automation',
    title: 'Telegram RAG Document Assistant',
    titleAr: 'مساعد مستندات RAG عبر Telegram',
    description:
      'A Telegram document assistant that retrieves context from uploaded PDFs using Gemini embeddings and a vector store, then responds through a Gemini-powered agent with memory.',
    descriptionAr:
      'مساعد عبر Telegram يستقبل ملفات PDF، يستخرج محتواها ويخزنه في Vector Store باستخدام Gemini Embeddings، ثم يجيب عن الأسئلة عبر وكيل Gemini مع ذاكرة.',
    status: 'AI workflow',
    statusAr: 'أتمتة ذكاء اصطناعي',
    technologies: ['n8n', 'Telegram', 'Google Gemini', 'RAG', 'Vector Store'],
    demo: '',
    repo: '',
    media: 'assets/images/telegram-rag-assistant.png',
    cover: 'rag',
    detailsAr: [
      {
        heading: 'الهدف',
        text: 'إتاحة سؤال ملفات PDF واسترجاع مقاطع ذات صلة قبل توليد الإجابة، عبر محادثة Telegram.',
      },
      {
        heading: 'تدفق إدخال الملفات',
        text: 'يستقبل Telegram الملف، ثم تُستخرج النصوص من PDF وتُقسّم إلى مقاطع. تُنشأ لها تضمينات Gemini وتُحفظ في Simple Vector Store لاسترجاعها لاحقاً.',
      },
      {
        heading: 'تدفق الإجابة',
        text: 'يرسل وكيل AI السؤال إلى Gemini ويستعين بذاكرة المحادثة وبالمقاطع المسترجعة من قاعدة المتجهات، ثم يعيد الإجابة عبر Telegram.',
      },
    ],
    detailsEn: [
      {
        heading: 'Purpose',
        text: 'Let users ask questions about PDF documents and retrieve relevant passages before generating an answer through a Telegram conversation.',
      },
      {
        heading: 'Document ingestion',
        text: 'Telegram receives a file, PDF text is extracted and split into chunks, Gemini creates embeddings, and the resulting vectors are stored in a Simple Vector Store for later retrieval.',
      },
      {
        heading: 'Answer flow',
        text: 'An AI Agent sends the question to Gemini and uses conversation memory plus retrieved passages, then returns the response through Telegram.',
      },
    ],
  },
  {
    id: 'multi-agent-study-planner',
    category: 'automation',
    title: 'Multi-Agent AI Study Planner',
    titleAr: 'مخطط دراسة متعدد الوكلاء',
    description:
      'A Telegram study assistant that coordinates planning, study, and quiz agents, backed by Gemini, memory, and a vector store.',
    descriptionAr:
      'مساعد دراسي عبر Telegram ينسّق بين وكلاء التخطيط والدراسة والاختبارات، مع Gemini وذاكرة وVector Store.',
    status: 'AI workflow',
    statusAr: 'أتمتة ذكاء اصطناعي',
    technologies: ['n8n', 'Telegram', 'Google Gemini', 'AI Agents', 'Vector Store'],
    demo: '',
    repo: '',
    media: 'assets/images/multi-agent-study-planner.png',
    cover: 'study',
    detailsAr: [
      {
        heading: 'الهدف',
        text: 'مساعد دراسي على Telegram يساعد في تخطيط الدراسة وتقديم المراجعة والاختبارات من خلال وكلاء متخصصين.',
      },
      {
        heading: 'تعاون الوكلاء',
        text: 'يستقبل الوكيل الرئيسي الطلب وينسقه مع وكلاء التخطيط والدراسة والاختبارات. يستخدم التدفق نماذج Gemini والذاكرة وقاعدة متجهات لدعم الإجابات.',
      },
      {
        heading: 'مثال استخدام',
        text: 'يمكن للطالب طلب جدول دراسة وتزويد المساعد بالمواد ومواعيد الامتحان والساعات المتاحة؛ ثم ينشئ المساعد خطة مناسبة ويرسلها داخل المحادثة.',
      },
    ],
    detailsEn: [
      {
        heading: 'Purpose',
        text: 'A Telegram study assistant that helps plan study time, review topics, and create quizzes through specialized agents.',
      },
      {
        heading: 'Agent coordination',
        text: 'A main agent routes the request to planning, study, and quiz agents. The workflow connects Gemini models, memory, and a vector store to support the responses.',
      },
      {
        heading: 'Example',
        text: 'A student can share subjects, exam dates, and available study hours, then request a study plan delivered in the Telegram conversation.',
      },
    ],
  },
  {
    id: 'sheets-notification-router',
    category: 'automation',
    title: 'Google Sheets Notification Router',
    titleAr: 'توجيه إشعارات Google Sheets',
    description:
      'A row-added trigger routes spreadsheet entries through rule-based branches, sends email and Telegram messages, and records results in a sheet.',
    descriptionAr:
      'تدفق يبدأ عند إضافة صف إلى Google Sheets، ثم يوجّه البيانات عبر فروع وقواعد مختلفة ويرسل رسائل البريد وTelegram ويسجل النتائج في جدول.',
    status: 'Workflow automation',
    statusAr: 'أتمتة سير عمل',
    technologies: ['n8n', 'Google Sheets', 'Gmail', 'Telegram', 'Switch rules'],
    demo: '',
    repo: '',
    media: 'assets/images/google-sheets-router.png',
    cover: 'sheets',
    detailsAr: [
      {
        heading: 'الهدف',
        text: 'أتمتة متابعة الصفوف الجديدة في جدول Google Sheets وتوجيه كل إدخال إلى مسار الإشعار المناسب.',
      },
      {
        heading: 'كيف يعمل',
        text: 'يبدأ التدفق عند إضافة صف، ثم يستخدم Switch لتوجيهه بحسب القواعد. ترسل الفروع رسائل Gmail وTelegram وتسجل نتائج المعالجة بإضافة صف إلى الجدول.',
      },
      {
        heading: 'الأدوات',
        text: 'يربط n8n بين Google Sheets وGmail وTelegram لتقليل خطوات المتابعة اليدوية.',
      },
    ],
    detailsEn: [
      {
        heading: 'Purpose',
        text: 'Automate follow-up for new rows in Google Sheets and route each entry to the appropriate notification path.',
      },
      {
        heading: 'How it works',
        text: 'A new-row trigger starts the workflow. A Switch node routes the entry according to rules, and the branches send Gmail and Telegram messages and append processing results to a sheet.',
      },
      {
        heading: 'Tools',
        text: 'n8n connects Google Sheets, Gmail, and Telegram to reduce manual follow-up steps.',
      },
    ],
  },
  {
    id: 'ai-news-digest',
    category: 'automation',
    title: 'AI News Digest for Telegram',
    titleAr: 'ملخص الأخبار الذكي عبر Telegram',
    description:
      'A scheduled workflow reads RSS feeds, removes duplicates, limits the results, structures AI output with Gemini, applies a condition, and sends selected updates to Telegram.',
    descriptionAr:
      'أتمتة مجدولة تقرأ خلاصات RSS، وتحذف الأخبار المكررة، وتحدّ النتائج، ثم تنسّق مخرجات Gemini وتفلترها قبل إرسال المختار إلى Telegram.',
    status: 'AI workflow',
    statusAr: 'أتمتة ذكاء اصطناعي',
    technologies: ['n8n', 'RSS', 'Google Gemini', 'Telegram', 'Structured Output'],
    demo: '',
    repo: '',
    media: 'assets/images/ai-news-digest.png',
    cover: 'news',
    detailsAr: [
      {
        heading: 'الهدف',
        text: 'جمع الأخبار الجديدة من خلاصات RSS وتحويلها إلى ملخصات منتقاة تصل إلى Telegram.',
      },
      {
        heading: 'خطوات التدفق',
        text: 'يعمل بجدولة زمنية، ويقرأ خلاصات RSS، ويحذف التكرارات ويحدّ عدد العناصر. بعدها يعالج Gemini الأخبار مع Structured Output Parser، ويفحص شرطاً قبل إرسال الرسائل إلى Telegram.',
      },
      {
        heading: 'النتيجة',
        text: 'تدفق آلي يقلل تكرار الأخبار ويقدم تحديثات منتظمة بصيغة منظمة داخل قناة Telegram.',
      },
    ],
    detailsEn: [
      {
        heading: 'Purpose',
        text: 'Collect new items from RSS feeds, turn selected stories into concise updates, and deliver them through Telegram.',
      },
      {
        heading: 'Workflow',
        text: 'A schedule trigger reads RSS feeds, removes duplicates, and limits the number of items. Gemini processes the stories with a Structured Output Parser, then a condition determines which messages are sent to Telegram.',
      },
      {
        heading: 'Result',
        text: 'An automated flow that reduces duplicate stories and delivers regular, structured updates in a Telegram channel.',
      },
    ],
  },
  {
    id: 'gym-management',
    category: 'web',
    title: 'Gym Management',
    titleAr: 'Gym Management · نظام إدارة النادي الرياضي',
    description:
      'A web platform for managing gym operations, including members, memberships, reception, trainer workspaces, check-ins, and payments.',
    descriptionAr:
      'منصة ويب لإدارة عمليات النادي الرياضي، تشمل الأعضاء والاشتراكات والاستقبال ومساحات عمل المدربين وتسجيل الحضور والمدفوعات.',
    status: 'Web application',
    statusAr: 'تطبيق ويب',
    technologies: ['Web', 'Dashboard', 'Membership management', 'Payments', 'Responsive UI'],
    demo: '',
    repo: 'https://github.com/abdalkareem991/gymproject',
    media: 'assets/images/gym-management/01-dashboard.png',
    cover: 'gym',
    gallery: [
      {
        src: 'assets/images/gym-management/01-dashboard.png',
        alt: 'Gym management dashboard',
      },
      {
        src: 'assets/images/gym-management/02-users.png',
        alt: 'Member and user management',
      },
      {
        src: 'assets/images/gym-management/03-memberships.png',
        alt: 'Accounts and memberships',
      },
      {
        src: 'assets/images/gym-management/04-account-creation.png',
        alt: 'Account creation settings',
      },
      {
        src: 'assets/images/gym-management/05-system-settings.png',
        alt: 'System settings',
      },
      {
        src: 'assets/images/gym-management/06-login.png',
        alt: 'Gym platform sign-in',
      },
      {
        src: 'assets/images/gym-management/07-signup.png',
        alt: 'Gym account registration',
      },
      {
        src: 'assets/images/gym-management/08-public-home.png',
        alt: 'Gym public landing page',
      },
      {
        src: 'assets/images/gym-management/09-reception.png',
        alt: 'Reception dashboard',
      },
      {
        src: 'assets/images/gym-management/10-check-in.png',
        alt: 'Member check-in workflow',
      },
      {
        src: 'assets/images/gym-management/11-payment-integration.png',
        alt: 'Payment integration settings',
      },
      {
        src: 'assets/images/gym-management/12-trainer-workspace.png',
        alt: 'Trainer workspace',
      },
      {
        src: 'assets/images/gym-management/13-program-creation.png',
        alt: 'Program creation form',
      },
      {
        src: 'assets/images/gym-management/14-member-details.png',
        alt: 'Member details and activity',
      },
      {
        src: 'assets/images/gym-management/15-membership-plans.png',
        alt: 'Membership plans and pricing',
      },
      {
        src: 'assets/images/gym-management/16-payment-modal.png',
        alt: 'Payment dialog',
      },
      {
        src: 'assets/images/gym-management/17-payment-receipt.png',
        alt: 'Payment receipt',
      },
      {
        src: 'assets/images/gym-management/18-account-modal.png',
        alt: 'Account management dialog',
      },
      {
        src: 'assets/images/gym-management/19-member-dashboard.png',
        alt: 'Member dashboard',
      },
    ],
    detailsAr: [
      {
        heading: 'الفكرة',
        text: 'نظام ويب يجمع المهام اليومية للنادي الرياضي في واجهة واحدة، مع شاشات منفصلة للإدارة والاستقبال والمدربين والأعضاء.',
      },
      {
        heading: 'إدارة النادي',
        text: 'تُظهر الصور لوحات للمستخدمين والاشتراكات والخطط، وإعداد الحسابات وإعدادات النظام، إلى جانب متابعة حالة الأعضاء.',
      },
      {
        heading: 'الاستقبال والتدريب',
        text: 'يتضمن النظام مساحة للاستقبال وتسجيل حضور الأعضاء، ومساحة للمدرب لإدارة البرامج ومتابعة تفاصيل الأعضاء.',
      },
      {
        heading: 'المدفوعات وتجربة الاستخدام',
        text: 'تتضمن الواجهات إعدادات الدفع ونوافذ معالجة العمليات وإيصالاتها، بالإضافة إلى صفحات الدخول والتسجيل والواجهة العامة للنادي.',
      },
    ],
    detailsEn: [
      {
        heading: 'The idea',
        text: 'A web system that brings everyday gym operations into one interface, with dedicated views for administration, reception, trainers, and members.',
      },
      {
        heading: 'Gym operations',
        text: 'The screenshots show user and membership management, plan setup, account controls, system settings, and member status tracking.',
      },
      {
        heading: 'Reception and training',
        text: 'The system includes a reception area with member check-ins and a trainer workspace for programs and member details.',
      },
      {
        heading: 'Payments and experience',
        text: 'Payment settings, transaction dialogs, and receipts appear alongside sign-in, registration, and the public gym landing page.',
      },
    ],
  },
];
