export type Lang = "en" | "ar";

export const ui = {
    en: {
        nav: {
            label: "Main navigation", menu: "Menu", logo: "Sayed Esmail logo",
            home: "Home", work: "Work", experience: "Experience", articles: "Articles", about: "About", migration: "Migration",
            pdf: "Portfolio PDF", whatsapp: "WhatsApp", switchTo: "Switch language to Arabic", theme: "Switch between light and dark theme",
        },
        hero: {
            pill: "Open to senior and lead roles, and selected freelance projects",
            kicker: "Senior Frontend & Full-Stack Engineer. I build web products end to end.",
            h1: ["I’m ", "Sayed", ", I build web products that ", "work"],
            sub: "I build multi-tenant and real-time SaaS. At Schoolz: live trip tracking and in-app chat for school transport. At Untap: one platform serving 120+ organizations from one codebase. Plus Zads, my own tutoring marketplace. Vue.js since 2018, as my main stack since 2022, with React, TypeScript and Next.js, and Arabic and English interfaces built right-to-left first. I work with teams in Egypt and the Gulf.",
            seeWork: "See my work", talk: "Talk to me", photoAlt: "Sayed Esmail",
        },
        marqueeLabel: "Skills",
        stats: { years: "Years of experience", companies: "Company roles", freelance: "WordPress and WooCommerce sites built", articles: "Technical articles" },
        focus: {
            title: "What I Focus On",
            subtitle: "Four things I have done in production, with the product each one comes from.",
            cards: [
                { title: "Multi-tenant SaaS architecture", description: "At Untap, one Vue codebase serves the super-admin, the client dashboard, and each client's portal, with per-client theming and roles. It serves 120+ organizations." },
                { title: "Real-time systems", description: "At Schoolz, live trip tracking and in-app chat run across a Node.js Socket.IO service, a Laravel API, a Vue dashboard, and Flutter apps. I built them across backend, web, and mobile." },
                { title: "Frontend performance", description: "At Untap I virtualized the submissions table, the heaviest screen, and cut the CI build from 7 to about 3.5 minutes." },
                { title: "Arabic and English products", description: "Every product I ship works right-to-left and left-to-right from the same code: shared components at Schoolz, next-intl routing on Zads and Fleet Billing, and careful Arabic typography." },
            ],
        },
        work: {
            title: "Selected work",
            companyEyebrow: "01 / Company work", companyTitle: "Built as part of a team.",
            companyText: "Schoolz / Routz, Untap, AutoTager, Botme, and earlier experience.",
            freelanceEyebrow: "02 / Freelance projects", freelanceTitle: "Own products and client work.",
            freelanceText: "Zads, SiteSonar, Fleet Billing, Yanfaa, Wellpal, FundSeer, Kadouscope, Movex, and four Webdivs client websites. Products, redesigns, storefronts, and dashboards.",
            companyLink: "Explore company projects →", freelanceLink: "Explore freelance projects →",
            caseStudy: "Read case study", visit: "Visit website", companyTag: "Company work", freelanceTag: "Freelance",
        },
        experience: {
            eyebrow: "Career", title: "Professional experience",
            text: "Company roles, from web and commerce development to SaaS architecture and team leadership.",
            view: "View work →",
        },
        services: {
            title: "Services", more: "Learn more →",
            items: ["Salla & Zid store check", "Legacy Vue/Nuxt migration"],
        },
        articles: {
            title: "Mini Technical Articles",
            subtitle: "Short write-ups on problems from production work: what was slow or fragile, what we changed, and what I would keep next time.",
            read: "Read Article", all: "View All Articles",
            devto: "What migrating a Vuetify 2 dashboard to Vue 3 actually took", devtoMeta: "dev.to",
        },
        about: {
            eyebrow: "Cairo, Egypt / Working since 2015",
            title: "About & Experience",
            tagline: "Engineering interfaces. Understanding products.",
            bio: "I’m Sayed Esmail, a Senior Frontend Engineer with 10+ years in web development. Vue.js since 2018, as my main stack since 2022 (Vue 3), with commercial React, TypeScript and Redux experience. I also run my own live products on Next.js 16. I build multi-tenant and real-time SaaS: a platform serving 120+ organizations from one codebase (Untap), live trip tracking and in-app chat for 360 schools (Schoolz), and a bilingual Arabic/English marketplace built alone (Zads). I lead small teams, review code, and work across Node.js and Laravel backends. I’m based in Cairo (UTC+2), open to remote work and to relocating.",
            indepEyebrow: "Alongside company work", indepTitle: "Independent projects",
            indepText: "My independent products, built alone alongside full-time employment, include Zads, a live tutoring marketplace. Explore Zads, SiteSonar, and Fleet Billing, a school-bus subscription app, alongside Yanfaa, Wellpal, FundSeer, Kadouscope, and Movex in my freelance portfolio.",
            indepLink: "Explore freelance work →",
            eduEyebrow: "Background", eduTitle: "Education & languages",
            edu: ["Bachelor of Arts, Philosophy", "Damanhour University · 2009–2013"],
            langs: ["Arabic — Native", "English — Full professional proficiency"],
            contactTitle: "Let’s work together.", contactText: "Senior and lead frontend or full-stack roles, and Arabic and English interfaces.",
            cv: "Download CV", pdf: "Download portfolio PDF", more: "About & experience page →",
        },
        footer: { whatsapp: "WhatsApp", instagram: "Instagram", mail: "Email", linkedin: "LinkedIn", name: "Sayed Esmail, 2026" },
    },
    ar: {
        nav: {
            label: "التنقل الرئيسي", menu: "القائمة", logo: "شعار سيد إسماعيل",
            home: "الرئيسية", work: "الأعمال", experience: "الخبرة", articles: "المقالات", about: "نبذة", migration: "تحديث المشاريع",
            pdf: "Portfolio PDF", whatsapp: "واتساب", switchTo: "تغيير اللغة إلى الإنجليزية", theme: "التبديل بين المظهر الفاتح والداكن",
        },
        hero: {
            pill: "متاح لأدوار أول وقيادة فرق، ولمشاريع حرة مختارة",
            kicker: "مهندس واجهات أمامية ومتكامل أول · القاهرة، مصر",
            h1: ["أنا ", "سيد", "، أبني منتجات ويب ", "تعمل"],
            sub: "أبني منصات SaaS متعددة العملاء وفورية. في Schoolz: تتبع مباشر للرحلات ودردشة داخل التطبيق للنقل المدرسي. في Untap: منصة تخدم أكثر من 120 مؤسسة من قاعدة شيفرة واحدة. وZads: سوق دروس خصوصية خاص بي. أعمل بـ Vue.js منذ 2018، وهي مجموعتي الرئيسية منذ 2022، مع React وTypeScript وNext.js. وأبني الواجهات بالعربية والإنجليزية من اليمين إلى اليسار أولاً. أعمل مع فرق في مصر والخليج.",
            seeWork: "شاهد أعمالي", talk: "تحدث معي", photoAlt: "سيد إسماعيل",
        },
        marqueeLabel: "المهارات",
        stats: { years: "سنوات خبرة", companies: "أدوار في شركات", freelance: "موقع ومتجر على WordPress وWooCommerce", articles: "مقالات تقنية" },
        focus: {
            title: "ما الذي أركز عليه",
            subtitle: "أربعة أشياء نفذتها في منتجات حقيقية، مع اسم المنتج الذي جاء منه كل واحد منها.",
            cards: [
                { title: "معمارية SaaS متعددة العملاء", description: "في Untap، قاعدة شيفرة Vue واحدة تخدم الإدارة العليا ولوحة العميل وبوابة كل عميل، مع سمة وصلاحيات لكل عميل. وهي تخدم أكثر من 120 مؤسسة." },
                { title: "الأنظمة الفورية", description: "في Schoolz، يعمل تتبع الرحلات المباشر والدردشة داخل التطبيق عبر خدمة Node.js Socket.IO وواجهة Laravel ولوحة Vue وتطبيقات Flutter. بنيتها عبر الخلفية والويب والجوال." },
                { title: "أداء الواجهات", description: "في Untap جعلت جدول المشاركات، وهو أثقل شاشة، يعرض الصفوف الظاهرة فقط، وخفضت زمن بناء CI من 7 دقائق إلى نحو 3.5 دقيقة." },
                { title: "منتجات بالعربية والإنجليزية", description: "كل منتج أبنيه يعمل من اليمين إلى اليسار ومن اليسار إلى اليمين بالشيفرة نفسها: مكونات مشتركة في Schoolz، وتوجيه next-intl في Zads وFleet Billing، وخطوط عربية مضبوطة." },
            ],
        },
        work: {
            title: "أعمال مختارة",
            companyEyebrow: "01 / أعمال الشركات", companyTitle: "بُنيت ضمن فريق.",
            companyText: "Schoolz / Routz وUntap وAutoTager وBotme، وخبرة سابقة.",
            freelanceEyebrow: "02 / مشاريع العمل الحر", freelanceTitle: "منتجات خاصة وأعمال للعملاء.",
            freelanceText: "Zads وSiteSonar وFleet Billing وYanfaa وWellpal وFundSeer وKadouscope وMovex، وأربعة مواقع لعملاء Webdivs. منتجات وإعادة تصميم ومتاجر ولوحات تحكم.",
            companyLink: "استعرض مشاريع الشركات ←", freelanceLink: "استعرض مشاريع العمل الحر ←",
            caseStudy: "اقرأ دراسة الحالة", visit: "زيارة الموقع", companyTag: "أعمال الشركات", freelanceTag: "عمل حر",
        },
        experience: {
            eyebrow: "المسيرة", title: "الخبرة المهنية",
            text: "أدوار في شركات، من تطوير المواقع والتجارة الإلكترونية إلى هندسة أنظمة SaaS وقيادة الفرق.",
            view: "شاهد العمل ←",
        },
        services: {
            title: "الخدمات", more: "اعرف المزيد ←",
            items: ["فحص متاجر سلة وزد", "تحديث المواقع القديمة"],
        },
        articles: {
            title: "مقالات تقنية قصيرة",
            subtitle: "مقالات قصيرة عن مشكلات من عمل حقيقي: ما كان بطيئاً أو هشاً، وما غيّرناه، وما سأحتفظ به في المرة القادمة.",
            read: "اقرأ المقال", all: "عرض كل المقالات",
            devto: "ماذا استغرق فعلاً ترحيل لوحة Vuetify 2 إلى Vue 3", devtoMeta: "dev.to",
        },
        about: {
            eyebrow: "القاهرة، مصر / أعمل منذ 2015",
            title: "نبذة والخبرة",
            tagline: "أهندس الواجهات. وأفهم المنتجات.",
            bio: "أنا سيد إسماعيل، مهندس واجهات أمامية أول بخبرة تزيد على 10 سنوات في تطوير الويب. أعمل بـ Vue.js منذ 2018، وهي مجموعتي الرئيسية منذ 2022 (Vue 3)، مع خبرة تجارية في React وTypeScript وRedux. ولدي منتجات حية خاصة بي على Next.js 16. أبني منصات SaaS متعددة العملاء وفورية: منصة تخدم أكثر من 120 مؤسسة من قاعدة شيفرة واحدة (Untap)، وتتبع مباشر للرحلات ودردشة داخل التطبيق لـ 360 مدرسة (Schoolz)، وسوق ثنائي اللغة بنيته وحدي (Zads). أقود فرقاً صغيرة وأراجع الشيفرة، وأعمل مع خلفيات Node.js وLaravel. مقيم في القاهرة (UTC+2)، ومتاح للعمل عن بُعد وللانتقال إلى بلد آخر.",
            indepEyebrow: "إلى جانب العمل في الشركات", indepTitle: "مشاريع مستقلة",
            indepText: "من منتجاتي المستقلة، التي بنيتها وحدي إلى جانب عملي بدوام كامل، Zads وهو سوق دروس خصوصية حي. استعرض Zads وSiteSonar وFleet Billing، وهو تطبيق اشتراكات لحافلات المدارس، إلى جانب Yanfaa وWellpal وFundSeer وKadouscope وMovex في أعمالي الحرة.",
            indepLink: "استعرض أعمال العمل الحر ←",
            eduEyebrow: "الخلفية", eduTitle: "التعليم واللغات",
            edu: ["بكالوريوس آداب، فلسفة", "جامعة دمنهور · 2009–2013"],
            langs: ["العربية — لغة أم", "الإنجليزية — إجادة مهنية كاملة"],
            contactTitle: "لنعمل معاً.", contactText: "أدوار أول وقيادة في الواجهات أو التطوير المتكامل، وواجهات بالعربية والإنجليزية",
            cv: "تحميل السيرة الذاتية", pdf: "تحميل Portfolio PDF", more: "صفحة النبذة والخبرة ←",
        },
        footer: { whatsapp: "واتساب", instagram: "إنستغرام", mail: "بريد إلكتروني", linkedin: "لينكدإن", name: "سيد إسماعيل، 2026" },
    },
};

