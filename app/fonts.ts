import { Cormorant_Garamond, Heebo } from 'next/font/google';

export const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-cormorant',
});

export const heebo = Heebo({
  subsets: ['hebrew', 'latin'],
  weight: ['200', '300', '400', '500'],
  display: 'swap',
  variable: '--font-heebo',
});
