export type Lang = "ar" | "en";

export const translations = {
  en: {
    nav: {
      links: [
        { label: "SERVICES", href: "#services" },
        { label: "ABOUT", href: "#about" },
        { label: "COMMAND", href: "#control-room" },
        { label: "CONTACT", href: "#contact" },
      ],
      cta: "DEPLOY GUARD",
      status: "24/7 ACTIVE",
    },
    hero: {
      topLabel: "── Elite Security Solutions ──",
      headline: ["ELITE", "SECURITY", "SOLUTIONS"],
      tagline: "Protection",
      taglineAccent: "Beyond",
      taglineSuffix: "Presence",
      ctaPrimary: "GET PROTECTED",
      ctaSecondary: "View Services",
      scroll: "SCROLL",
    },
    services: {
      hudLabel: (total: number) => `OUR SERVICES — 01/0${total}`,
      panels: [
        {
          id: "01", title: ["Personal", "Guard"], subtitle: "VIP PROTECTION",
          desc: "Discreet, highly trained bodyguards for executives, diplomats, and high-profile individuals.",
          accent: "Trusted by heads of state.",
          img: "/images/hero_guard.png", tint: "rgba(10,10,10,0.28)",
        },
        {
          id: "02", title: ["CCTV", "Systems"], subtitle: "SURVEILLANCE",
          desc: "State-of-the-art 4K surveillance networks with AI-driven threat detection and 24/7 monitoring.",
          accent: "See everything. Miss nothing.",
          img: "/images/cctv_closeup.png", tint: "rgba(10,20,35,0.32)",
        },
        {
          id: "03", title: ["Site", "Security"], subtitle: "FACILITIES",
          desc: "Comprehensive perimeter defense and access control for corporate campuses and critical infrastructure.",
          accent: "120+ sites secured.",
          img: "/images/building_shot.png", tint: "rgba(10,10,10,0.28)",
        },
        {
          id: "04", title: ["Night", "Patrol"], subtitle: "OPERATIONS",
          desc: "Armed and unarmed patrol units with rapid response capability around the clock.",
          accent: "Always watching. Always ready.",
          img: "/images/patrol_scene.png", tint: "rgba(5,10,20,0.30)",
        },
        {
          id: "05", title: ["Command", "Center"], subtitle: "C2 OPERATIONS",
          desc: "Centralized security operations rooms with live feeds, incident response, and real-time analytics.",
          accent: "Intelligence-led protection.",
          img: "/images/command_center_ui.png", tint: "rgba(8,15,28,0.35)",
        },
      ],
    },
    about: {
      sideLabel: "ABOUT US",
      scrollHint: "DRAG / SCROLL",
      panels: [
        {
          img: "/images/handshake_corporate.png", label: "EST. 2012", title: "Who We Are",
          body: "GemGuards is a premier security firm built on a foundation of military discipline and corporate excellence. Our team of vetted professionals brings decades of combined service.",
        },
        {
          img: "/images/control_room.png", label: "OUR MISSION", title: "Beyond Protection",
          body: "We don't just guard — we anticipate. Our intelligence-led approach identifies threats before they materialize, ensuring uninterrupted safety for people and assets.",
        },
        {
          img: "/images/patrol_scene.png", label: "OUR TEAM", title: "500+ Operators",
          body: "From former special forces to certified security engineers, every GemGuards operative undergoes rigorous training and psychological screening before deployment.",
        },
        {
          img: "/images/building_shot.png", label: "COVERAGE", title: "120 Sites Secured",
          body: "Operating across industrial zones, luxury residences, corporate parks, and critical infrastructure — our reach extends wherever security is paramount.",
        },
      ],
    },
    controlRoom: {
      topBar: "CONTROL CENTER — LIVE FEED",
      encrypted: "ENCRYPTED · TLS 1.3",
      sectionLabel: "OUR INFRASTRUCTURE",
      headline1: "COMMAND",
      headline2: "& CONTROL",
      desc: "Central operations hub. 24/7 monitoring. Instant response.",
      status: "STATUS: OPERATIONAL",
    },
    stats: {
      label: "By The Numbers",
      headline1: "PROVEN",
      headline2: "EXCELLENCE",
      items: [
        { value: 500, suffix: "+", label: "Elite Guards" },
        { value: 120, suffix: "", label: "Sites Secured" },
        { value: 24, suffix: "/7", label: "Monitoring" },
        { value: 12, suffix: "Y", label: "Experience" },
      ],
    },
    clients: {
      label: "Trusted By",
      headline1: "OUR",
      headline2: "CLIENTS",
    },
    contact: {
      label: "Contact Us",
      headline1: "REQUEST",
      headline2: "PROTECTION",
      desc: "Our security consultants are available around the clock. Submit your request and a specialist will contact you within 2 hours.",
      info: [
        { label: "HOTLINE", value: "+971 50 000 0000" },
        { label: "EMAIL", value: "ops@gemguards.com" },
        { label: "HQ", value: "Abu Dhabi, UAE" },
      ],
      terminalTitle: "GEMGUARDS — SECURE REQUEST TERMINAL v1.0",
      fields: [
        { id: "name", label: "FULL NAME", type: "text", placeholder: "John Doe" },
        { id: "org", label: "ORGANIZATION", type: "text", placeholder: "Company Ltd." },
        { id: "email", label: "EMAIL ADDRESS", type: "email", placeholder: "you@domain.com" },
        { id: "service", label: "SERVICE REQUIRED", type: "text", placeholder: "VIP Protection" },
      ],
      textareaPlaceholder: "Describe your security requirements...",
      submitBtn: "SUBMIT REQUEST",
      successLines: [
        "> REQUEST SUBMITTED SUCCESSFULLY",
        "> ENCRYPTION: AES-256 ✓",
        "> A SPECIALIST WILL CONTACT YOU WITHIN 2H",
      ],
    },
  },

  ar: {
    nav: {
      links: [
        { label: "الخدمات", href: "#services" },
        { label: "من نحن", href: "#about" },
        { label: "القيادة", href: "#control-room" },
        { label: "تواصل", href: "#contact" },
      ],
      cta: "انشر حراسة",
      status: "متاح 24/7",
    },
    hero: {
      topLabel: "── حلول أمنية متكاملة ──",
      headline: ["أمن", "بلا", "حدود"],
      tagline: "حماية",
      taglineAccent: "بلا",
      taglineSuffix: "تهاون",
      ctaPrimary: "احصل على الحماية",
      ctaSecondary: "تصفح الخدمات",
      scroll: "مرر",
    },
    services: {
      hudLabel: (total: number) => `خدماتنا — 01/0${total}`,
      panels: [
        {
          id: "01", title: ["حراسة", "شخصية"], subtitle: "الحماية الشخصية",
          desc: "حراس أجسام سريون وعالو التدريب للمديرين والدبلوماسيين وذوي الشأن الرفيع.",
          accent: "بثقة رؤساء الدول.",
          img: "/images/hero_guard.png", tint: "rgba(10,10,10,0.28)",
        },
        {
          id: "02", title: ["أنظمة", "المراقبة"], subtitle: "المراقبة الأمنية",
          desc: "شبكات مراقبة بدقة 4K مع كشف التهديدات بالذكاء الاصطناعي ومراقبة على مدار الساعة.",
          accent: "رؤية شاملة. لا يفوتك شيء.",
          img: "/images/cctv_closeup.png", tint: "rgba(10,20,35,0.32)",
        },
        {
          id: "03", title: ["أمن", "المنشآت"], subtitle: "تأمين المنشآت",
          desc: "دفاع محيطي شامل ومراقبة وصول للحرم الجامعية والمنشآت الحيوية والبنى التحتية الحرجة.",
          accent: "أكثر من 120 موقع مؤمَّن.",
          img: "/images/building_shot.png", tint: "rgba(10,10,10,0.28)",
        },
        {
          id: "04", title: ["دوريات", "ليلية"], subtitle: "العمليات الميدانية",
          desc: "وحدات دورية مسلحة وغير مسلحة بقدرات استجابة سريعة على مدار الساعة.",
          accent: "دائمو اليقظة. دائمو الاستعداد.",
          img: "/images/patrol_scene.png", tint: "rgba(5,10,20,0.30)",
        },
        {
          id: "05", title: ["مركز", "القيادة"], subtitle: "القيادة والسيطرة",
          desc: "غرف عمليات أمنية مركزية مع بث مباشر واستجابة فورية للحوادث وتحليلات لحظية.",
          accent: "حماية مدفوعة بالذكاء.",
          img: "/images/command_center_ui.png", tint: "rgba(8,15,28,0.35)",
        },
      ],
    },
    about: {
      sideLabel: "من نحن",
      scrollHint: "سحب / تمرير",
      panels: [
        {
          img: "/images/handshake_corporate.png", label: "تأسست 2012", title: "من نحن",
          body: "جيم جاردز شركة أمنية رائدة مبنية على أساس من الانضباط العسكري والتميز المؤسسي. فريقنا المعتمد يمتلك عقوداً من الخبرة المشتركة.",
        },
        {
          img: "/images/control_room.png", label: "مهمتنا", title: "أبعد من الحماية",
          body: "لا نحرس فحسب — نحن نتوقع. نهجنا القائم على الاستخبارات يرصد التهديدات قبل أن تتشكل، ضامنين سلامة لا تنقطع للأشخاص والأصول.",
        },
        {
          img: "/images/patrol_scene.png", label: "فريقنا", title: "أكثر من 500 عنصر",
          body: "من القوات الخاصة السابقة إلى مهندسي الأمن المعتمدين، يخضع كل عنصر في جيم جاردز لتدريب مكثف وفحص نفسي دقيق قبل النشر.",
        },
        {
          img: "/images/building_shot.png", label: "التغطية", title: "120 موقعاً مؤمَّناً",
          body: "نعمل عبر المناطق الصناعية والمجمعات الفاخرة والحرم الجامعية والبنية التحتية الحيوية — أذرعنا تمتد حيث تكون الحماية ضرورة قصوى.",
        },
      ],
    },
    controlRoom: {
      topBar: "مركز التحكم — بث مباشر",
      encrypted: "مشفّر · TLS 1.3",
      sectionLabel: "بنيتنا التحتية",
      headline1: "القيادة",
      headline2: "والسيطرة",
      desc: "مركز العمليات المركزي. مراقبة على مدار الساعة. استجابة فورية.",
      status: "الحالة: تشغيلي",
    },
    stats: {
      label: "بالأرقام",
      headline1: "تفوق",
      headline2: "مُثبت",
      items: [
        { value: 500, suffix: "+", label: "حارس متخصص" },
        { value: 120, suffix: "", label: "موقع مؤمَّن" },
        { value: 24, suffix: "/7", label: "مراقبة" },
        { value: 12, suffix: "Y", label: "سنة خبرة" },
      ],
    },
    clients: {
      label: "بثقة",
      headline1: "عملاؤنا",
      headline2: "المميزون",
    },
    contact: {
      label: "تواصل معنا",
      headline1: "اطلب",
      headline2: "الحماية",
      desc: "خبراؤنا الأمنيون متاحون على مدار الساعة. أرسل طلبك وسيتصل بك أحد المختصين في غضون ساعتين.",
      info: [
        { label: "الخط الساخن", value: "+971 50 000 0000" },
        { label: "البريد", value: "ops@gemguards.com" },
        { label: "المقر", value: "أبوظبي، الإمارات" },
      ],
      terminalTitle: "GEMGUARDS — طرفية الطلبات الآمنة v1.0",
      fields: [
        { id: "name", label: "الاسم الكامل", type: "text", placeholder: "محمد أحمد" },
        { id: "org", label: "الجهة", type: "text", placeholder: "شركة المثال" },
        { id: "email", label: "البريد الإلكتروني", type: "email", placeholder: "you@domain.com" },
        { id: "service", label: "الخدمة المطلوبة", type: "text", placeholder: "الحماية الشخصية" },
      ],
      textareaPlaceholder: "صِف متطلباتك الأمنية...",
      submitBtn: "إرسال الطلب",
      successLines: [
        "> تم إرسال الطلب بنجاح",
        "> التشفير: AES-256 ✓",
        "> سيتصل بك أحد المختصين خلال ساعتين",
      ],
    },
  },
} as const;

export type Translations = typeof translations.en;
