import type { Metadata, Viewport } from 'next';
import { cormorant, heebo } from './fonts';
import SmoothScroll from '@/components/SmoothScroll';
import ScrollProgress from '@/components/ScrollProgress';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import './globals.css';

export const metadata: Metadata = {
  title: "לק ג׳ל מקצועי — MeAlma מי אלמה | פיגמנט מלא, 14+ ימי עמידות",
  description:
    "MeAlma · מי אלמה — מותג לק ג׳ל מקצועי לטכנאיות. פיגמנט מלא בשכבה אחת, 14+ ימי עמידות, ללא TPO. לק ג׳ל, ראבר בייס בצבעים, בייס וטופ ופוליג׳ל. הזמינו ישירות בוואטסאפ.",
  metadataBase: new URL('https://mealma.co.il'),
  keywords: [
    "לק ג׳ל",
    "לק גל",
    "לק ג'ל",
    "לק ג׳ל מקצועי",
    "לק ג׳ל לטכנאיות",
    "לק ג׳ל MeAlma",
    "לק ג׳ל מי אלמה",
    "MeAlma",
    "מי אלמה",
    "ראבר בייס",
    "ראבר בייס בצבעים",
    "בייס וטופ",
    "פוליג׳ל",
    "ג׳ל מקצועי",
  ],
  openGraph: {
    title: "לק ג׳ל מקצועי — MeAlma מי אלמה",
    description:
      "מותג לק ג׳ל מקצועי. פיגמנט מלא בשכבה אחת, 14+ ימי עמידות, ללא TPO. נבנה לטכנאיות שלא מתפשרות.",
    locale: 'he_IL',
    type: 'website',
    url: 'https://mealma.co.il',
    siteName: 'MeAlma · מי אלמה',
  },
  twitter: {
    card: 'summary_large_image',
    title: "לק ג׳ל מקצועי — MeAlma מי אלמה",
    description:
      "מותג לק ג׳ל מקצועי. פיגמנט מלא, 14+ ימי עמידות, ללא TPO.",
  },
  alternates: {
    canonical: 'https://mealma.co.il',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  applicationName: 'MeAlma',
  authors: [{ name: 'MeAlma' }],
  category: 'Beauty & Personal Care',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F5EFE7',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="he"
      dir="rtl"
      className={`${cormorant.variable} ${heebo.variable}`}
    >
      <body>
        <a href="#main" className="skip-link">
          דלג לתוכן
        </a>
        <SmoothScroll />
        {children}
        <ScrollProgress />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
