import type { Metadata, Viewport } from 'next';
import { cormorant, heebo } from './fonts';
import SmoothScroll from '@/components/SmoothScroll';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import './globals.css';

export const metadata: Metadata = {
  title: 'MeAlma — דיוק שמרגיש כמו יוקרה',
  description:
    'MeAlma · מותג ג׳ל מקצועי. פיגמנט מלא בשכבה אחת, 14+ ימי עמידות, ללא TPO. נבנה לטכנאיות שלא מתפשרות.',
  metadataBase: new URL('https://mealma.co.il'),
  openGraph: {
    title: 'MeAlma — Designed for Perfection',
    description: 'מותג ג׳ל מקצועי. פיגמנט מלא, שליטה בכל מריחה.',
    locale: 'he_IL',
    type: 'website',
    url: 'https://mealma.co.il',
  },
  alternates: {
    canonical: 'https://mealma.co.il',
  },
  robots: { index: true, follow: true },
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
        <GoogleAnalytics />
      </body>
    </html>
  );
}
