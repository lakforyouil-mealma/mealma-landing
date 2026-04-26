export const SITE_URL = 'https://mealma.co.il';
export const BRAND_NAME = 'MeAlma';
export const BRAND_NAME_HE = 'מי אלמה';
export const BRAND_TAGLINE_HE = 'לק ג׳ל מקצועי';

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: BRAND_NAME,
  alternateName: [BRAND_NAME_HE, 'MeAlma מי אלמה', "לק ג׳ל MeAlma"],
  url: SITE_URL,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/icon.png`,
    width: 512,
    height: 512,
  },
  image: `${SITE_URL}/icon.png`,
  description:
    'MeAlma · מי אלמה — מותג לק ג׳ל מקצועי לטכנאיות ציפורניים. פיגמנט מלא בשכבה אחת, 14+ ימי עמידות, ללא TPO.',
  sameAs: ['https://instagram.com/lakforyou.il'],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    telephone: '+972-54-777-8055',
    email: 'Sharon@lakforyou.com',
    areaServed: 'IL',
    availableLanguage: ['he', 'en'],
  },
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'IL',
  },
};

export const brandSchema = {
  '@context': 'https://schema.org',
  '@type': 'Brand',
  '@id': `${SITE_URL}/#brand`,
  name: BRAND_NAME,
  alternateName: [BRAND_NAME_HE, "לק ג׳ל מי אלמה"],
  description:
    "מותג לק ג׳ל מקצועי שנבנה לטכנאיות ציפורניים. פיגמנט מלא, שליטה בכל מריחה, ללא TPO.",
  logo: `${SITE_URL}/icon.png`,
  url: SITE_URL,
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: `${BRAND_NAME} · ${BRAND_NAME_HE}`,
  alternateName: ["לק ג׳ל MeAlma", "מי אלמה לק ג׳ל"],
  inLanguage: 'he-IL',
  publisher: { '@id': `${SITE_URL}/#organization` },
  description:
    "לק ג׳ל מקצועי של MeAlma — פיגמנט מלא בשכבה אחת, 14+ ימי עמידות, ללא TPO.",
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE_URL}/catalog?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
};

export const homeBreadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'בית',
      item: SITE_URL,
    },
  ],
};

export const catalogBreadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'בית',
      item: SITE_URL,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: "קטלוג לק ג׳ל",
      item: `${SITE_URL}/catalog`,
    },
  ],
};

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: "מה זה לק ג׳ל MeAlma?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: "MeAlma · מי אלמה הוא מותג לק ג׳ל מקצועי לטכנאיות ציפורניים. הפורמולה מספקת פיגמנט מלא בשכבה אחת, עמידות של 14+ ימים, וללא TPO — בהתאם לתקנות EU המחמירות.",
      },
    },
    {
      '@type': 'Question',
      name: "כמה זמן מחזיק לק ג׳ל של MeAlma?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: "לק ג׳ל MeAlma עמיד 14+ ימים בשימוש מקצועי תקין, ללא קילופים או דהייה.",
      },
    },
    {
      '@type': 'Question',
      name: "האם הלק ג׳ל מתאים לכל מנורת UV/LED?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: "כן. הלק ג׳ל של MeAlma מתייבש תוך 30–60 שניות בכל מנורת UV/LED מקצועית.",
      },
    },
    {
      '@type': 'Question',
      name: "מה ההבדל בין לק ג׳ל לראבר בייס?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: "ראבר בייס הוא שכבת בסיס גמישה שמקנה אחיזה ועמידות לציפורן, ולק ג׳ל הוא שכבת הצבע שמעליו. ב-MeAlma תמצאו גם ראבר בייס שקוף וגם ראבר בייס בצבעים מלאים שמשמשים כצבע ובסיס בו זמנית.",
      },
    },
    {
      '@type': 'Question',
      name: "איך אפשר להזמין לק ג׳ל של MeAlma?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: "ניתן לעיין בקטלוג הצבעים באתר ולשלוח הזמנה ישירות בוואטסאפ. כל גוון לק ג׳ל במחיר 59 ₪, פוליג׳ל 118 ₪.",
      },
    },
  ],
};
