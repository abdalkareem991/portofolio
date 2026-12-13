export type ProjectDetail = { heading: string; text: string };
export type ProjectCategory = "mobile" | "web" | "automation";

export type PortfolioProject = {
  id: string;
  title: string;
  titleAr: string;
  role: string;
  roleAr: string;
  year: string;
  category: ProjectCategory;
  description: string;
  descriptionAr: string;
  details: ProjectDetail[];
  detailsAr: ProjectDetail[];
  technologies: string[];
  href?: string;
  demo?: string;
  repo?: string;
  image?: string;
  mesh?: [string, string, string];
};

export const projects: PortfolioProject[] = [
  {
    id: "financialmind",
    title: "FinancialMind (FinMind)",
    titleAr: "FinancialMind (FinMind)",
    role: "Flutter · Personal finance",
    roleAr: "Flutter · إدارة المال الشخصي",
    year: "2026",
    category: "mobile",
    description: "A personal finance app for tracking accounts, transactions, debts, reminders, and financial insights.",
    descriptionAr: "تطبيق مالي لمتابعة الحسابات والمعاملات والديون والتذكيرات والتحليلات المالية.",
    details: [
      { heading: "The idea", text: "A personal finance app that brings bank accounts, wallets, and cash into one dashboard, with transaction tracking, debts, reminders, and financial analytics." },
      { heading: "Smarter transactions", text: "The app reads supported bank and e-wallet SMS notifications to extract transaction details. Message hashes help prevent duplicate processing, with support for income, expenses, and transfers between accounts." },
      { heading: "Technical implementation", text: "Built with Flutter and Dart, using Supabase for authentication, data storage, and sync. The codebase applies Clean Architecture and includes an AI-powered financial assistant." },
      { heading: "Platform", text: "Some features, including SMS reading and local notifications, are Android-specific. This page presents the project and its materials; it does not run the app in the browser." },
    ],
    detailsAr: [
      { heading: "الفكرة", text: "تطبيق لإدارة المال الشخصي يجمع الحسابات البنكية والمحافظ والنقد في لوحة واحدة، مع متابعة المعاملات والديون والمهام والتحليلات المالية." },
      { heading: "المعاملات الذكية", text: "يتعرف التطبيق على إشعارات SMS البنكية والمحافظ الإلكترونية لاستخراج بيانات المعاملة. يستخدم بصمة للرسالة لتجنب معالجتها مرتين، ويدعم تصنيف الدخل والمصروف والتحويل بين الحسابات." },
      { heading: "التنفيذ التقني", text: "بُني باستخدام Flutter وDart، مع Supabase للمصادقة وتخزين البيانات والمزامنة. نُظمت الشيفرة باستخدام Clean Architecture، ويتضمن المشروع مساعداً مالياً يعتمد على الذكاء الاصطناعي." },
      { heading: "المنصة", text: "بعض الوظائف مثل قراءة الرسائل والإشعارات المحلية مخصصة لأندرويد، لذلك تعرض هذه الصفحة المشروع ومخططاته ولا تشغّل التطبيق مباشرة في المتصفح." },
    ],
    technologies: ["Flutter", "Dart", "Supabase", "Gemini", "Clean Architecture"],
    repo: "https://github.com/abdalkareem991/final_project",
    mesh: ["hsl(0 70% 47%)", "hsl(18 72% 53%)", "hsl(350 48% 30%)"],
  },
  {
    id: "shop-app",
    title: "Shop App",
    titleAr: "Shop App",
    role: "Flutter · Internship project",
    roleAr: "Flutter · مشروع تدريبي",
    year: "2026",
    category: "mobile",
    description: "A mobile shop application developed during a Flutter internship at Al-Raja International (The Hope Tech).",
    descriptionAr: "تطبيق متجر للهواتف طُوّر خلال تدريب Flutter لدى Al-Raja International (The Hope Tech).",
    details: [
      { heading: "About the project", text: "A mobile shop application developed during a Flutter internship at Al-Raja International (The Hope Tech)." },
      { heading: "Contribution", text: "The CV identifies this as a mobile app built during the internship. Further verified details about its store features or backend are not available yet." },
    ],
    detailsAr: [
      { heading: "عن المشروع", text: "تطبيق متجر للهواتف طُوّر خلال تدريب Flutter لدى Al-Raja International (The Hope Tech)." },
      { heading: "المساهمة", text: "المعلومات المتاحة تؤكد أنه تطبيق موبايل نُفّذ ضمن التدريب العملي. لم تتوفر بعد تفاصيل مؤكدة عن خصائص المتجر أو الخدمات الخلفية المستخدمة فيه." },
    ],
    technologies: ["Flutter", "Dart"],
    mesh: ["hsl(160 38% 31%)", "hsl(45 56% 48%)", "hsl(180 31% 34%)"],
  },
  {
    id: "telegram-rag-assistant",
    title: "Telegram RAG Document Assistant",
    titleAr: "مساعد مستندات RAG عبر Telegram",
    role: "n8n · AI document assistant",
    roleAr: "n8n · مساعد مستندات ذكي",
    year: "2026",
    category: "automation",
    description: "Ask questions about PDFs in Telegram and get answers grounded in passages retrieved from a Gemini-powered vector store.",
    descriptionAr: "اسأل عن ملفات PDF عبر Telegram واحصل على إجابات تستند إلى مقاطع مسترجعة من قاعدة متجهات مدعومة بـGemini.",
    details: [
      { heading: "Purpose", text: "Let users ask questions about PDF documents and retrieve relevant passages before generating an answer through a Telegram conversation." },
      { heading: "Document ingestion", text: "Telegram receives a file, PDF text is extracted and split into chunks, Gemini creates embeddings, and the resulting vectors are stored in a Simple Vector Store for later retrieval." },
      { heading: "Answer flow", text: "An AI Agent sends the question to Gemini and uses conversation memory plus retrieved passages, then returns the response through Telegram." },
    ],
    detailsAr: [
      { heading: "الهدف", text: "إتاحة سؤال ملفات PDF واسترجاع مقاطع ذات صلة قبل توليد الإجابة، عبر محادثة Telegram." },
      { heading: "تدفق إدخال الملفات", text: "يستقبل Telegram الملف، ثم تُستخرج النصوص من PDF وتُقسّم إلى مقاطع. تُنشأ لها تضمينات Gemini وتُحفظ في Simple Vector Store لاسترجاعها لاحقاً." },
      { heading: "تدفق الإجابة", text: "يرسل وكيل AI السؤال إلى Gemini ويستعين بذاكرة المحادثة وبالمقاطع المسترجعة من قاعدة المتجهات، ثم يعيد الإجابة عبر Telegram." },
    ],
    technologies: ["n8n", "Telegram", "Google Gemini", "RAG", "Vector Store"],
    image: "/assets/photo/Ai%20RAG.png",
    mesh: ["hsl(12 70% 47%)", "hsl(32 63% 47%)", "hsl(350 42% 29%)"],
  },
  {
    id: "multi-agent-study-planner",
    title: "Multi-Agent AI Study Planner",
    titleAr: "مخطط دراسة متعدد الوكلاء",
    role: "n8n · AI study assistant",
    roleAr: "n8n · مساعد دراسي ذكي",
    year: "2026",
    category: "automation",
    description: "A Telegram study assistant that coordinates planning, study, and quiz agents backed by Gemini, memory, and a vector store.",
    descriptionAr: "مساعد دراسي على Telegram ينسّق بين وكلاء التخطيط والدراسة والاختبارات، مع Gemini وذاكرة وقاعدة متجهات.",
    details: [
      { heading: "Purpose", text: "A Telegram study assistant that helps plan study time, review topics, and create quizzes through specialized agents." },
      { heading: "Agent coordination", text: "A main agent routes the request to planning, study, and quiz agents. The workflow connects Gemini models, memory, and a vector store to support the responses." },
      { heading: "Example", text: "A student can share subjects, exam dates, and available study hours, then request a study plan delivered in the Telegram conversation." },
    ],
    detailsAr: [
      { heading: "الهدف", text: "مساعد دراسي على Telegram يساعد في تخطيط الدراسة وتقديم المراجعة والاختبارات من خلال وكلاء متخصصين." },
      { heading: "تعاون الوكلاء", text: "يستقبل الوكيل الرئيسي الطلب وينسقه مع وكلاء التخطيط والدراسة والاختبارات. يستخدم التدفق نماذج Gemini والذاكرة وقاعدة متجهات لدعم الإجابات." },
      { heading: "مثال استخدام", text: "يمكن للطالب طلب جدول دراسة وتزويد المساعد بالمواد ومواعيد الامتحان والساعات المتاحة؛ ثم ينشئ المساعد خطة مناسبة ويرسلها داخل المحادثة." },
    ],
    technologies: ["n8n", "Telegram", "Google Gemini", "AI Agents", "Vector Store"],
    image: "/assets/photo/RAG%20multi%20Ai%20agant.png",
    mesh: ["hsl(0 51% 43%)", "hsl(23 65% 47%)", "hsl(190 38% 36%)"],
  },
  {
    id: "sheets-notification-router",
    title: "Google Sheets Notification Router",
    titleAr: "توجيه إشعارات Google Sheets",
    role: "n8n · Workflow automation",
    roleAr: "n8n · أتمتة سير عمل",
    year: "2026",
    category: "automation",
    description: "Route new spreadsheet rows through rule-based branches, send Gmail and Telegram notifications, and log the processing result.",
    descriptionAr: "وجّه الصفوف الجديدة في الجدول عبر قواعد مختلفة، وأرسل إشعارات Gmail وTelegram وسجّل نتيجة المعالجة.",
    details: [
      { heading: "Purpose", text: "Automate follow-up for new rows in Google Sheets and route each entry to the appropriate notification path." },
      { heading: "How it works", text: "A new-row trigger starts the workflow. A Switch node routes the entry according to rules, and the branches send Gmail and Telegram messages and append processing results to a sheet." },
      { heading: "Tools", text: "n8n connects Google Sheets, Gmail, and Telegram to reduce manual follow-up steps." },
    ],
    detailsAr: [
      { heading: "الهدف", text: "أتمتة متابعة الصفوف الجديدة في جدول Google Sheets وتوجيه كل إدخال إلى مسار الإشعار المناسب." },
      { heading: "كيف يعمل", text: "يبدأ التدفق عند إضافة صف، ثم يستخدم Switch لتوجيهه بحسب القواعد. ترسل الفروع رسائل Gmail وTelegram وتسجل نتائج المعالجة بإضافة صف إلى الجدول." },
      { heading: "الأدوات", text: "يربط n8n بين Google Sheets وGmail وTelegram لتقليل خطوات المتابعة اليدوية." },
    ],
    technologies: ["n8n", "Google Sheets", "Gmail", "Telegram", "Switch rules"],
    image: "/assets/photo/telegram%20test.png",
    mesh: ["hsl(125 43% 32%)", "hsl(45 57% 48%)", "hsl(165 37% 32%)"],
  },
  {
    id: "ai-news-digest",
    title: "AI News Digest for Telegram",
    titleAr: "ملخص الأخبار الذكي عبر Telegram",
    role: "n8n · AI news workflow",
    roleAr: "n8n · أتمتة أخبار بالذكاء الاصطناعي",
    year: "2026",
    category: "automation",
    description: "Collect RSS updates on a schedule, remove duplicates, summarize with Gemini, filter results, and send selected stories to Telegram.",
    descriptionAr: "اجمع تحديثات RSS بجدول زمني، واحذف التكرار، ولخّصها عبر Gemini، ثم أرسل الأخبار المختارة إلى Telegram.",
    details: [
      { heading: "Purpose", text: "Collect new items from RSS feeds, turn selected stories into concise updates, and deliver them through Telegram." },
      { heading: "Workflow", text: "A schedule trigger reads RSS feeds, removes duplicates, and limits the number of items. Gemini processes the stories with a Structured Output Parser, then a condition determines which messages are sent to Telegram." },
      { heading: "Result", text: "An automated flow that reduces duplicate stories and delivers regular, structured updates in a Telegram channel." },
    ],
    detailsAr: [
      { heading: "الهدف", text: "جمع الأخبار الجديدة من خلاصات RSS وتحويلها إلى ملخصات منتقاة تصل إلى Telegram." },
      { heading: "خطوات التدفق", text: "يعمل بجدولة زمنية، ويقرأ خلاصات RSS، ويحذف التكرارات ويحدّ عدد العناصر. بعدها يعالج Gemini الأخبار مع Structured Output Parser، ويفحص شرطاً قبل إرسال الرسائل إلى Telegram." },
      { heading: "النتيجة", text: "تدفق آلي يقلل تكرار الأخبار ويقدم تحديثات منتظمة بصيغة منظمة داخل قناة Telegram." },
    ],
    technologies: ["n8n", "RSS", "Google Gemini", "Telegram", "Structured Output"],
    image: "/assets/photo/Ai%20new.png",
    mesh: ["hsl(204 49% 32%)", "hsl(186 44% 44%)", "hsl(221 40% 27%)"],
  },
];
