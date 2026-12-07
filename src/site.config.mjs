/**
 * ─────────────────────────────────────────────────────────────────────────
 *  SITE CONFIG — the ONE file to edit for contact details, links and text.
 * ─────────────────────────────────────────────────────────────────────────
 *  • Contact numbers, emails, WhatsApp, social links  → `site.contact` / `site.social`
 *  • Services (add more by adding an object)          → `site.services`
 *  • Team members                                     → `site.team`
 *  • All page wording, Arabic + English               → `site.text.ar` / `site.text.en`
 *
 *  Empty strings ("") are NOT rendered, so you can leave a value blank
 *  until the client provides it (e.g. thirdPhone, instagram).
 */

export const site = {
  // Final public URL of the site (used for canonical links, sitemap, Open Graph).
  // TODO: client to provide the real domain, then rebuild.
  url: 'https://www.example.com',

  name: {
    ar: 'مؤسسة عبدالله النقبي للمحاماة والاستشارات القانونية',
    en: 'Abdullah Al Naqbi Advocates & Legal Consultants',
  },
  shortName: {
    ar: 'مؤسسة عبدالله النقبي',
    en: 'Al Naqbi Advocates',
  },

  // Logo display: 'transparent' = cut-out logo on the page background,
  // 'panel' = logo kept on its own dark rounded panel (use if the cut-out looks rough).
  logoMode: 'transparent',

  contact: {
    // Each phone: `tel` is the dialable international form, `display` is what visitors see.
    phones: [
      { id: 'mobile1', tel: '+971505305053', display: '+971 50 530 5053', label: { ar: 'جوال', en: 'Mobile' } },
      { id: 'whatsapp', tel: '+971589808955', display: '+971 58 980 8955', label: { ar: 'جوال / واتساب', en: 'Mobile / WhatsApp' } },
      { id: 'mobile3', tel: '+971585593221', display: '+971 58 559 3221', label: { ar: 'جوال', en: 'Mobile' } },
      { id: 'landline', tel: '+97143498830', display: '04 349 8830', label: { ar: 'هاتف أرضي', en: 'Landline' } },
    ],
    // A further phone number the client will send later. Leave "" to hide it.
    thirdPhone: '',
    thirdPhoneLabel: { ar: 'هاتف', en: 'Phone' },

    emails: ['abdullahalnaqbiadvocates@gmail.com', 'mohyfathalla89@gmail.com'],

    // WhatsApp number in international format, digits only (no +, no spaces).
    whatsapp: '971589808955',
    whatsappMessage: {
      ar: 'السلام عليكم، أرغب في استشارة قانونية.',
      en: 'Hello, I would like to request a legal consultation.',
    },

    address: {
      ar: 'دبي، المرقبات، شارع المكتوم، بناية رقة البطين، الطابق 5، مكتب رقم 503',
      en: 'Office No. 503, Floor 5, Rigga Al Buteen Building, Al Maktoum Street, Al Muraqqabat, Dubai, UAE',
    },
    // Exact office location, used for the "Open in Maps" links and search-engine data.
    geo: { lat: 25.2612955, lng: 55.32135 },
    // Google Maps link opened by the "Open in Maps" buttons.
    mapsLink:
      'https://www.google.com/maps/place/%D9%85%D8%B7%D8%B9%D9%85+%D8%B5%D8%AF%D9%81+%D8%AF%D8%A8%D9%8A%E2%80%AD/@25.2612955,55.32135,17z/data=!3m1!4b1!4m6!3m5!1s0x3e5f5cd03512b7cb:0xb547200a45cdbd9a!8m2!3d25.2612955!4d55.32135!16s%2Fg%2F11b7ztwjzn?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D',
  },

  // Social links. Leave "" to hide the icon.
  social: {
    facebook: 'https://www.facebook.com/share/1526esAUhZi/',
    instagram: '',
  },

  // Add more services by adding objects here. `icon` = any name defined in src/components/Icon.astro.
  services: [
    {
      id: 'advocacy',
      icon: 'scales',
      title: { ar: 'المحاماة والترافع', en: 'Legal Advocacy' },
      text: {
        ar: 'التمثيل والمتابعة القانونية أمام المحاكم في دبي وسائر الإمارات.',
        en: 'Representation and legal follow-up before the courts in Dubai and across the UAE.',
      },
    },
    {
      id: 'consultations',
      icon: 'consult',
      title: { ar: 'الاستشارات القانونية', en: 'Legal Consultations' },
      text: {
        ar: 'رأي قانوني واضح ومكتوب قبل أن تتخذ قرارك. احجز عبر واتساب.',
        en: 'A clear, written legal opinion before you decide. Book on WhatsApp.',
      },
    },
    {
      id: 'criminal',
      icon: 'gavel',
      title: { ar: 'القضايا الجزائية', en: 'Criminal Law' },
      text: {
        ar: 'الدفاع في القضايا الجنائية والجنح من مرحلة التحقيق حتى الحكم والاستئناف.',
        en: 'Defence in criminal cases and misdemeanours, from investigation through judgment and appeal.',
      },
    },
    {
      id: 'family',
      icon: 'family',
      title: { ar: 'الأحوال الشخصية والأسرة', en: 'Family & Personal Status' },
      text: {
        ar: 'الزواج والطلاق والحضانة والنفقة والإرث، بسرية تامة واهتمام بمصلحة الأسرة.',
        en: 'Marriage, divorce, custody, maintenance and inheritance, handled discreetly with the family in mind.',
      },
    },
    {
      id: 'civil',
      icon: 'document',
      title: { ar: 'القضايا المدنية', en: 'Civil Law' },
      text: {
        ar: 'المطالبات والتعويضات والنزاعات المدنية بين الأفراد والجهات.',
        en: 'Civil claims, compensation and disputes between individuals and organisations.',
      },
    },
    {
      id: 'corporate',
      icon: 'building',
      title: { ar: 'قانون الشركات والتجارة', en: 'Corporate & Commercial Law' },
      text: {
        ar: 'تأسيس الشركات وعقود الشراكة والنزاعات التجارية وحوكمة الأعمال.',
        en: 'Company matters, partnership agreements, commercial disputes and business governance.',
      },
    },
    {
      id: 'labour',
      icon: 'briefcase',
      title: { ar: 'قضايا العمل والعمال', en: 'Labour Law' },
      text: {
        ar: 'نزاعات عقود العمل والمستحقات ونهاية الخدمة، لأصحاب العمل والموظفين.',
        en: 'Employment contract disputes, dues and end-of-service benefits, for employers and employees.',
      },
    },
    {
      id: 'property',
      icon: 'home',
      title: { ar: 'العقارات والإيجارات', en: 'Property & Tenancy' },
      text: {
        ar: 'نزاعات الإيجار والتملك والبيع والشراء أمام مراكز فض المنازعات الإيجارية والمحاكم.',
        en: 'Tenancy, ownership and sale disputes before rental dispute centres and the courts.',
      },
    },
    {
      id: 'debt',
      icon: 'coins',
      title: { ar: 'تحصيل الديون', en: 'Debt Collection' },
      text: {
        ar: 'استرداد المبالغ المستحقة والشيكات المرتجعة ودياً أو قضائياً، وتنفيذ الأحكام.',
        en: 'Recovering unpaid amounts and bounced cheques, amicably or through the courts, and enforcing judgments.',
      },
    },
    {
      id: 'accident',
      icon: 'car',
      title: { ar: 'تعويضات الحوادث', en: 'Accident Claims' },
      text: {
        ar: 'المطالبة بالتعويض عن الإصابات وحوادث الطرق وإصابات العمل ومطالبات التأمين.',
        en: 'Compensation for personal injury, road accidents, workplace injuries and insurance claims.',
      },
    },
    {
      id: 'traffic',
      icon: 'traffic',
      title: { ar: 'المخالفات والقضايا المرورية', en: 'Traffic Law' },
      text: {
        ar: 'الاعتراض على المخالفات وسحب الرخص وقضايا المسؤولية عن الحوادث المرورية.',
        en: 'Challenging traffic fines and licence suspensions, and liability in traffic collisions.',
      },
    },
    {
      id: 'arbitration',
      icon: 'handshake',
      title: { ar: 'التحكيم وتسوية النزاعات', en: 'Arbitration & Dispute Resolution' },
      text: {
        ar: 'التمثيل في إجراءات التحكيم والوساطة وتنفيذ أحكام التحكيم.',
        en: 'Representation in arbitration and mediation, and enforcement of arbitral awards.',
      },
    },
    {
      id: 'maritime',
      icon: 'anchor',
      title: { ar: 'القانون البحري', en: 'Maritime Law' },
      text: {
        ar: 'نزاعات الشحن والسفن والبضائع والتأمين البحري.',
        en: 'Disputes involving shipping, vessels, cargo and marine insurance.',
      },
    },
    {
      id: 'ip',
      icon: 'bulb',
      title: { ar: 'الملكية الفكرية', en: 'Intellectual Property' },
      text: {
        ar: 'حماية العلامات التجارية وحقوق المؤلف ومواجهة التعدي عليها.',
        en: 'Protecting trademarks and copyright, and acting against infringement.',
      },
    },
    {
      id: 'contracts',
      icon: 'pen',
      title: { ar: 'صياغة العقود ومراجعتها', en: 'Contract Drafting & Review' },
      text: {
        ar: 'صياغة العقود ومراجعتها وتقييم مخاطرها القانونية قبل التوقيع.',
        en: 'Drafting and reviewing contracts and assessing their legal risks before you sign.',
      },
    },
    {
      id: 'business-setup',
      icon: 'flag',
      title: { ar: 'تأسيس الأعمال', en: 'Business Setup' },
      text: {
        ar: 'الإجراءات القانونية لتأسيس الشركات في البر الرئيسي والمناطق الحرة.',
        en: 'The legal steps of setting up a company on the mainland or in a free zone.',
      },
    },
    {
      id: 'tax',
      icon: 'percent',
      title: { ar: 'الضرائب وضريبة القيمة المضافة', en: 'Tax & VAT' },
      text: {
        ar: 'الاستشارات المتعلقة بضريبة القيمة المضافة وضريبة الشركات والاعتراض على القرارات الضريبية.',
        en: 'Advice on VAT and corporate tax, and objections to tax decisions.',
      },
    },
    {
      id: 'bankruptcy',
      icon: 'chartdown',
      title: { ar: 'الإفلاس والتعثر المالي', en: 'Bankruptcy & Insolvency' },
      text: {
        ar: 'إجراءات الإفلاس والصلح الواقي وإعادة الهيكلة المالية للأفراد والشركات.',
        en: 'Bankruptcy, protective composition and financial restructuring for individuals and companies.',
      },
    },
  ],

  // `image` = file name in /assets/source/ (processed automatically by `npm run images`).
  // `crop` = the face-in-arch area of the source portrait, as fractions (0–1) of width/height.
  team: [
    {
      id: 'abdalla',
      image: 'abdalla.jpg',
      crop: { left: 0.04, top: 0.02, width: 0.92, height: 0.97 },
      name: { ar: 'المحامي عبدالله خلف النقبي', en: 'Abdalla Khalaf Alnaqbi' },
      role: { ar: 'محامٍ ومستشار قانوني', en: 'Advocate & Legal Consultant' },
      credential: null,
      phones: ['+971 50 530 5053'],
      email: 'abdullahalnaqbiadvocates@gmail.com',
      alt: {
        ar: 'صورة المحامي عبدالله خلف النقبي',
        en: 'Portrait of Advocate Abdalla Khalaf Alnaqbi',
      },
    },
    {
      id: 'mohi',
      image: 'mohi.jpg',
      crop: { left: 0.31, top: 0.06, width: 0.42, height: 0.495 },
      name: { ar: 'المستشار محيي الدين جاويش', en: 'Mohi Al-Din Gawish' },
      role: { ar: 'مستشار قانوني', en: 'Legal Advisor' },
      credential: {
        ar: 'ماجستير في القانون وتمهيدي دكتوراه',
        en: "Master's in Law and doctoral preparatory year",
      },
      phones: ['+971 58 980 8955', '+971 58 559 3221'],
      email: 'mohyfathalla89@gmail.com',
      alt: {
        ar: 'صورة المستشار القانوني محيي الدين جاويش',
        en: 'Portrait of Legal Advisor Mohi Al-Din Gawish',
      },
    },
  ],

  // ── All page wording ─────────────────────────────────────────────────
  text: {
    ar: {
      lang: 'ar',
      dir: 'rtl',
      title: 'مؤسسة عبدالله النقبي للمحاماة والاستشارات القانونية | دبي',
      description:
        'مؤسسة عبدالله النقبي للمحاماة والاستشارات القانونية في المرقبات، دبي. محاماة واستشارات في القضايا الجزائية والأسرية والمدنية والتجارية والعمالية والعقارية وغيرها. تواصل معنا عبر واتساب أو الهاتف.',
      skip: 'تخطَّ إلى المحتوى',
      nav: { about: 'من نحن', services: 'خدماتنا', team: 'فريقنا', contact: 'تواصل معنا' },
      navLabel: 'التنقل الرئيسي',
      menu: 'القائمة',
      themeToLight: 'التبديل إلى الوضع الفاتح',
      themeToDark: 'التبديل إلى الوضع الداكن',
      switchLabel: 'English',
      switchAria: 'View the site in English',
      whatsapp: 'واتساب',
      whatsappAria: 'تواصل معنا عبر واتساب',
      call: 'اتصل بنا',
      hero: {
        eyebrow: 'دبي، الإمارات العربية المتحدة',
        lead: 'محاماة واستشارات قانونية في دبي: القضايا الجزائية والأسرية والمدنية والتجارية والعمالية والعقارية وغيرها. تواصل معنا مباشرة عبر واتساب أو الهاتف.',
        whatsapp: 'ابدأ استشارتك عبر واتساب',
      },
      about: {
        title: 'من نحن',
        body: [
          'مؤسسة عبدالله النقبي للمحاماة والاستشارات القانونية مكتب محاماة في دبي، مقرّه منطقة المرقبات.',
          'يقود المؤسسة المحامي عبدالله خلف النقبي والمستشار القانوني محيي الدين جاويش. نستمع إليك بعناية، ونقدّم لك رأياً قانونياً واضحاً في مختلف مجالات القانون، للأفراد والشركات.',
        ],
      },
      services: { title: 'خدماتنا', ask: 'اسأل عبر واتساب' },
      team: { title: 'فريقنا', phone: 'الهاتف', email: 'البريد الإلكتروني' },
      cta: {
        title: 'كيف يمكننا مساعدتك؟',
        text: 'أرسل لنا رسالة عبر واتساب أو اتصل بنا مباشرة.',
      },
      contact: {
        title: 'تواصل معنا',
        phones: 'الهاتف',
        emails: 'البريد الإلكتروني',
        address: 'العنوان',
        maps: 'افتح في الخرائط',
        mapTitle: 'خريطة موقع المكتب في المرقبات، دبي',
        social: 'تابعنا',
        newTab: '(يفتح في نافذة جديدة)',
      },
      footer: { rights: 'جميع الحقوق محفوظة' },
      logoAlt: 'شعار مؤسسة عبدالله النقبي للمحاماة والاستشارات القانونية: ميزان العدالة داخل درع ذهبي',
    },
    en: {
      lang: 'en',
      dir: 'ltr',
      title: 'Abdullah Al Naqbi Advocates & Legal Consultants | Dubai',
      description:
        'Abdullah Al Naqbi Advocates & Legal Consultants in Al Muraqqabat, Dubai. Advocacy and legal advice in criminal, family, civil, corporate, labour, property law and more. Reach us on WhatsApp or by phone.',
      skip: 'Skip to content',
      nav: { about: 'About', services: 'Services', team: 'Team', contact: 'Contact' },
      navLabel: 'Main navigation',
      menu: 'Menu',
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
      switchLabel: 'العربية',
      switchAria: 'عرض الموقع باللغة العربية',
      whatsapp: 'WhatsApp',
      whatsappAria: 'Contact us on WhatsApp',
      call: 'Call us',
      hero: {
        eyebrow: 'Dubai, United Arab Emirates',
        lead: 'Legal advocacy and consultations in Dubai: criminal, family, civil, corporate, labour, property law and more. Reach us directly on WhatsApp or by phone.',
        whatsapp: 'Start your consultation on WhatsApp',
      },
      about: {
        title: 'About us',
        body: [
          'Abdullah Al Naqbi Advocates & Legal Consultants is a law firm based in Al Muraqqabat, Dubai.',
          'The firm is led by Advocate Abdalla Khalaf Alnaqbi and Legal Advisor Mohi Al-Din Gawish. We listen carefully and give clear legal advice across a wide range of practice areas, for individuals and businesses.',
        ],
      },
      services: { title: 'Our services', ask: 'Ask on WhatsApp' },
      team: { title: 'Our team', phone: 'Phone', email: 'Email' },
      cta: {
        title: 'How can we help?',
        text: 'Send us a message on WhatsApp or call us directly.',
      },
      contact: {
        title: 'Contact us',
        phones: 'Phone',
        emails: 'Email',
        address: 'Address',
        maps: 'Open in Maps',
        mapTitle: 'Map of our office location in Al Muraqqabat, Dubai',
        social: 'Follow us',
        newTab: '(opens in a new tab)',
      },
      footer: { rights: 'All rights reserved' },
      logoAlt: 'Abdullah Al Naqbi Advocates & Legal Consultants logo: scales of justice inside a gold shield',
    },
  },
};

// ── Helpers (no need to edit) ──────────────────────────────────────────
// Pass a service title to pre-fill the WhatsApp message with that service.
export const whatsappUrl = (lang, service) => {
  let msg = site.contact.whatsappMessage[lang];
  if (service) msg += lang === 'ar' ? ` (بخصوص: ${service})` : ` (Regarding: ${service})`;
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(msg)}`;
};

export const mapsUrl = () => site.contact.mapsLink;

// Embeddable map centred on the office coordinates (no API key needed).
export const mapsEmbedUrl = (lang) =>
  `https://maps.google.com/maps?q=${site.contact.geo.lat},${site.contact.geo.lng}&z=17&hl=${lang}&output=embed`;

export const telHref = (display) => {
  const d = display.replace(/[^\d+]/g, '');
  return 'tel:' + (d.startsWith('+') ? d : '+971' + d.replace(/^0/, ''));
};
