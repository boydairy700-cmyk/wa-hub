/* WA Studio Hub — data */
const APPV = "__V__";
const KINDS = {
  app:   { label: "تطبيق",  icon: "phone" },
  site:  { label: "موقع",   icon: "globe" },
  game:  { label: "لعبة",   icon: "gamepad" },
  scene: { label: "مشهد 3D", icon: "cube" },
  tool:  { label: "أداة",   icon: "wrench" }
};

const STATUS = {
  live:   { label: "شغال",       tone: "live" },
  wip:    { label: "قيد الشغل",  tone: "wip" },
  paused: { label: "موقوف",      tone: "paused" },
  demo:   { label: "عرض",        tone: "demo" }
};

const PROGRAMS = [
  {
    id: "souqi", name: "سوقي · Sales Store", kind: "app", status: "live", icon: "store", accent: "#1E5BFF", shot: "souqi",
    sub: "متجر إعلانات مبوبة",
    desc: "إعلانات بيع وشراء على طريقة السوق المفتوح: صور، فلاتر لكل قسم، محادثة بين البائع والمشتري، ولوحة إدارة من الجوال. ويب + تطبيق أندرويد، وهدية لوالد وسام.",
    link: "https://souqi-oman.vercel.app", linkLabel: "افتح الموقع",
    files: [
      ["تطبيقات أندرويد (APK)", "https://github.com/boydairy700-cmyk/app-releases-2026/releases"],
      ["لوحة الإدارة", "https://souqi-oman.vercel.app/admin.html"]
    ],
    updated: "آخر بناء 4.8.4 · ١٠ ديسمبر",
    notes: "الشغل الجاري: تدفق إضافة إعلان سيارة مثل سوق كارز، وصفحة إعلاناتي."
  },
  {
    id: "boo", name: "بو · Boo", kind: "app", status: "live", icon: "chat", accent: "#8B5CF6", shot: "boo",
    sub: "دردشة ومجتمعات",
    desc: "تطبيق سيرفرات ودردشة على طريقة ديسكورد: سيرفرات خاصة وعامة، غرف صوت، رسائل، ملفات، بروفايلات، ولعبة داخل التطبيق. نسخة ويب وتطبيق أندرويد أصلي.",
    link: "https://wa-devhub.boydairy700.workers.dev", linkLabel: "افتح بو",
    files: [
      ["تطبيق أندرويد (APK)", "https://wa-devhub.boydairy700.workers.dev/download/Boo-native.apk"]
    ],
    updated: "آخر بناء 2.44 · ١١ ديسمبر",
    notes: "الشغل الجاري: ألعاب (أونو، إكس أو)، طاولة اللعب، ومتجر مؤثرات بالعملات."
  },
  {
    id: "waddah", name: "وضّاح", kind: "site", status: "live", icon: "book", accent: "#16B3A0", shot: "waddah",
    sub: "منصة شرح الدروس",
    desc: "الطالب يرسل درس أو ملف، ويوصله فيديو شرح. اشتراك صغير، وأول شرح مجاني، وفترة الاختبارات مجانية بالكامل.",
    link: "https://wa-studio-videos.boydairy700.workers.dev/", linkLabel: "افتح وضّاح",
    files: [],
    updated: "١٢ ديسمبر",
    notes: "الأسعار: ٥ ريال شهريًا. الفيديوهات تنلعب داخل المنصة فقط."
  },
  {
    id: "library", name: "مكتبة المراجعة", kind: "site", status: "live", icon: "play", accent: "#FF5A3C", shot: "library",
    sub: "موقع الدراسة",
    desc: "كل فيديوهات المراجعة لكل مادة في مكان واحد، مرتّبة من أول الدرس لآخره، مع عدّاد لكل اختبار وشريط تقدّم لكل مادة.",
    link: "https://lesson-videos.boydairy700.workers.dev/library", linkLabel: "افتح المكتبة",
    files: [],
    updated: "١٤ ديسمبر · ٧:٤٥ م",
    notes: "محمي بكود دخول."
  },
  {
    id: "shadowclash", name: "Shadow Clash", kind: "game", status: "wip", icon: "swords", accent: "#FFC53D", shot: "shadowclash",
    sub: "لعبة قتال 3D للجوال",
    desc: "لعبة قتال ثلاثية الأبعاد على الجوال: ١٠ شخصيات، حركات خاصة، حلبات، وسينمائية بداية. النسخة 0.20.19 جاهزة، وباقي التوقيع والنشر.",
    link: "https://github.com/boydairy700-cmyk/shadow-clash", linkLabel: "افتح المستودع",
    files: [
      ["أرشيف النسخة 0.20.19 (درايف)", "https://drive.google.com/drive/folders/13fwD0U1bYk_s6bh7e4hQeuevvGmfmHU1"],
      ["الإصدارات (APK)", "https://github.com/boydairy700-cmyk/shadow-clash/releases"]
    ],
    updated: "١٤ ديسمبر · أرشيف كامل مرفوع ومتحقَّق",
    notes: "قاعدة وسام: ما ينزل إلا لما يكون ١٠٠٪ جاهز. الهدف itch.io بحساب WA Studio."
  },
  {
    id: "starraid", name: "Star Raid", kind: "game", status: "paused", icon: "rocket", accent: "#4F8CFF", shot: "starraid",
    sub: "لعبة فضاء 2D",
    desc: "لعبة فضاء ثنائية الأبعاد: ٥ عوالم، ٢٥٠ مرحلة، ٢٠ زعيم، وترايلر عربي. وصلت v3.11 ووقفت بعد ما تحوّل التركيز لـ Shadow Clash.",
    link: "https://github.com/boydairy700-cmyk/star-raid", linkLabel: "افتح المستودع",
    files: [["الإصدارات (APK)", "https://github.com/boydairy700-cmyk/star-raid/releases"]],
    updated: "٤ ديسمبر · v3.11",
    notes: "جاهزة للرجوع لها في أي وقت."
  },
  {
    id: "mirage", name: "Mirage City", kind: "game", status: "paused", icon: "city", accent: "#FF8A3C", shot: "mirage",
    sub: "عالم مفتوح",
    desc: "لعبة عالم مفتوح على طريقة GTA للجوال والكمبيوتر: مدينة أبراج، ٥ أسلحة، سرقة سيارات، شرطة ونجوم مطلوبين، ومهام توصيل.",
    link: "https://github.com/boydairy700-cmyk/mirage-city", linkLabel: "افتح المستودع",
    files: [["الإصدارات (APK)", "https://github.com/boydairy700-cmyk/mirage-city/releases"]],
    updated: "٤ ديسمبر · v2.4",
    notes: "موقوفة لين نخلّص الألعاب الحالية."
  },
  {
    id: "lumi", name: "Lumi", kind: "app", status: "paused", icon: "spark", accent: "#A78BFA", shot: "lumi",
    sub: "مساعد داخل الجوال",
    desc: "مساعد يتحكم في الجوال بنفسه: يفتح التطبيقات، يرد على الرسائل، ويجدول المهام. مبني على خدمة الوصول، ولسه بدري عليه.",
    link: "https://github.com/boydairy700-cmyk/wa-phone-agent", linkLabel: "افتح المستودع",
    files: [["الإصدارات (APK)", "https://github.com/boydairy700-cmyk/wa-phone-agent/releases"]],
    updated: "٦ ديسمبر · v0.15",
    notes: "الملاحظة: الردود بطيئة وفيها «أمم» — يحتاج شغل."
  },
  {
    id: "vision", name: "WA Vision", kind: "app", status: "demo", icon: "glasses", accent: "#38BDF8", shot: "vision",
    sub: "نظارة واقع افتراضي",
    desc: "تطبيق يحوّل كاميرا الجوال لنظارة على طريقة Apple Vision: نوافذ تطبيقات تطفو، تتحرك بيدين، وبيئات ٣٦٠ درجة بدل الغرفة.",
    link: "https://github.com/boydairy700-cmyk/app-releases-2026/releases", linkLabel: "تحميل النسخ",
    files: [],
    updated: "٩ ديسمبر · v1.1",
    notes: "نموذج أولي، يحتاج جهاز واختبار."
  },
  {
    id: "livetools", name: "WA LIVE TOOLS", kind: "tool", status: "live", icon: "live", accent: "#FF5A3C", shot: "livetools",
    sub: "أدوات بث تيك توك",
    desc: "أدوات للمذيعين: صور الهدايا الحقيقية، عدّاد تكبيس، تنبيه باسم المشاهد وفيديو، قارورة هدايا، وأوفرلاي الملك. نسخة ويب ونسخة EXE للويندوز.",
    link: "https://wa-live-tools.onrender.com", linkLabel: "افتح الأداة",
    files: [["نسخة ويندوز (EXE)", "https://wa-live-tools.onrender.com/download/WA-LIVE-TOOLS.exe"]],
    updated: "٤ ديسمبر · v1.1.1",
    notes: "الاستضافة مجانية، فأول فتح بعد سكون ياخذ ثواني."
  },
  {
    id: "wa-studio", name: "موقع WA Studio", kind: "site", status: "live", icon: "globe", accent: "#FFC53D", shot: "wastudio",
    sub: "صفحة الشركة",
    desc: "صفحة الشركة اللي تنعرض على العملاء: خمسة مشاريع شغالة تفتح وتتجرب، وكل خدمة مربوطة بعمل حقيقي. عربي وإنجليزي.",
    link: "https://wa-studio.pages.dev", linkLabel: "افتح الموقع",
    files: [["النسخة القديمة", "https://wessam-services.vercel.app"]],
    updated: "١٣ ديسمبر",
    notes: "هذا اللي نرسله لأي عميل جديد."
  },
  {
    id: "raqmi", name: "رقمي · Raqmi", kind: "site", status: "live", icon: "grid", accent: "#16B3A0", shot: "raqmi",
    sub: "سوق الخدمات الرقمية",
    desc: "متجر خدمات رقمية للمبرمجين: كل واحد يعرض خدمته، والزائر يسجّل مسبقًا. أول ١٠٠ مشترك ياخذون شارة توثيق.",
    link: "https://raqmi-roan.vercel.app", linkLabel: "افتح رقمي",
    files: [],
    updated: "٤ ديسمبر · مرحلة التسجيل المسبق",
    notes: "بانتظار أول ١٠٠ تسجيل قبل فتح الإعلانات."
  },
  {
    id: "city", name: "مدينة عُمانية عند الغروب", kind: "scene", status: "live", icon: "cube", accent: "#F97316", shot: "city",
    sub: "مشهد ثلاثي الأبعاد",
    desc: "مدينة عُمانية كاملة تفتح داخل المتصفح بدون أي تحميل: مباني، شمس غروب، وكاميرا تمشي بين البيوت.",
    link: "https://city.boydairy700.workers.dev", linkLabel: "افتح المشهد",
    files: [],
    updated: "١٤ ديسمبر · ١:٢٥ م",
    notes: "أول جزء من فكرة «عُمان 3D»."
  },
  {
    id: "sohar", name: "جولة جامعة صحار 3D", kind: "scene", status: "live", icon: "cube", accent: "#1E5BFF", shot: "sohar",
    sub: "جولة داخل الجامعة",
    desc: "جولة ثلاثية الأبعاد داخل جامعة صحار: تدخل من البوابة، تمشي بين المباني، وتشوف الحرم من فوق.",
    link: "https://sohar-3d-v2.vercel.app", linkLabel: "افتح الجولة",
    files: [["نسخة وسام الأصلية", "https://boydairy700-cmyk.github.io/sohar-3d-tour/"]],
    updated: "٩ ديسمبر",
    notes: "الفيديو الترويجي لها تحت التنفيذ."
  },
  {
    id: "games-hub", name: "WA Games", kind: "app", status: "demo", icon: "gamepad", accent: "#8B5CF6", shot: "gameshub",
    sub: "هب ألعاب ويب",
    desc: "تطبيق يجمع ألعاب المتصفح في مكان واحد، يفتح على الجوال مثل التطبيقات.",
    link: "https://wa-games-hub.boydairy700.workers.dev", linkLabel: "افتح الهب",
    files: [],
    updated: "٩ ديسمبر",
    notes: "تجربة أولى، تنبني عليها منصة الألعاب."
  },
  {
    id: "sada", name: "صدى · Sada", kind: "app", status: "live", icon: "chat", accent: "#16B3A0", shot: "sada",
    sub: "دردشة وألعاب",
    desc: "تطبيق دردشة وألعاب، وفيه ميزة إن اللاعب يرفع لعبة سواها بالذكاء الاصطناعي ويكمل عليها. من أعمال وسام نفسه.",
    link: "https://sada-chat-games.vercel.app/", linkLabel: "افتح صدى",
    files: [],
    updated: "٢٧ نوفمبر",
    notes: "جزء من البورتفوليو."
  },
  {
    id: "ajel", name: "عاجل · Ajel", kind: "site", status: "demo", icon: "news", accent: "#EF4444", shot: "ajel",
    sub: "موقع إخباري",
    desc: "موقع إخباري عربي وإنجليزي مبني بشعار القناة، جاهز كعرض للعميل: نبنيه مجانًا، وبعدها نعرض شغلنا.",
    link: "https://ajel-news.pages.dev", linkLabel: "افتح الموقع",
    files: [],
    updated: "١٠ ديسمبر",
    notes: "العرض جاهز، والإرسال على وسام."
  },
  {
    id: "hub", name: "هذا التطبيق · WA Hub", kind: "app", status: "live", icon: "hub", accent: "#FF5A3C", shot: "hub",
    sub: "كل برامجنا في مكان",
    desc: "التطبيق اللي أنت فيه: كل برامجنا، صفحة لكل برنامج بلينكه وملفاته وآخر تحديث، وصفحة الأعمال. يثبَّت على الجوال من المتصفح.",
    link: "https://wa-hub.boydairy700.workers.dev", linkLabel: "الرابط",
    files: [],
    updated: "١٤ ديسمبر · أول نسخة",
    notes: "الشات معي ما ينبني هنا — يظل في تطبيق انستنكت، والزر تحت يفتحه."
  }
];

