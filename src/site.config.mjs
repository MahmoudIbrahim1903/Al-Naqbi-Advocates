/**
 * ─────────────────────────────────────────────────────────────────────────
 *  SITE CONFIG — the ONE file to edit for contact details, links and text.
 * ─────────────────────────────────────────────────────────────────────────
 *  • Languages (order = order in the language menu)   → `site.languages`
 *  • Contact numbers, emails, WhatsApp, social links  → `site.contact` / `site.social`
 *  • Services (add more by adding an object)          → `site.services`
 *  • Team members                                     → `site.team`
 *  • All page wording, one block per language         → `site.text.<code>`
 *
 *  Every translatable value is an object keyed by language code:
 *  { ar, en, fr, de, ru, hi, ur, fa }. When you add a service or team member,
 *  give it a value for every language.
 *
 *  Empty strings ("") are NOT rendered, so you can leave a value blank
 *  until the client provides it (e.g. thirdPhone, instagram).
 */

export const site = {
  // Final public URL of the site (used for canonical links, sitemap, Open Graph).
  // TODO: client to provide the real domain, then rebuild.
  url: 'https://www.example.com',

  // The first language is the default and lives at "/"; the others at "/<code>/".
  // `label` is the language's own name, shown in the language menu.
  languages: [
    { code: 'ar', label: 'العربية', dir: 'rtl', ogLocale: 'ar_AE' },
    { code: 'en', label: 'English', dir: 'ltr', ogLocale: 'en_AE' },
    { code: 'fr', label: 'Français', dir: 'ltr', ogLocale: 'fr_FR' },
    { code: 'de', label: 'Deutsch', dir: 'ltr', ogLocale: 'de_DE' },
    { code: 'ru', label: 'Русский', dir: 'ltr', ogLocale: 'ru_RU' },
    { code: 'hi', label: 'हिन्दी', dir: 'ltr', ogLocale: 'hi_IN' },
    { code: 'ur', label: 'اردو', dir: 'rtl', ogLocale: 'ur_PK' },
    { code: 'fa', label: 'فارسی', dir: 'rtl', ogLocale: 'fa_IR' },
  ],

  name: {
    ar: 'مؤسسة عبدالله النقبي للمحاماة والاستشارات القانونية',
    en: 'Abdullah Al Naqbi Advocates & Legal Consultants',
    fr: 'Abdullah Al Naqbi Avocats & Conseillers Juridiques',
    ru: 'Абдулла Аль-Накби — адвокаты и юридические консультанты',
    hi: 'अब्दुल्ला अल नक़बी एडवोकेट्स एवं लीगल कंसल्टेंट्स',
    ur: 'عبداللہ النقبی ایڈووکیٹس اینڈ لیگل کنسلٹنٹس',
    fa: 'مؤسسه حقوقی و وکالت عبدالله النقبی',
    de: 'Abdullah Al Naqbi Rechtsanwälte & Rechtsberater',
  },
  shortName: {
    ar: 'مؤسسة عبدالله النقبي',
    en: 'Al Naqbi Advocates',
    fr: 'Al Naqbi Avocats',
    ru: 'Аль-Накби Адвокаты',
    hi: 'अल नक़बी एडवोकेट्स',
    ur: 'النقبی ایڈووکیٹس',
    fa: 'مؤسسه حقوقی النقبی',
    de: 'Al Naqbi Rechtsanwälte',
  },

  // Logo display: 'transparent' = cut-out logo on the page background,
  // 'panel' = logo kept on its own dark rounded panel (use if the cut-out looks rough).
  logoMode: 'transparent',

  contact: {
    // Each phone: `tel` is the dialable international form, `display` is what visitors see.
    phones: [
      {
          id: 'mobile3', tel: '+971555568312', display: '+971 55 556 8312',
        label: { ar: 'جوال', en: 'Mobile', fr: 'Portable', ru: 'Мобильный', hi: 'मोबाइल', ur: 'موبائل', fa: 'تلفن همراه', de: 'Mobil' },
      },
      {
        id: 'mobile3', tel: '+971585593221', display: '+971 58 559 3221',
        label: { ar: 'جوال', en: 'Mobile', fr: 'Portable', ru: 'Мобильный', hi: 'मोबाइल', ur: 'موبائل', fa: 'تلفن همراه', de: 'Mobil' },
      },
      {
        id: 'whatsapp', tel: '+971589808955', display: '+971 58 980 8955',
        label: {
          ar: 'جوال / واتساب', en: 'Mobile / WhatsApp', fr: 'Portable / WhatsApp', ru: 'Мобильный / WhatsApp',
          hi: 'मोबाइल / व्हाट्सऐप', ur: 'موبائل / واٹس ایپ', fa: 'تلفن همراه / واتس‌اپ', de: 'Mobil / WhatsApp',
        },
      },
      {
        id: 'mobile1', tel: '+971505305053', display: '+971 50 530 5053',
        label: { ar: 'جوال', en: 'Mobile', fr: 'Portable', ru: 'Мобильный', hi: 'मोबाइल', ur: 'موبائل', fa: 'تلفن همراه', de: 'Mobil' },
      },
      {
        id: 'landline', tel: '+97143498830', display: '04 349 8830',
        label: { ar: 'هاتف أرضي', en: 'Landline', fr: 'Fixe', ru: 'Городской', hi: 'लैंडलाइन', ur: 'لینڈ لائن', fa: 'تلفن ثابت', de: 'Festnetz' },
      },
    ],
    // A further phone number the client will send later. Leave "" to hide it.
    thirdPhone: '',
    thirdPhoneLabel: { ar: 'هاتف', en: 'Phone', fr: 'Téléphone', ru: 'Телефон', hi: 'फ़ोन', ur: 'فون', fa: 'تلفن', de: 'Telefon' },

    emails: ['abdullahalnaqbiadvocates@gmail.com', 'mohyfathalla89@gmail.com'],

    // WhatsApp number in international format, digits only (no +, no spaces).
    whatsapp: '971589808955',
    whatsappMessage: {
      ar: 'السلام عليكم، أرغب في استشارة قانونية.',
      en: 'Hello, I would like to request a legal consultation.',
      fr: 'Bonjour, je souhaite demander une consultation juridique.',
      ru: 'Здравствуйте, я хотел(а) бы получить юридическую консультацию.',
      hi: 'नमस्ते, मैं कानूनी सलाह लेना चाहता/चाहती हूँ।',
      ur: 'السلام علیکم، میں قانونی مشاورت حاصل کرنا چاہتا/چاہتی ہوں۔',
      fa: 'سلام، مایلم یک مشاوره حقوقی درخواست کنم.',
      de: 'Guten Tag, ich möchte gerne eine Rechtsberatung anfragen.',
    },

    address: {
      ar: 'دبي، المرقبات، شارع المكتوم، بناية رقة البطين، الطابق 5، مكتب رقم 503',
      en: 'Office No. 503, Floor 5, Rigga Al Buteen Building, Al Maktoum Street, Al Muraqqabat, Dubai, UAE',
      fr: 'Bureau n° 503, 5e étage, immeuble Rigga Al Buteen, rue Al Maktoum, Al Muraqqabat, Dubaï, Émirats arabes unis',
      ru: 'Офис № 503, 5-й этаж, здание Rigga Al Buteen, улица Аль-Мактум, Аль-Мураккабат, Дубай, ОАЭ',
      hi: 'कार्यालय सं. 503, 5वीं मंज़िल, रिग्गा अल बुतीन बिल्डिंग, अल मकतूम स्ट्रीट, अल मुरक़्क़बात, दुबई, संयुक्त अरब अमीरात',
      ur: 'دفتر نمبر 503، پانچویں منزل، رقہ البطین بلڈنگ، المکتوم اسٹریٹ، المرقبات، دبئی، متحدہ عرب امارات',
      fa: 'دبی، المرقبات، خیابان المکتوم، ساختمان رقه البطین، طبقه ۵، دفتر شماره ۵۰۳',
      de: 'Büro Nr. 503, 5. Etage, Rigga Al Buteen Building, Al Maktoum Street, Al Muraqqabat, Dubai, VAE',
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
    instagram: 'https://www.instagram.com/bdallhalnqbyllmhamah',
    tiktok: 'https://www.tiktok.com/@abdullaalnaqbi.1',
    snapchat: 'https://snapchat.com/t/JqcHaJV6',
  },

  // Add more services by adding objects here. `icon` = any name defined in src/components/Icon.astro.
  services: [
    {
      id: 'advocacy',
      icon: 'scales',
      title: {
        ar: 'المحاماة والترافع', en: 'Legal Advocacy', fr: 'Représentation en justice', ru: 'Судебное представительство',
        hi: 'वकालत और पैरवी', ur: 'وکالت اور پیروی', fa: 'وکالت و دفاع در دادگاه', de: 'Prozessvertretung',
      },
      text: {
        ar: 'التمثيل والمتابعة القانونية أمام المحاكم في دبي وسائر الإمارات.',
        en: 'Representation and legal follow-up before the courts in Dubai and across the UAE.',
        fr: 'Représentation et suivi juridique devant les tribunaux de Dubaï et de l’ensemble des Émirats.',
        ru: 'Представительство и юридическое сопровождение в судах Дубая и других эмиратов.',
        hi: 'दुबई और पूरे यूएई की अदालतों में प्रतिनिधित्व और कानूनी पैरवी।',
        ur: 'دبئی اور پورے متحدہ عرب امارات کی عدالتوں میں نمائندگی اور قانونی پیروی۔',
        fa: 'نمایندگی و پیگیری حقوقی در دادگاه‌های دبی و سایر امارات.',
        de: 'Vertretung und rechtliche Begleitung vor den Gerichten in Dubai und in den gesamten VAE.',
      },
    },
    {
      id: 'consultations',
      icon: 'consult',
      title: {
        ar: 'الاستشارات القانونية', en: 'Legal Consultations', fr: 'Consultations juridiques', ru: 'Юридические консультации',
        hi: 'कानूनी सलाह', ur: 'قانونی مشاورت', fa: 'مشاوره حقوقی', de: 'Rechtsberatung',
      },
      text: {
        ar: 'رأي قانوني واضح ومكتوب قبل أن تتخذ قرارك. احجز عبر واتساب.',
        en: 'A clear, written legal opinion before you decide. Book on WhatsApp.',
        fr: 'Un avis juridique clair et écrit avant de prendre votre décision. Réservez sur WhatsApp.',
        ru: 'Ясное письменное юридическое заключение до того, как вы примете решение. Запись через WhatsApp.',
        hi: 'निर्णय लेने से पहले स्पष्ट, लिखित कानूनी राय। व्हाट्सऐप पर समय लें।',
        ur: 'فیصلہ کرنے سے پہلے واضح اور تحریری قانونی رائے۔ واٹس ایپ پر وقت طے کریں۔',
        fa: 'پیش از تصمیم‌گیری، نظر حقوقی روشن و مکتوب دریافت کنید. نوبت خود را از طریق واتس‌اپ بگیرید.',
        de: 'Eine klare, schriftliche Rechtseinschätzung, bevor Sie entscheiden. Termin über WhatsApp.',
      },
    },
    {
      id: 'criminal',
      icon: 'gavel',
      title: {
        ar: 'القضايا الجزائية', en: 'Criminal Law', fr: 'Droit pénal', ru: 'Уголовное право',
        hi: 'आपराधिक कानून', ur: 'فوجداری مقدمات', fa: 'دعاوی کیفری', de: 'Strafrecht',
      },
      text: {
        ar: 'الدفاع في القضايا الجنائية والجنح من مرحلة التحقيق حتى الحكم والاستئناف.',
        en: 'Defence in criminal cases and misdemeanours, from investigation through judgment and appeal.',
        fr: 'Défense dans les affaires criminelles et délictuelles, de l’enquête jusqu’au jugement et à l’appel.',
        ru: 'Защита по уголовным делам и проступкам — от следствия до приговора и обжалования.',
        hi: 'आपराधिक मामलों और छोटे अपराधों में बचाव, जाँच से लेकर फ़ैसले और अपील तक।',
        ur: 'فوجداری مقدمات اور معمولی جرائم میں دفاع، تفتیش سے لے کر فیصلے اور اپیل تک۔',
        fa: 'دفاع در پرونده‌های جنایی و جنحه، از مرحله تحقیقات تا صدور حکم و تجدیدنظر.',
        de: 'Verteidigung in Straf- und Vergehensverfahren, von den Ermittlungen bis zum Urteil und zur Berufung.',
      },
    },
    {
      id: 'family',
      icon: 'family',
      title: {
        ar: 'الأحوال الشخصية والأسرة', en: 'Family & Personal Status', fr: 'Droit de la famille et statut personnel',
        ru: 'Семейное право и личный статус', hi: 'पारिवारिक कानून और व्यक्तिगत स्थिति', ur: 'عائلی قوانین اور شخصی احوال',
        fa: 'خانواده و احوال شخصیه',
        de: 'Familien- und Personenstandsrecht',
      },
      text: {
        ar: 'الزواج والطلاق والحضانة والنفقة والإرث، بسرية تامة واهتمام بمصلحة الأسرة.',
        en: 'Marriage, divorce, custody, maintenance and inheritance, handled discreetly with the family in mind.',
        fr: 'Mariage, divorce, garde des enfants, pension alimentaire et succession, traités avec discrétion et dans l’intérêt de la famille.',
        ru: 'Брак, развод, опека над детьми, алименты и наследство — конфиденциально и с учётом интересов семьи.',
        hi: 'विवाह, तलाक, बच्चों की अभिरक्षा, भरण-पोषण और विरासत, पूरी गोपनीयता और परिवार के हित को ध्यान में रखते हुए।',
        ur: 'نکاح، طلاق، بچوں کی تحویل، نان نفقہ اور وراثت، مکمل رازداری اور خاندان کے مفاد کو مدِنظر رکھتے ہوئے۔',
        fa: 'ازدواج، طلاق، حضانت، نفقه و ارث، با رازداری کامل و توجه به مصلحت خانواده.',
        de: 'Ehe, Scheidung, Sorgerecht, Unterhalt und Erbschaft – diskret und mit Blick auf die Familie.',
      },
    },
    {
      id: 'civil',
      icon: 'document',
      title: {
        ar: 'القضايا المدنية', en: 'Civil Law', fr: 'Droit civil', ru: 'Гражданское право',
        hi: 'दीवानी कानून', ur: 'دیوانی مقدمات', fa: 'دعاوی مدنی', de: 'Zivilrecht',
      },
      text: {
        ar: 'المطالبات والتعويضات والنزاعات المدنية بين الأفراد والجهات.',
        en: 'Civil claims, compensation and disputes between individuals and organisations.',
        fr: 'Réclamations civiles, indemnisations et litiges entre particuliers et organisations.',
        ru: 'Гражданские иски, возмещение ущерба и споры между частными лицами и организациями.',
        hi: 'व्यक्तियों और संस्थाओं के बीच दीवानी दावे, मुआवज़ा और विवाद।',
        ur: 'افراد اور اداروں کے درمیان دیوانی دعوے، معاوضہ اور تنازعات۔',
        fa: 'مطالبات، خسارت‌ها و اختلافات مدنی میان اشخاص و نهادها.',
        de: 'Zivilklagen, Schadensersatz und Streitigkeiten zwischen Privatpersonen und Organisationen.',
      },
    },
    {
      id: 'corporate',
      icon: 'building',
      title: {
        ar: 'قانون الشركات والتجارة', en: 'Corporate & Commercial Law', fr: 'Droit des sociétés et droit commercial',
        ru: 'Корпоративное и коммерческое право', hi: 'कॉरपोरेट और वाणिज्यिक कानून', ur: 'کارپوریٹ اور تجارتی قانون',
        fa: 'حقوق شرکت‌ها و تجارت',
        de: 'Gesellschafts- und Handelsrecht',
      },
      text: {
        ar: 'تأسيس الشركات وعقود الشراكة والنزاعات التجارية وحوكمة الأعمال.',
        en: 'Company matters, partnership agreements, commercial disputes and business governance.',
        fr: 'Questions de droit des sociétés, contrats d’association, litiges commerciaux et gouvernance d’entreprise.',
        ru: 'Корпоративные вопросы, партнёрские соглашения, коммерческие споры и корпоративное управление.',
        hi: 'कंपनी से जुड़े मामले, साझेदारी समझौते, वाणिज्यिक विवाद और व्यावसायिक प्रशासन।',
        ur: 'کمپنی سے متعلق امور، شراکت داری کے معاہدے، تجارتی تنازعات اور کاروباری نظم و نسق۔',
        fa: 'امور شرکت‌ها، قراردادهای مشارکت، دعاوی تجاری و حاکمیت شرکتی.',
        de: 'Gesellschaftsangelegenheiten, Gesellschafterverträge, Handelsstreitigkeiten und Unternehmensführung.',
      },
    },
    {
      id: 'labour',
      icon: 'briefcase',
      title: {
        ar: 'قضايا العمل والعمال', en: 'Labour Law', fr: 'Droit du travail', ru: 'Трудовое право',
        hi: 'श्रम कानून', ur: 'لیبر قانون', fa: 'حقوق کار', de: 'Arbeitsrecht',
      },
      text: {
        ar: 'نزاعات عقود العمل والمستحقات ونهاية الخدمة، لأصحاب العمل والموظفين.',
        en: 'Employment contract disputes, dues and end-of-service benefits, for employers and employees.',
        fr: 'Litiges liés aux contrats de travail, aux sommes dues et aux indemnités de fin de service, pour employeurs et salariés.',
        ru: 'Споры по трудовым договорам, задолженностям по выплатам и выходным пособиям — для работодателей и работников.',
        hi: 'नियोक्ताओं और कर्मचारियों के लिए रोज़गार अनुबंध, बकाया भुगतान और सेवा-समाप्ति लाभ से जुड़े विवाद।',
        ur: 'آجروں اور ملازمین کے لیے ملازمت کے معاہدوں، واجبات اور اختتامِ ملازمت کے فوائد سے متعلق تنازعات۔',
        fa: 'اختلافات قرارداد کار، مطالبات و مزایای پایان خدمت، برای کارفرمایان و کارکنان.',
        de: 'Streitigkeiten aus Arbeitsverträgen, Ansprüche und Abfindungen – für Arbeitgeber und Arbeitnehmer.',
      },
    },
    {
      id: 'property',
      icon: 'home',
      title: {
        ar: 'العقارات والإيجارات', en: 'Property & Tenancy', fr: 'Immobilier et baux', ru: 'Недвижимость и аренда',
        hi: 'संपत्ति और किरायेदारी', ur: 'جائیداد اور کرایہ داری', fa: 'املاک و اجاره', de: 'Immobilien- und Mietrecht',
      },
      text: {
        ar: 'نزاعات الإيجار والتملك والبيع والشراء أمام مراكز فض المنازعات الإيجارية والمحاكم.',
        en: 'Tenancy, ownership and sale disputes before rental dispute centres and the courts.',
        fr: 'Litiges locatifs, de propriété et de vente devant les centres de règlement des litiges locatifs et les tribunaux.',
        ru: 'Споры об аренде, праве собственности и купле-продаже в центрах урегулирования арендных споров и в судах.',
        hi: 'किराया विवाद निपटान केंद्रों और अदालतों में किरायेदारी, स्वामित्व और ख़रीद-बिक्री के विवाद।',
        ur: 'کرایہ داری کے تنازعات کے مراکز اور عدالتوں میں کرایہ داری، ملکیت اور خرید و فروخت کے تنازعات۔',
        fa: 'اختلافات اجاره، مالکیت و خرید و فروش در مراکز حل اختلافات اجاره و دادگاه‌ها.',
        de: 'Miet-, Eigentums- und Kaufstreitigkeiten vor den Mietschlichtungsstellen und den Gerichten.',
      },
    },
    {
      id: 'debt',
      icon: 'coins',
      title: {
        ar: 'تحصيل الديون', en: 'Debt Collection', fr: 'Recouvrement de créances', ru: 'Взыскание долгов',
        hi: 'ऋण वसूली', ur: 'قرض کی وصولی', fa: 'وصول مطالبات', de: 'Forderungseinzug',
      },
      text: {
        ar: 'استرداد المبالغ المستحقة والشيكات المرتجعة ودياً أو قضائياً، وتنفيذ الأحكام.',
        en: 'Recovering unpaid amounts and bounced cheques, amicably or through the courts, and enforcing judgments.',
        fr: 'Recouvrement des sommes impayées et des chèques sans provision, à l’amiable ou en justice, et exécution des jugements.',
        ru: 'Взыскание задолженностей и возвращённых чеков в досудебном или судебном порядке, исполнение судебных решений.',
        hi: 'बकाया राशि और बाउंस चेक की वसूली, आपसी समझौते से या अदालत के ज़रिए, और फ़ैसलों का प्रवर्तन।',
        ur: 'واجب الادا رقوم اور باؤنس چیکوں کی وصولی، باہمی تصفیے یا عدالت کے ذریعے، اور فیصلوں پر عمل درآمد۔',
        fa: 'وصول مبالغ معوق و چک‌های برگشتی، به‌صورت دوستانه یا از طریق دادگاه، و اجرای احکام.',
        de: 'Einziehung offener Beträge und geplatzter Schecks, außergerichtlich oder gerichtlich, sowie Vollstreckung von Urteilen.',
      },
    },
    {
      id: 'accident',
      icon: 'car',
      title: {
        ar: 'تعويضات الحوادث', en: 'Accident Claims', fr: 'Indemnisation des accidents', ru: 'Компенсации при несчастных случаях',
        hi: 'दुर्घटना मुआवज़ा', ur: 'حادثات کا معاوضہ', fa: 'خسارت حوادث', de: 'Unfallansprüche',
      },
      text: {
        ar: 'المطالبة بالتعويض عن الإصابات وحوادث الطرق وإصابات العمل ومطالبات التأمين.',
        en: 'Compensation for personal injury, road accidents, workplace injuries and insurance claims.',
        fr: 'Indemnisation des dommages corporels, des accidents de la route et du travail, et réclamations d’assurance.',
        ru: 'Возмещение вреда здоровью, ущерба от ДТП и производственных травм, страховые претензии.',
        hi: 'व्यक्तिगत चोट, सड़क दुर्घटनाओं, कार्यस्थल पर लगी चोटों और बीमा दावों के लिए मुआवज़ा।',
        ur: 'ذاتی چوٹ، سڑک حادثات، کام کی جگہ پر چوٹوں اور انشورنس دعووں کا معاوضہ۔',
        fa: 'مطالبه خسارت آسیب‌های جسمی، تصادفات رانندگی، حوادث کار و دعاوی بیمه.',
        de: 'Entschädigung bei Personenschäden, Verkehrsunfällen, Arbeitsunfällen und Versicherungsansprüchen.',
      },
    },
    {
      id: 'traffic',
      icon: 'traffic',
      title: {
        ar: 'المخالفات والقضايا المرورية', en: 'Traffic Law', fr: 'Droit routier', ru: 'Дорожное право',
        hi: 'यातायात कानून', ur: 'ٹریفک قوانین', fa: 'تخلفات و دعاوی رانندگی', de: 'Verkehrsrecht',
      },
      text: {
        ar: 'الاعتراض على المخالفات وسحب الرخص وقضايا المسؤولية عن الحوادث المرورية.',
        en: 'Challenging traffic fines and licence suspensions, and liability in traffic collisions.',
        fr: 'Contestation des amendes et des suspensions de permis, et responsabilité dans les accidents de la circulation.',
        ru: 'Обжалование штрафов и лишения прав, ответственность при дорожно-транспортных происшествиях.',
        hi: 'ट्रैफ़िक जुर्मानों और लाइसेंस निलंबन को चुनौती, और सड़क दुर्घटनाओं में दायित्व के मामले।',
        ur: 'ٹریفک جرمانوں اور لائسنس کی معطلی کو چیلنج کرنا، اور ٹریفک حادثات میں ذمہ داری کے مقدمات۔',
        fa: 'اعتراض به جریمه‌ها و تعلیق گواهینامه، و مسئولیت در تصادفات رانندگی.',
        de: 'Anfechtung von Bußgeldern und Führerscheinentzug sowie Haftung bei Verkehrsunfällen.',
      },
    },
    {
      id: 'arbitration',
      icon: 'handshake',
      title: {
        ar: 'التحكيم وتسوية النزاعات', en: 'Arbitration & Dispute Resolution', fr: 'Arbitrage et règlement des litiges',
        ru: 'Арбитраж и урегулирование споров', hi: 'पंचाट और विवाद समाधान', ur: 'ثالثی اور تنازعات کا حل',
        fa: 'داوری و حل اختلاف',
        de: 'Schiedsverfahren & Streitbeilegung',
      },
      text: {
        ar: 'التمثيل في إجراءات التحكيم والوساطة وتنفيذ أحكام التحكيم.',
        en: 'Representation in arbitration and mediation, and enforcement of arbitral awards.',
        fr: 'Représentation en arbitrage et en médiation, et exécution des sentences arbitrales.',
        ru: 'Представительство в арбитраже и медиации, исполнение арбитражных решений.',
        hi: 'पंचाट (आर्बिट्रेशन) और मध्यस्थता की कार्यवाही में प्रतिनिधित्व, और पंचाट निर्णयों का प्रवर्तन।',
        ur: 'ثالثی اور مصالحت کی کارروائیوں میں نمائندگی، اور ثالثی فیصلوں پر عمل درآمد۔',
        fa: 'نمایندگی در داوری و میانجیگری، و اجرای آرای داوری.',
        de: 'Vertretung in Schieds- und Mediationsverfahren sowie Vollstreckung von Schiedssprüchen.',
      },
    },
    {
      id: 'maritime',
      icon: 'anchor',
      title: {
        ar: 'القانون البحري', en: 'Maritime Law', fr: 'Droit maritime', ru: 'Морское право',
        hi: 'समुद्री कानून', ur: 'بحری قانون', fa: 'حقوق دریایی', de: 'Seerecht',
      },
      text: {
        ar: 'نزاعات الشحن والسفن والبضائع والتأمين البحري.',
        en: 'Disputes involving shipping, vessels, cargo and marine insurance.',
        fr: 'Litiges relatifs au transport maritime, aux navires, aux marchandises et à l’assurance maritime.',
        ru: 'Споры, связанные с морскими перевозками, судами, грузами и морским страхованием.',
        hi: 'जहाज़रानी, जहाज़ों, माल और समुद्री बीमा से जुड़े विवाद।',
        ur: 'جہاز رانی، بحری جہازوں، سامان اور بحری انشورنس سے متعلق تنازعات۔',
        fa: 'اختلافات مربوط به حمل‌ونقل دریایی، کشتی‌ها، کالا و بیمه دریایی.',
        de: 'Streitigkeiten rund um Schifffahrt, Schiffe, Ladung und Seeversicherung.',
      },
    },
    {
      id: 'ip',
      icon: 'bulb',
      title: {
        ar: 'الملكية الفكرية', en: 'Intellectual Property', fr: 'Propriété intellectuelle', ru: 'Интеллектуальная собственность',
        hi: 'बौद्धिक संपदा', ur: 'دانشورانہ املاک', fa: 'مالکیت فکری', de: 'Geistiges Eigentum',
      },
      text: {
        ar: 'حماية العلامات التجارية وحقوق المؤلف ومواجهة التعدي عليها.',
        en: 'Protecting trademarks and copyright, and acting against infringement.',
        fr: 'Protection des marques et des droits d’auteur, et actions contre la contrefaçon.',
        ru: 'Защита товарных знаков и авторских прав, противодействие их нарушению.',
        hi: 'ट्रेडमार्क और कॉपीराइट की सुरक्षा, और उल्लंघन के विरुद्ध कार्रवाई।',
        ur: 'ٹریڈ مارک اور کاپی رائٹ کا تحفظ، اور خلاف ورزی کے خلاف کارروائی۔',
        fa: 'حمایت از علائم تجاری و حق مؤلف، و اقدام در برابر نقض آن‌ها.',
        de: 'Schutz von Marken und Urheberrechten sowie Vorgehen gegen Rechtsverletzungen.',
      },
    },
    {
      id: 'contracts',
      icon: 'pen',
      title: {
        ar: 'صياغة العقود ومراجعتها', en: 'Contract Drafting & Review', fr: 'Rédaction et révision de contrats',
        ru: 'Составление и проверка договоров', hi: 'अनुबंध का मसौदा और समीक्षा', ur: 'معاہدوں کی تیاری اور جائزہ',
        fa: 'تنظیم و بررسی قراردادها',
        de: 'Vertragsgestaltung & -prüfung',
      },
      text: {
        ar: 'صياغة العقود ومراجعتها وتقييم مخاطرها القانونية قبل التوقيع.',
        en: 'Drafting and reviewing contracts and assessing their legal risks before you sign.',
        fr: 'Rédaction et révision de contrats, et évaluation de leurs risques juridiques avant signature.',
        ru: 'Составление и проверка договоров, оценка юридических рисков до подписания.',
        hi: 'हस्ताक्षर से पहले अनुबंधों का मसौदा तैयार करना, उनकी समीक्षा और कानूनी जोखिमों का आकलन।',
        ur: 'دستخط سے پہلے معاہدوں کی تیاری، ان کا جائزہ اور قانونی خطرات کا تجزیہ۔',
        fa: 'تنظیم و بررسی قراردادها و ارزیابی ریسک‌های حقوقی آن‌ها پیش از امضا.',
        de: 'Entwurf und Prüfung von Verträgen und Bewertung ihrer rechtlichen Risiken vor der Unterzeichnung.',
      },
    },
    {
      id: 'business-setup',
      icon: 'flag',
      title: {
        ar: 'تأسيس الأعمال', en: 'Business Setup', fr: 'Création d’entreprise', ru: 'Регистрация бизнеса',
        hi: 'व्यवसाय स्थापना', ur: 'کاروبار کا قیام', fa: 'ثبت و راه‌اندازی کسب‌وکار', de: 'Unternehmensgründung',
      },
      text: {
        ar: 'الإجراءات القانونية لتأسيس الشركات في البر الرئيسي والمناطق الحرة.',
        en: 'The legal steps of setting up a company on the mainland or in a free zone.',
        fr: 'Les démarches juridiques pour créer une société sur le territoire continental (mainland) ou en zone franche.',
        ru: 'Юридическое сопровождение регистрации компании на материковой части ОАЭ или в свободной экономической зоне.',
        hi: 'मेनलैंड या फ़्री ज़ोन में कंपनी स्थापित करने की कानूनी प्रक्रिया।',
        ur: 'مین لینڈ یا فری زون میں کمپنی قائم کرنے کے قانونی مراحل۔',
        fa: 'مراحل حقوقی تأسیس شرکت در سرزمین اصلی یا مناطق آزاد.',
        de: 'Die rechtlichen Schritte zur Gründung eines Unternehmens auf dem Festland oder in einer Freihandelszone.',
      },
    },
    {
      id: 'tax',
      icon: 'percent',
      title: {
        ar: 'الضرائب وضريبة القيمة المضافة', en: 'Tax & VAT', fr: 'Fiscalité et TVA', ru: 'Налоги и НДС',
        hi: 'कर और वैट', ur: 'ٹیکس اور ویٹ', fa: 'مالیات و ارزش افزوده', de: 'Steuern & Mehrwertsteuer',
      },
      text: {
        ar: 'الاستشارات المتعلقة بضريبة القيمة المضافة وضريبة الشركات والاعتراض على القرارات الضريبية.',
        en: 'Advice on VAT and corporate tax, and objections to tax decisions.',
        fr: 'Conseil en TVA et en impôt sur les sociétés, et contestation des décisions fiscales.',
        ru: 'Консультации по НДС и корпоративному налогу, обжалование налоговых решений.',
        hi: 'वैट और कॉरपोरेट टैक्स पर सलाह, और कर निर्णयों पर आपत्ति।',
        ur: 'ویٹ اور کارپوریٹ ٹیکس سے متعلق مشاورت، اور ٹیکس فیصلوں پر اعتراض۔',
        fa: 'مشاوره درباره مالیات بر ارزش افزوده و مالیات شرکت‌ها، و اعتراض به تصمیمات مالیاتی.',
        de: 'Beratung zu Mehrwert- und Körperschaftsteuer sowie Einsprüche gegen Steuerbescheide.',
      },
    },
    {
      id: 'bankruptcy',
      icon: 'chartdown',
      title: {
        ar: 'الإفلاس والتعثر المالي', en: 'Bankruptcy & Insolvency', fr: 'Faillite et insolvabilité', ru: 'Банкротство и несостоятельность',
        hi: 'दिवालियापन और ऋण-अक्षमता', ur: 'دیوالیہ پن اور مالی مشکلات', fa: 'ورشکستگی و اعسار', de: 'Konkurs & Insolvenz',
      },
      text: {
        ar: 'إجراءات الإفلاس والصلح الواقي وإعادة الهيكلة المالية للأفراد والشركات.',
        en: 'Bankruptcy, protective composition and financial restructuring for individuals and companies.',
        fr: 'Faillite, concordat préventif et restructuration financière pour les particuliers et les entreprises.',
        ru: 'Банкротство, превентивное мировое соглашение и финансовая реструктуризация для физических лиц и компаний.',
        hi: 'व्यक्तियों और कंपनियों के लिए दिवालियापन, निवारक समझौता और वित्तीय पुनर्गठन।',
        ur: 'افراد اور کمپنیوں کے لیے دیوالیہ پن، حفاظتی مصالحت اور مالی تنظیمِ نو۔',
        fa: 'ورشکستگی، صلح پیشگیرانه و بازسازی مالی برای اشخاص و شرکت‌ها.',
        de: 'Konkurs, Vergleichsverfahren und finanzielle Restrukturierung für Privatpersonen und Unternehmen.',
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
      name: {
        ar: 'المحامي عبدالله خلف النقبي', en: 'Abdalla Khalaf Alnaqbi', fr: 'Abdalla Khalaf Alnaqbi',
        ru: 'Абдулла Халаф Аль-Накби', hi: 'अब्दुल्ला ख़लफ़ अलनक़बी', ur: 'عبداللہ خلف النقبی', fa: 'عبدالله خلف النقبی', de: 'Abdalla Khalaf Alnaqbi',
      },
      role: {
        ar: 'محامٍ ومستشار قانوني', en: 'Advocate & Legal Consultant', fr: 'Avocat et conseiller juridique',
        ru: 'Адвокат и юридический консультант', hi: 'एडवोकेट और कानूनी सलाहकार', ur: 'ایڈووکیٹ اور قانونی مشیر',
        fa: 'وکیل و مشاور حقوقی',
        de: 'Rechtsanwalt & Rechtsberater',
      },
      credential: null,
      phones: ['+971 50 530 5053'],
      email: 'abdullahalnaqbiadvocates@gmail.com',
      alt: {
        ar: 'صورة المحامي عبدالله خلف النقبي',
        en: 'Portrait of Advocate Abdalla Khalaf Alnaqbi',
        fr: 'Portrait de Maître Abdalla Khalaf Alnaqbi, avocat',
        ru: 'Портрет адвоката Абдуллы Халафа Аль-Накби',
        hi: 'एडवोकेट अब्दुल्ला ख़लफ़ अलनक़बी का चित्र',
        ur: 'ایڈووکیٹ عبداللہ خلف النقبی کی تصویر',
        fa: 'تصویر وکیل عبدالله خلف النقبی',
        de: 'Porträt von Rechtsanwalt Abdalla Khalaf Alnaqbi',
      },
    },
    {
      id: 'mohi',
      image: 'mohi.jpg',
      crop: { left: 0.31, top: 0.06, width: 0.42, height: 0.495 },
      name: {
        ar: 'المستشار محيي الدين جاويش', en: 'Mohi Al-Din Gawish', fr: 'Mohi Al-Din Gawish',
        ru: 'Мохи ад-Дин Гавиш', hi: 'मोही अल-दीन गाविश', ur: 'محی الدین جاویش', fa: 'محی‌الدین جاویش', de: 'Mohi Al-Din Gawish',
      },
      role: {
        ar: 'مستشار قانوني', en: 'Legal Advisor', fr: 'Conseiller juridique', ru: 'Юридический советник',
        hi: 'कानूनी सलाहकार', ur: 'قانونی مشیر', fa: 'مشاور حقوقی', de: 'Rechtsberater',
      },
      credential: {
        ar: 'ماجستير في القانون وتمهيدي دكتوراه',
        en: "Master's in Law and doctoral preparatory year",
        fr: 'Master en droit et année préparatoire au doctorat',
        ru: 'Магистр права, подготовительный курс докторантуры',
        hi: 'विधि में स्नातकोत्तर (मास्टर्स) और डॉक्टरेट का प्रारंभिक वर्ष',
        ur: 'قانون میں ماسٹرز اور ڈاکٹریٹ کا ابتدائی سال',
        fa: 'کارشناسی ارشد حقوق و دوره مقدماتی دکتری',
        de: 'Master in Rechtswissenschaften und vorbereitendes Promotionsjahr',
      },
      phones: ['+971 58 980 8955', '+971 58 559 3221'],
      email: 'mohyfathalla89@gmail.com',
      alt: {
        ar: 'صورة المستشار القانوني محيي الدين جاويش',
        en: 'Portrait of Legal Advisor Mohi Al-Din Gawish',
        fr: 'Portrait du conseiller juridique Mohi Al-Din Gawish',
        ru: 'Портрет юридического советника Мохи ад-Дина Гавиша',
        hi: 'कानूनी सलाहकार मोही अल-दीन गाविश का चित्र',
        ur: 'قانونی مشیر محی الدین جاویش کی تصویر',
        fa: 'تصویر مشاور حقوقی محی‌الدین جاویش',
        de: 'Porträt von Rechtsberater Mohi Al-Din Gawish',
      },
    },
  ],

  // ── All page wording ─────────────────────────────────────────────────
  text: {
    ar: {
      title: 'مؤسسة عبدالله النقبي للمحاماة والاستشارات القانونية | دبي',
      description:
        'مؤسسة عبدالله النقبي للمحاماة والاستشارات القانونية في المرقبات، دبي. محاماة واستشارات في القضايا الجزائية والأسرية والمدنية والتجارية والعمالية والعقارية وغيرها. تواصل معنا عبر واتساب أو الهاتف.',
      skip: 'تخطَّ إلى المحتوى',
      nav: { about: 'من نحن', services: 'خدماتنا', team: 'فريقنا', contact: 'تواصل معنا' },
      navLabel: 'التنقل الرئيسي',
      menu: 'القائمة',
      themeToLight: 'التبديل إلى الوضع الفاتح',
      themeToDark: 'التبديل إلى الوضع الداكن',
      language: 'اللغة',
      whatsapp: 'واتساب',
      whatsappAria: 'تواصل معنا عبر واتساب',
      call: 'اتصل بنا',
      regarding: 'بخصوص',
      area: 'المرقبات، دبي',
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
      title: 'Abdullah Al Naqbi Advocates & Legal Consultants | Dubai',
      description:
        'Abdullah Al Naqbi Advocates & Legal Consultants in Al Muraqqabat, Dubai. Advocacy and legal advice in criminal, family, civil, corporate, labour, property law and more. Reach us on WhatsApp or by phone.',
      skip: 'Skip to content',
      nav: { about: 'About', services: 'Services', team: 'Team', contact: 'Contact' },
      navLabel: 'Main navigation',
      menu: 'Menu',
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
      language: 'Language',
      whatsapp: 'WhatsApp',
      whatsappAria: 'Contact us on WhatsApp',
      call: 'Call us',
      regarding: 'Regarding',
      area: 'Al Muraqqabat, Dubai',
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
    fr: {
      title: 'Abdullah Al Naqbi Avocats & Conseillers Juridiques | Dubaï',
      description:
        'Cabinet Abdullah Al Naqbi Avocats & Conseillers Juridiques à Al Muraqqabat, Dubaï. Représentation et conseil juridique en droit pénal, de la famille, civil, des sociétés, du travail, immobilier et plus encore. Contactez-nous sur WhatsApp ou par téléphone.',
      skip: 'Aller au contenu',
      nav: { about: 'À propos', services: 'Services', team: 'Équipe', contact: 'Contact' },
      navLabel: 'Navigation principale',
      menu: 'Menu',
      themeToLight: 'Passer au mode clair',
      themeToDark: 'Passer au mode sombre',
      language: 'Langue',
      whatsapp: 'WhatsApp',
      whatsappAria: 'Contactez-nous sur WhatsApp',
      call: 'Appelez-nous',
      regarding: 'Objet',
      area: 'Al Muraqqabat, Dubaï',
      hero: {
        eyebrow: 'Dubaï, Émirats arabes unis',
        lead: 'Représentation et conseil juridique à Dubaï : droit pénal, de la famille, civil, des sociétés, du travail, immobilier et plus encore. Contactez-nous directement sur WhatsApp ou par téléphone.',
        whatsapp: 'Démarrez votre consultation sur WhatsApp',
      },
      about: {
        title: 'Qui sommes-nous',
        body: [
          'Abdullah Al Naqbi Avocats & Conseillers Juridiques est un cabinet d’avocats établi à Al Muraqqabat, à Dubaï.',
          'Le cabinet est dirigé par Maître Abdalla Khalaf Alnaqbi et le conseiller juridique Mohi Al-Din Gawish. Nous vous écoutons avec attention et vous apportons un avis juridique clair dans de nombreux domaines du droit, pour les particuliers comme pour les entreprises.',
        ],
      },
      services: { title: 'Nos services', ask: 'Demander sur WhatsApp' },
      team: { title: 'Notre équipe', phone: 'Téléphone', email: 'E-mail' },
      cta: {
        title: 'Comment pouvons-nous vous aider ?',
        text: 'Envoyez-nous un message sur WhatsApp ou appelez-nous directement.',
      },
      contact: {
        title: 'Nous contacter',
        phones: 'Téléphone',
        emails: 'E-mail',
        address: 'Adresse',
        maps: 'Ouvrir dans Maps',
        mapTitle: 'Carte de l’emplacement de notre cabinet à Al Muraqqabat, Dubaï',
        social: 'Suivez-nous',
        newTab: '(s’ouvre dans un nouvel onglet)',
      },
      footer: { rights: 'Tous droits réservés' },
      logoAlt: 'Logo d’Abdullah Al Naqbi Avocats & Conseillers Juridiques : la balance de la justice dans un écusson doré',
    },
    de: {
      title: 'Abdullah Al Naqbi Rechtsanwälte & Rechtsberater | Dubai',
      description:
        'Abdullah Al Naqbi Rechtsanwälte & Rechtsberater in Al Muraqqabat, Dubai. Prozessvertretung und Rechtsberatung im Straf-, Familien-, Zivil-, Gesellschafts-, Arbeits- und Immobilienrecht und mehr. Erreichen Sie uns per WhatsApp oder Telefon.',
      skip: 'Zum Inhalt springen',
      nav: { about: 'Über uns', services: 'Leistungen', team: 'Team', contact: 'Kontakt' },
      navLabel: 'Hauptnavigation',
      menu: 'Menü',
      themeToLight: 'Zum hellen Modus wechseln',
      themeToDark: 'Zum dunklen Modus wechseln',
      language: 'Sprache',
      whatsapp: 'WhatsApp',
      whatsappAria: 'Kontaktieren Sie uns per WhatsApp',
      call: 'Anrufen',
      regarding: 'Betreff',
      area: 'Al Muraqqabat, Dubai',
      hero: {
        eyebrow: 'Dubai, Vereinigte Arabische Emirate',
        lead: 'Prozessvertretung und Rechtsberatung in Dubai: Straf-, Familien-, Zivil-, Gesellschafts-, Arbeits- und Immobilienrecht und mehr. Erreichen Sie uns direkt per WhatsApp oder Telefon.',
        whatsapp: 'Beratung per WhatsApp starten',
      },
      about: {
        title: 'Über uns',
        body: [
          'Abdullah Al Naqbi Rechtsanwälte & Rechtsberater ist eine Anwaltskanzlei mit Sitz in Al Muraqqabat, Dubai.',
          'Die Kanzlei wird von Rechtsanwalt Abdalla Khalaf Alnaqbi und Rechtsberater Mohi Al-Din Gawish geleitet. Wir hören genau zu und beraten Privatpersonen und Unternehmen klar und verständlich in einem breiten Spektrum von Rechtsgebieten.',
        ],
      },
      services: { title: 'Unsere Leistungen', ask: 'Per WhatsApp fragen' },
      team: { title: 'Unser Team', phone: 'Telefon', email: 'E-Mail' },
      cta: {
        title: 'Wie können wir Ihnen helfen?',
        text: 'Schreiben Sie uns per WhatsApp oder rufen Sie uns direkt an.',
      },
      contact: {
        title: 'Kontakt',
        phones: 'Telefon',
        emails: 'E-Mail',
        address: 'Adresse',
        maps: 'In Karten öffnen',
        mapTitle: 'Karte unseres Bürostandorts in Al Muraqqabat, Dubai',
        social: 'Folgen Sie uns',
        newTab: '(öffnet in einem neuen Tab)',
      },
      footer: { rights: 'Alle Rechte vorbehalten' },
      logoAlt: 'Logo von Abdullah Al Naqbi Rechtsanwälte & Rechtsberater: Waage der Justiz in einem goldenen Schild',
    },
    ru: {
      title: 'Абдулла Аль-Накби — адвокаты и юридические консультанты | Дубай',
      description:
        'Юридическая фирма «Абдулла Аль-Накби — адвокаты и юридические консультанты» в районе Аль-Мураккабат, Дубай. Судебное представительство и консультации по уголовному, семейному, гражданскому, корпоративному, трудовому праву, недвижимости и не только. Свяжитесь с нами в WhatsApp или по телефону.',
      skip: 'Перейти к содержанию',
      nav: { about: 'О нас', services: 'Услуги', team: 'Команда', contact: 'Контакты' },
      navLabel: 'Основная навигация',
      menu: 'Меню',
      themeToLight: 'Включить светлую тему',
      themeToDark: 'Включить тёмную тему',
      language: 'Язык',
      whatsapp: 'WhatsApp',
      whatsappAria: 'Написать нам в WhatsApp',
      call: 'Позвонить',
      regarding: 'Тема',
      area: 'Аль-Мураккабат, Дубай',
      hero: {
        eyebrow: 'Дубай, Объединённые Арабские Эмираты',
        lead: 'Судебное представительство и юридические консультации в Дубае: уголовное, семейное, гражданское, корпоративное, трудовое право, недвижимость и не только. Свяжитесь с нами напрямую в WhatsApp или по телефону.',
        whatsapp: 'Начать консультацию в WhatsApp',
      },
      about: {
        title: 'О нас',
        body: [
          '«Абдулла Аль-Накби — адвокаты и юридические консультанты» — юридическая фирма в районе Аль-Мураккабат, Дубай.',
          'Фирму возглавляют адвокат Абдулла Халаф Аль-Накби и юридический советник Мохи ад-Дин Гавиш. Мы внимательно выслушаем вас и дадим ясную юридическую консультацию в самых разных областях права — частным лицам и компаниям.',
        ],
      },
      services: { title: 'Наши услуги', ask: 'Спросить в WhatsApp' },
      team: { title: 'Наша команда', phone: 'Телефон', email: 'Эл. почта' },
      cta: {
        title: 'Чем мы можем помочь?',
        text: 'Напишите нам в WhatsApp или позвоните напрямую.',
      },
      contact: {
        title: 'Контакты',
        phones: 'Телефон',
        emails: 'Эл. почта',
        address: 'Адрес',
        maps: 'Открыть на карте',
        mapTitle: 'Карта расположения нашего офиса в Аль-Мураккабат, Дубай',
        social: 'Мы в соцсетях',
        newTab: '(откроется в новой вкладке)',
      },
      footer: { rights: 'Все права защищены' },
      logoAlt: 'Логотип фирмы «Абдулла Аль-Накби — адвокаты и юридические консультанты»: весы правосудия в золотом щите',
    },
    hi: {
      title: 'अब्दुल्ला अल नक़बी एडवोकेट्स एवं लीगल कंसल्टेंट्स | दुबई',
      description:
        'दुबई के अल मुरक़्क़बात में स्थित अब्दुल्ला अल नक़बी एडवोकेट्स एवं लीगल कंसल्टेंट्स। आपराधिक, पारिवारिक, दीवानी, कॉरपोरेट, श्रम, संपत्ति और अन्य कानूनी मामलों में वकालत और कानूनी सलाह। व्हाट्सऐप या फ़ोन पर हमसे संपर्क करें।',
      skip: 'सामग्री पर जाएँ',
      nav: { about: 'हमारे बारे में', services: 'सेवाएँ', team: 'टीम', contact: 'संपर्क' },
      navLabel: 'मुख्य नेविगेशन',
      menu: 'मेन्यू',
      themeToLight: 'लाइट मोड पर जाएँ',
      themeToDark: 'डार्क मोड पर जाएँ',
      language: 'भाषा',
      whatsapp: 'व्हाट्सऐप',
      whatsappAria: 'व्हाट्सऐप पर हमसे संपर्क करें',
      call: 'हमें कॉल करें',
      regarding: 'विषय',
      area: 'अल मुरक़्क़बात, दुबई',
      hero: {
        eyebrow: 'दुबई, संयुक्त अरब अमीरात',
        lead: 'दुबई में वकालत और कानूनी सलाह: आपराधिक, पारिवारिक, दीवानी, कॉरपोरेट, श्रम, संपत्ति और अन्य मामले। व्हाट्सऐप या फ़ोन पर सीधे हमसे संपर्क करें।',
        whatsapp: 'व्हाट्सऐप पर अपनी सलाह शुरू करें',
      },
      about: {
        title: 'हमारे बारे में',
        body: [
          'अब्दुल्ला अल नक़बी एडवोकेट्स एवं लीगल कंसल्टेंट्स दुबई के अल मुरक़्क़बात में स्थित एक लॉ फ़र्म है।',
          'फ़र्म का नेतृत्व एडवोकेट अब्दुल्ला ख़लफ़ अलनक़बी और कानूनी सलाहकार मोही अल-दीन गाविश करते हैं। हम आपकी बात ध्यान से सुनते हैं और व्यक्तियों तथा व्यवसायों को कानून के कई क्षेत्रों में स्पष्ट कानूनी सलाह देते हैं।',
        ],
      },
      services: { title: 'हमारी सेवाएँ', ask: 'व्हाट्सऐप पर पूछें' },
      team: { title: 'हमारी टीम', phone: 'फ़ोन', email: 'ईमेल' },
      cta: {
        title: 'हम आपकी कैसे मदद कर सकते हैं?',
        text: 'व्हाट्सऐप पर हमें संदेश भेजें या सीधे कॉल करें।',
      },
      contact: {
        title: 'संपर्क करें',
        phones: 'फ़ोन',
        emails: 'ईमेल',
        address: 'पता',
        maps: 'मैप में खोलें',
        mapTitle: 'अल मुरक़्क़बात, दुबई में हमारे कार्यालय का नक्शा',
        social: 'हमें फ़ॉलो करें',
        newTab: '(नए टैब में खुलता है)',
      },
      footer: { rights: 'सर्वाधिकार सुरक्षित' },
      logoAlt: 'अब्दुल्ला अल नक़बी एडवोकेट्स एवं लीगल कंसल्टेंट्स का लोगो: सुनहरी ढाल के भीतर न्याय का तराज़ू',
    },
    ur: {
      title: 'عبداللہ النقبی ایڈووکیٹس اینڈ لیگل کنسلٹنٹس | دبئی',
      description:
        'المرقبات، دبئی میں عبداللہ النقبی ایڈووکیٹس اینڈ لیگل کنسلٹنٹس۔ فوجداری، عائلی، دیوانی، کارپوریٹ، لیبر، جائیداد اور دیگر قانونی معاملات میں وکالت اور قانونی مشاورت۔ واٹس ایپ یا فون پر ہم سے رابطہ کریں۔',
      skip: 'مواد پر جائیں',
      nav: { about: 'ہمارے بارے میں', services: 'خدمات', team: 'ٹیم', contact: 'رابطہ' },
      navLabel: 'مرکزی نیویگیشن',
      menu: 'مینو',
      themeToLight: 'لائٹ موڈ پر جائیں',
      themeToDark: 'ڈارک موڈ پر جائیں',
      language: 'زبان',
      whatsapp: 'واٹس ایپ',
      whatsappAria: 'واٹس ایپ پر ہم سے رابطہ کریں',
      call: 'ہمیں کال کریں',
      regarding: 'بابت',
      area: 'المرقبات، دبئی',
      hero: {
        eyebrow: 'دبئی، متحدہ عرب امارات',
        lead: 'دبئی میں وکالت اور قانونی مشاورت: فوجداری، عائلی، دیوانی، کارپوریٹ، لیبر، جائیداد اور دیگر معاملات۔ واٹس ایپ یا فون پر براہِ راست ہم سے رابطہ کریں۔',
        whatsapp: 'واٹس ایپ پر اپنی مشاورت شروع کریں',
      },
      about: {
        title: 'ہمارے بارے میں',
        body: [
          'عبداللہ النقبی ایڈووکیٹس اینڈ لیگل کنسلٹنٹس دبئی کے علاقے المرقبات میں واقع ایک قانونی فرم ہے۔',
          'فرم کی قیادت ایڈووکیٹ عبداللہ خلف النقبی اور قانونی مشیر محی الدین جاویش کرتے ہیں۔ ہم آپ کی بات غور سے سنتے ہیں اور افراد اور کاروباری اداروں کو قانون کے مختلف شعبوں میں واضح قانونی رائے دیتے ہیں۔',
        ],
      },
      services: { title: 'ہماری خدمات', ask: 'واٹس ایپ پر پوچھیں' },
      team: { title: 'ہماری ٹیم', phone: 'فون', email: 'ای میل' },
      cta: {
        title: 'ہم آپ کی کیا مدد کر سکتے ہیں؟',
        text: 'واٹس ایپ پر ہمیں پیغام بھیجیں یا براہِ راست کال کریں۔',
      },
      contact: {
        title: 'رابطہ کریں',
        phones: 'فون',
        emails: 'ای میل',
        address: 'پتہ',
        maps: 'نقشے میں کھولیں',
        mapTitle: 'المرقبات، دبئی میں ہمارے دفتر کا نقشہ',
        social: 'ہمیں فالو کریں',
        newTab: '(نئی ٹیب میں کھلتا ہے)',
      },
      footer: { rights: 'جملہ حقوق محفوظ ہیں' },
      logoAlt: 'عبداللہ النقبی ایڈووکیٹس اینڈ لیگل کنسلٹنٹس کا لوگو: سنہری ڈھال کے اندر انصاف کا ترازو',
    },
    fa: {
      title: 'مؤسسه حقوقی و وکالت عبدالله النقبی | دبی',
      description:
        'مؤسسه حقوقی و وکالت عبدالله النقبی در منطقه المرقبات دبی. وکالت و مشاوره حقوقی در دعاوی کیفری، خانواده، مدنی، شرکت‌ها، کار، املاک و موارد دیگر. از طریق واتس‌اپ یا تلفن با ما در تماس باشید.',
      skip: 'رفتن به محتوا',
      nav: { about: 'درباره ما', services: 'خدمات', team: 'تیم ما', contact: 'تماس با ما' },
      navLabel: 'ناوبری اصلی',
      menu: 'منو',
      themeToLight: 'تغییر به حالت روشن',
      themeToDark: 'تغییر به حالت تیره',
      language: 'زبان',
      whatsapp: 'واتس‌اپ',
      whatsappAria: 'تماس با ما از طریق واتس‌اپ',
      call: 'تماس بگیرید',
      regarding: 'درباره',
      area: 'المرقبات، دبی',
      hero: {
        eyebrow: 'دبی، امارات متحده عربی',
        lead: 'وکالت و مشاوره حقوقی در دبی: دعاوی کیفری، خانواده، مدنی، تجاری، کار، املاک و موارد دیگر. مستقیماً از طریق واتس‌اپ یا تلفن با ما در تماس باشید.',
        whatsapp: 'مشاوره خود را در واتس‌اپ آغاز کنید',
      },
      about: {
        title: 'درباره ما',
        body: [
          'مؤسسه حقوقی و وکالت عبدالله النقبی یک دفتر وکالت در منطقه المرقبات دبی است.',
          'این مؤسسه را وکیل عبدالله خلف النقبی و مشاور حقوقی محی‌الدین جاویش اداره می‌کنند. ما با دقت به سخنان شما گوش می‌دهیم و در زمینه‌های گوناگون حقوقی، به اشخاص و شرکت‌ها نظر حقوقی روشن ارائه می‌کنیم.',
        ],
      },
      services: { title: 'خدمات ما', ask: 'در واتس‌اپ بپرسید' },
      team: { title: 'تیم ما', phone: 'تلفن', email: 'ایمیل' },
      cta: {
        title: 'چگونه می‌توانیم کمکتان کنیم؟',
        text: 'در واتس‌اپ برای ما پیام بفرستید یا مستقیماً تماس بگیرید.',
      },
      contact: {
        title: 'تماس با ما',
        phones: 'تلفن',
        emails: 'ایمیل',
        address: 'نشانی',
        maps: 'باز کردن در نقشه',
        mapTitle: 'نقشه موقعیت دفتر ما در المرقبات، دبی',
        social: 'ما را دنبال کنید',
        newTab: '(در زبانه جدید باز می‌شود)',
      },
      footer: { rights: 'همه حقوق محفوظ است' },
      logoAlt: 'نشان مؤسسه حقوقی و وکالت عبدالله النقبی: ترازوی عدالت درون سپری طلایی',
    },
  },
};

// ── Helpers (no need to edit) ──────────────────────────────────────────
export const defaultLang = site.languages[0].code;
export const langInfo = (code) => site.languages.find((l) => l.code === code);
export const langPath = (code) => (code === defaultLang ? '/' : `/${code}/`);

// Pass a service title to pre-fill the WhatsApp message with that service.
export const whatsappUrl = (lang, service) => {
  let msg = site.contact.whatsappMessage[lang];
  if (service) msg += ` (${site.text[lang].regarding}: ${service})`;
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