export interface WorkAr { description: string; role?: string; period?: string; employer?: string; contributions?: string[] }

const personal = "منتج خاص بي";
const openSource = "مشروع مفتوح المصدر";
const client = "مشروع لعميل (عمل حر)";
const webdivsClient = "مشروع لعميل في Webdivs";

export const workAr: Record<string, WorkAr> = {
    "schoolz-routz": {
        employer: "Schoolz (منصة Routz)", period: "يناير 2025 – الآن", role: "مهندس برمجيات متكامل أول",
        description: "منصة SaaS للنقل المدرسي تخدم 360 مدرسة وأكثر من 3,800 راكب: لوحات تحكم Vue 3 للعملاء والإدارة العليا، وتطبيقات Flutter للجوال (أربعة في المجموع: اثنان لـ Routz واثنان لـ Schoolz)، وواجهة Laravel على MySQL وRedis، وخدمة Node.js Socket.IO، وإشعارات Firebase. عملت استشارياً بدوام جزئي إلى جانب Untap حتى أبريل 2026، وبدوام كامل منذ مايو 2026. تجاوزت تطبيقات الشركة الأربعة للجوال (اثنان لـ Routz واثنان لـ Schoolz) 100 ألف تنزيل عبر Google Play وApp Store، بحساب النسخة السابقة من التطبيق.",
        contributions: [
            "أقود فريق هندسة صغيراً إلى جانب العمل المتكامل بيدي؛ شاركت منذ اليوم الأول في تخطيط المنتج واختيار تقنياته.",
            "بنيت تتبع الرحلات المباشر والدردشة داخل التطبيق عبر الخلفية والويب والجوال (خدمة Node.js Socket.IO وواجهة Laravel ولوحة Vue وتطبيقات Flutter)، ويستخدمها يومياً فرق التشغيل والسائقون والركاب.",
            "بنيت وحدة إدارة العمليات من البداية إلى النهاية (Vue وواجهة Laravel)، حيث يتابع فريق كل عميل الركاب والرحلات والسائقين والاشتراكات التي توشك على الانتهاء مع التحليلات، إضافة إلى مسار اشتراك كامل للركاب الذين لا يستخدمون تطبيقات الجوال.",
            "بنيت التحكم بالوصول حسب الأدوار للوحات التحكم (CASL) وأعددت مراقبة الأخطاء بـ Sentry.",
            "شاركت في بناء خطوط GitHub Actions للفريق: اختبارات آلية (PHPUnit وVitest)، واختبارات أمان للوحات وفحص الأسرار عند كل طلب دمج، ونشر على بيئتي الاختبار والإنتاج.",
        ],
    },
    untap: {
        employer: "Untap", period: "ديسمبر 2022 – أبريل 2026", role: "مهندس واجهات أمامية أول وقائد فريق",
        description: "منصة SaaS لبرامج الابتكار والمسابقات والهاكاثونات والمنح، مع دورات وإرشاد وفعاليات، وتخدم أكثر من 120 مؤسسة وأكثر من مليون مشارك، وتعمل عليها أكثر من 500 برنامج. قاعدة شيفرة Vue 3 واحدة تخدم الإدارة العليا ولوحة العميل وبوابة كل عميل على نطاقه الخاص.",
        contributions: [
            "قدت فريق الواجهات منذ يناير 2025 (المعمارية ومراجعات الشيفرة وتوجيه المهندسين) مع بقائي أعمل بيدي وأتولى المشكلات الحرجة في الإنتاج؛ وانضممت في 2022 مهندس واجهات أول وساعدت في تخطيط لوحة التحكم واختيار تقنياتها.",
            "وضعت أسس البنية متعددة العملاء في الواجهات: سمات خاصة بكل عميل وأدوار الصلاحيات وإعدادات وقت التشغيل.",
            "بنيت منشئ النماذج على SurveyJS (نماذج التقديم والتحكيم بعناصر مخصصة بعمق) ومنشئ الصفحات على GrapesJS (صفحات هبوط في ساعات بدل أيام من البرمجة).",
            "بنيت ميزات الذكاء الاصطناعي مع فريق الخلفية: إنشاء النماذج والصفحات أو تعديلها من وصف نصي، وفرز المشاركات بالذكاء الاصطناعي حسب المعايير قبل التحكيم اليدوي.",
            "صممت وكتبت خدمة Node.js على الخادم حلّت مشكلة SEO لكل عميل دون إعادة كتابة البوابة بـ Next.js: تضيف بيانات meta وOpen Graph لكل منصة وبرنامج إلى صفحات Vue عند الطلب.",
            "بنيت وحدة الإرشاد، ومع فريق الخلفية بنيت تكاملاتها: Google Meet للجلسات وGoogle Calendar للفعاليات وStripe للمشاركات المدفوعة.",
            "حسّنت الأداء والأمان: جعلت جدول المشاركات، وهو أثقل شاشة، يعرض الصفوف الظاهرة فقط؛ وخفضت زمن بناء CI من 7 دقائق إلى نحو 3.5 دقيقة؛ وأصلحت أكثر من 10 ملاحظات في الواجهات من تدقيق ISO 27001:2022 الخارجي، وبعدها اكتملت شهادة ISO 27001.",
        ],
    },
    autotager: {
        employer: "AutoTager", period: "يناير 2022 – ديسمبر 2022", role: "مهندس واجهات أمامية",
        description: "سوق إلكتروني للسيارات في مصر لشراء السيارات الجديدة والمستعملة وبيعها واستبدالها وتمويلها من وكلاء موثوقين.",
        contributions: [
            "شاركت في تصميم واجهات وتجربة مستخدم كل منتجات الشركة: لوحات الإدارة والعملاء والوكلاء، والموقع العام، وتطبيقات الجوال.",
            "نفذت هذه التصاميم بـ React وTypeScript وMUI، مهندس واجهات من اثنين في فريق من سبعة، على مكتبة مكونات مشتركة مبنية من تصاميم Figma.",
            "بنيت لوحات القوائم والمخزون والتحليلات: جداول وقوائم بيانات، ورفع صور السيارات، وصلاحيات حسب الأدوار، مع Redux لإدارة حالة التطبيق.",
            "صممت قائمة فحص السيارات المستعملة للويب والجوال ونفذت نسخة الويب: يقيّم المفتشون كل جزء من السيارة بحسب حالته أو درجته، فينتج تقييم كامل قبل عرضها للبيع.",
        ],
    },
    botme: {
        employer: "Botme", period: "يناير 2018 – يناير 2022", role: "مهندس واجهات أمامية",
        description: "منصة روبوتات محادثة بلا برمجة: تبني الشركات روبوتاتها بمنشئ سير عمل بالسحب والإفلات وتنشرها على Messenger وWhatsApp، كمساعدي دعم أو كروبوتات تجارة إلكترونية (Botme Shops).",
        contributions: [
            "توليت تصميم الواجهات وتجربة المستخدم والواجهة الأمامية للمنصة (Angular وVue 2)، مهندس واجهات من اثنين في فريق من ثمانية.",
            "بنيت منشئ سير العمل بالسحب والإفلات بـ Angular، حيث يصمم العملاء روبوتهم وينشرونه على Messenger وWhatsApp، وصممت مسارات المستخدم في محرر الروبوت.",
            "صممت وبنيت الواجهة الأمامية كاملة لـ Botme Shops، منتج تجارة إلكترونية على Sylius: خصصت قوالب Twig لتصبح سمة المنتج، وأضفت مكونات Vue.js؛ وعُرض في F8 Refresh 2021 من Facebook.",
        ],
    },
    "earlier-agency-work": {
        employer: "Enjaz (السعودية) وMTC (قطر) وWebdivs", period: "2015–2018", role: "مطور واجهات / مطور ويب",
        description: "نقطة البداية: مواقع ومتاجر للعملاء في Enjaz بالسعودية وMTC بقطر وWebdivs، لعملاء في أنحاء الشرق الأوسط وشمال أفريقيا.",
        contributions: [
            "صممت وبنيت أكثر من 100 موقع على WordPress وWooCommerce لعملاء في أنحاء الشرق الأوسط وشمال أفريقيا، في التجارة الإلكترونية والتصدير والأخبار والشركات، مع دمج واجهات برمجة خارجية.",
        ],
    },
    zads: {
        employer: personal, period: "يناير 2026 – الآن", role: "مهندس Full-Stack",
        description: "سوق دروس خصوصية محلي لمصر، بالعربية (RTL) والإنجليزية. منتجي الخاص، بنيته وحدي إلى جانب عملي بدوام كامل. يعمل على zads.app والشيفرة على GitHub.",
        contributions: [
            "بنيت المنتج كاملاً وأديره وحدي، من الفكرة إلى الإنتاج: تطبيق Next.js 16 App Router (TypeScript، 42 مساراً) وواجهة Node.js Express على Prisma وPostgreSQL.",
            "بنيت واجهة React 19 بمكونات الخادم والعميل: نماذج بـ React Hook Form وZod، وجداول بيانات بـ TanStack Table، وZustand لحالة الواجهة، واختبارات Playwright الشاملة بالعربية والإنجليزية.",
            "بنيت بحث المعلمين بالقرب الجغرافي ومنطق التسعير ومسار طلب التواصل الذي يخفي أرقام هواتف المعلمين حتى يُقبل الطلب.",
            "أعدت بناء النسخة الأولى على Nuxt 3 بـ Next.js 16 (next-intl وAuth.js v5 وأدوار CASL وTailwind 4 وshadcn/ui) بتطوير بمساعدة الذكاء الاصطناعي خططت له وراجعته.",
            "أعددت CI/CD على GitHub Actions: فحص الشيفرة والبناء واختبارات تكامل HTTP على PostgreSQL حقيقية قبل كل نشر على Vercel؛ كما تعمل المنظومة كاملة بـ Docker.",
        ],
    },
    sitesonar: {
        employer: personal, role: "مهندس Full-Stack",
        description: "فكرتي وبنائي: أداة مجانية ثنائية اللغة لفحص المواقع تدقق السرعة والأمان والأسرار المكشوفة والظهور في Google والأطر القديمة، وتكتب ملخصات التقارير نموذج لغوي مستضاف ذاتياً (Ollama). Next.js 16 وReact 19 بمكونات الخادم ومن دون مكتبة واجهات، وTypeScript وPrisma على Neon PostgreSQL، وأكثر من 1,000 اختبار Vitest، على خادم Linux خاص بي.",
        contributions: [
            "ثمانية مجالات تدقيق، منها دعم العربية وجودة الصفحة وإعداد الخادم، وإصدارات Vue وNuxt وReact مقارنة بتواريخ انتهاء الدعم الرسمية.",
            "جالب صفحات آمن من SSRF مع تحديد معدل الطلبات لفحص مواقع الآخرين.",
            "تقارير ثنائية اللغة مع روابط مشاركة وشارات، وملخصات ومساعد بالذكاء الاصطناعي يعملان على خادمي، ولوحة إدارة بتسجيل الدخول عبر GitHub، وCaddy على خادمي الخاص.",
        ],
    },
    "fleet-billing": {
        employer: openSource, period: "2026", role: "مهندس Full-Stack",
        description: "اشتراكات وفوترة لمشغّل حافلات مدرسية: يدير المشغّلون الحافلات والرحلات ويرون الإيرادات وإشغال المقاعد، ويختار أولياء الأمور خطة ويدفعون عبر Stripe Checkout. مشروع ضمن الأعمال مع بيانات تجريبية وStripe في وضع الاختبار، والشيفرة علنية على GitHub.",
        contributions: [
            "بنيت تطبيق الويب على Next.js 16 App Router: مكونات خادم للإحصاءات والجداول والاشتراكات، وإجراء خادم للدفع، ومكونات عميل لمحرر الأسطول واختيار الخطة، بالعربية والإنجليزية مع RTL عبر next-intl.",
            "بنيت واجهة NestJS مع حراس مصادقة وأدوار عامة، وكائنات نقل مُتحقق منها بـ class-validator، وتسعير نقي مُختبر بالوحدات بالقروش الصحيحة (خطط شهرية وفصلية مع خصم الأشقاء).",
            "نمذجت البيانات بـ Prisma على Supabase Postgres واستخدمت Row Level Security لقراءات الاشتراكات الخاصة بكل ولي أمر؛ الأدوار من جدول profiles لا من بيانات المستخدم الوصفية.",
            "دمجت Stripe Checkout مع webhook موقّع يتحقق من التوقيع ويطابق المبلغ المحصّل ويفعّل الاشتراك مرة واحدة لكل معرّف حدث.",
            "غطيت التسعير وwebhook واختبارات HTTP الشاملة بـ Vitest واختبار الويب بـ Playwright؛ وGitHub Actions يشغّل الفحص والأنواع والاختبارات والترحيلات والبذر وبناء Docker قبل النشر على Vercel.",
        ],
    },
    yanfaa: {
        employer: client, role: "مطور واجهات أمامية",
        description: "إعادة تصميم كاملة لموقع Yanfaa، منصة تعلم عربية على الإنترنت، نفذتها بـ HTML وCSS متجاوبين.",
        contributions: [
            "أعدت تصميم الواجهة عبر الموقع ونفذتها كتخطيطات HTML وCSS متجاوبة للحاسوب والجوال.",
            "أبقيت أداء الواجهة ضمن نطاق العمل طوال إعادة التصميم.",
        ],
    },
    wellpal: {
        employer: client, role: "مطور واجهات أمامية",
        description: "متجر مخصص على منصة Sylius لـ WellPal، متجر للصحة والعافية، مبني حول رحلة تسوق العميل.",
        contributions: [
            "بنيت واجهة المتجر المخصصة على Sylius.",
            "شكّلت واجهة المتجر انطلاقاً من أبحاث تجربة المستخدم وأهداف العميل التجارية.",
        ],
    },
    fundseer: {
        employer: client, role: "مطور واجهات أمامية",
        description: "مواقع تسويقية ولوحة تحكم آمنة للمستثمرين لصالح FundSeer، مبنية مع مراعاة الأداء وقابلية التوسع.",
        contributions: [
            "بنيت المواقع التسويقية.",
            "طورت لوحة التحكم الآمنة التي يسجل المستثمرون الدخول إليها.",
            "عملت على أداء الواجهة وقابليتها للتوسع مع نمو المنتج.",
        ],
    },
    kadouscope: {
        employer: client, role: "مطور واجهات أمامية",
        description: "إصلاح شامل لواجهة لوحة تحليلات معقدة بـ React: عرض أسرع وتخطيطات متجاوبة ومظهر واحد متسق.",
        contributions: [
            "أعدت بناء واجهة لوحة تحليلات معقدة بـ React.",
            "حسّنت سرعة العرض والسلوك المتجاوب والاتساق البصري عبر اللوحة.",
        ],
    },
    movex: {
        employer: client, period: "2020", role: "مطور واجهات أمامية",
        description: "واجهة لتتبع الشحنات لشركة لوجستية، متصلة بواجهة برمجة التتبع الخاصة بها.",
        contributions: [
            "بنيت واجهات متجاوبة لتتبع الشحنات.",
            "دمجت واجهة برمجة تتبع الشحنات في الواجهة.",
        ],
    },
    "corefresh": {
        employer: webdivsClient, role: "مطور ويب",
        description: "موقع ثنائي اللغة لشركة Corefresh، مصدّر مصري للمنتجات الطازجة والمجمدة.",
        contributions: [
            "26 منتجاً في أربع فئات، مع قسم يعرض ما هو في موسمه هذا الشهر.",
            "دليل طلب يساعد المستوردين على إعداد رسالة عرض سعر FOB أو CIF كاملة.",
            "كل صفحة بالإنجليزية والعربية، مع تخطيط من اليمين إلى اليسار.",
        ],
    },
    "agromoon": {
        employer: webdivsClient, role: "مطور ويب",
        description: "موقع ثنائي اللغة لشركة Agromoon، مصدّر مصري للمنتجات الطازجة.",
        contributions: [
            "14 منتجاً من الحمضيات والفاكهة والخضروات في كتالوج قابل للبحث.",
            "عرض شهري لموسم كل محصول، مع صفحات عن الفرز والتحجيم والتعبئة.",
            "طلب عرض سعر من ثلاث خطوات، بالإنجليزية أو العربية.",
        ],
    },
    "green-hand": {
        employer: webdivsClient, role: "مطور ويب",
        description: "موقع ثنائي اللغة للتصدير الزراعي لشركة Green Hand Egypt.",
        contributions: [
            "كامل نطاق التصدير في كتالوج منظم واحد، مع المواصفات وخيارات التعبئة.",
            "شرح لعملية الشركة من المزرعة حتى الشحن للمشترين الدوليين.",
            "طلب عرض سعر مفصل، بالإنجليزية أو العربية مع تخطيط من اليمين إلى اليسار.",
        ],
    },
    "7i-gears": {
        employer: webdivsClient, role: "مطور ويب",
        description: "موقع فعالية ثنائي اللغة لمعرض 7i-Gears Africa Expo الصناعي متعدد القطاعات.",
        contributions: [
            "دليل منظم للعارضين واستعراض للبرنامج.",
            "مسارات تسجيل تجمع اهتمام العارضين وزوار المعرض.",
            "بالإنجليزية والعربية، مع تخطيط من اليمين إلى اليسار.",
        ],
    },
};

