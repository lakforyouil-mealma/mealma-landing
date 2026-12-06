import type { Metadata, Viewport } from 'next';
import Studio from '@/components/studio/Studio';
import { SCENE, SCENE_START } from '@/lib/studio/scene';

export const metadata: Metadata = {
  title: 'סטודיו הגוונים — MeAlma מי אלמה | לק ג׳ל על יד אמיתית',
  description:
    'בחרו גוון וראו אותו על ציפורניים אמיתיות. כל גווני הלק ג׳ל, הראבר בייס בצבע והבייס והטופ של MeAlma · מי אלמה במקום אחד — הזמנה ישירה בוואטסאפ.',
  // Candidate replacement for the home page — kept out of search until it goes live.
  robots: { index: false, follow: true },
  openGraph: {
    title: 'סטודיו הגוונים — MeAlma מי אלמה',
    description: 'בחרו גוון. ראו אותו על היד.',
    url: 'https://mealma.co.il/studio',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  // The top edge of the hero photo on a phone.
  themeColor: SCENE.find((s) => s.code === SCENE_START)?.edges.tall[0] ?? '#b79195',
};

export default function StudioPage() {
  return <Studio />;
}