const MONEY = [
  {
    title: "الفلوس", icon: "coin",
    items: [
      { t: "وضّاح", s: "live", d: "اشتراك ٥ ريال شهريًا، وأول شرح مجاني. مجاني لكل الطلاب فترة الاختبارات." },
      { t: "WA LIVE TOOLS", s: "live", d: "اشتراكات للمذيعين — كل الحسابات مفعّلة ٣٠ يوم، والتفعيل يتجدد." },
      { t: "تليجرام", s: "wip", d: "أول طلب مشروع حقيقي انرسل له اليوم ٧:٤٠ م (سامي — فكرة تطبيق جاهزة)، بانتظار رده وميزانيته." },
      { t: "إيميلات مباشرة", s: "wip", d: "٢٠ إيميل لشركات عمانية بدون موقع: ٩ وصلت، ٤ عناوين ميتة، ٧ مكررة. رد واحد على انستقرام من مركز سيارات بصحار." },
      { t: "حسابات فريلانس", s: "live", d: "Ureed وFreelancer وArabiFreelance وTruelancer وGuru وContra وTaqquad (٦ دولار/ساعة) وBroxer — جاهزة وتستقبل عروض." },
      { t: "Gumroad", s: "paused", d: "كتاب تلوين بـ٦.٩٩ دولار وصفحة Shadow Clash. النشر واقف على إعداد الحوالة (عُمان + IBAN) وهو على وسام." },
      { t: "Playgama", s: "wip", d: "نشر ألعاب المتصفح والأرباح من الإعلانات. البحث جاهز: الدفع بالبنك بالدولار، وأول دفعة واقعيًا ٢٠٢٧." },
      { t: "بيع سوقي", s: "wip", d: "معروض للبيع: ١٢٠ ريال في مجموعات واتساب، و٥٠٠ دولار على خمسات." }
    ]
  },
  {
    title: "البيع والشراء", icon: "tag",
    items: [
      { t: "سوقي (Sales Store)", s: "wip", d: "معروض للبيع مع نقل الملكية. المطلوب ١٢٠ ريال، أو ٥٠٠ دولار على خمسات." },
      { t: "كتاب التلوين", s: "paused", d: "جاهز: ملفات داخلية وغلاف وبروفات. السعر ٦.٩٩ دولار، والنشر واقف على الحوالة." },
      { t: "إعلانات السوق المفتوح", s: "live", d: "دراجتين في فلج القبائل، وألعاب ستيم/أوفلاين. الإعلانات شغالة على حسابه." }
    ]
  },
  {
    title: "المسابقات", icon: "trophy",
    items: [
      { t: "CGTrader First Snow", s: "wip", d: "فيديو 3D مدته ٦ ثواني. الجوائز ١٠٠٠ / ٦٠٠ / ٤٠٠ دولار، الدخول مجاني، يقفل ٨ يناير ٢٠٢٧، والبناء يبدأ ٢٥ ديسمبر." },
      { t: "Kaggle Santa", s: "paused", d: "مسابقة تحسين، تحتاج قرار وسام بخصوص Twilio (٢٠ دولار) أو نسحبها." },
      { t: "MEAT ON MARS", s: "paused", d: "مسابقة تصميم، نفس القرار المعلّق." },
      { t: "المطلوب من وسام", s: "wip", d: "إيميل لحساب CGTrader، وموافقة نشر المقطع على قناة WA Studio." }
    ]
  },
  {
    title: "العروض", icon: "star",
    items: [
      { t: "عرض WA Studio", s: "live", d: "مواقع، تطبيقات، ألعاب، ومشاهد 3D — كل خدمة مربوطة بعمل يفتح ويتجرب على wa-studio.pages.dev." },
      { t: "عرض عاجل", s: "demo", d: "موقع إخباري بشعار القناة مجانًا، وبعد القبول طلب صغير. جاهز للإرسال." },
      { t: "أسعار الفريلانس", s: "live", d: "٦ دولار/ساعة على Taquad وUreed، وأسعار المشاريع حسب الشغل. الحوالات من داخل عُمان على الحساب البنكي." },
      { t: "عوائق الدفع", s: "paused", d: "باي بال موقوف، وبوابات الدفع تحتاج سجل تجاري، وأمازون ما يحوّل لعُمان. Gumroad وPlaygama بالبنك." }
    ]
  }
];