export const articlesAr: Record<string, { title: string; excerpt: string; date: string }> = {
    "scaling-vue-3-saas-apps": {
        title: "توسيع تطبيقات Vue 3 SaaS للعمليات المؤسسية",
        excerpt: "التوسع المؤسسي يعني قابلية الصيانة. تعرف كيف أعدنا هيكلة معماريات Vue 3 المعيارية لدعم نشر متوازٍ عبر الفرق وأنماط شيفرة نظيفة.",
        date: "20 مايو 2026",
    },
    "lessons-from-multi-tenant-architecture": {
        title: "دروس في معمارية الواجهات متعددة العملاء",
        excerpt: "بناء تجارب خاصة بكل عميل من قاعدة شيفرة واحدة تحدٍّ حقيقي. اكتشف أنماطنا للسمات الديناميكية وقت التشغيل وصلاحيات CASL المحفوظة في ملفات cookie.",
        date: "12 مايو 2026",
    },
    "realtime-tracking-optimization": {
        title: "تحسين WebSocket الفوري لأنظمة الأساطيل",
        excerpt: "عرض عدد كبير من المركبات المتحركة فورياً قد يرهق المتصفح. إليك كيف حسّنا عرض علامات Google Maps باستخدام استبعاد ما خارج الإطار وتأخير تحديث الإحداثيات.",
        date: "05 مايو 2026",
    },
};
