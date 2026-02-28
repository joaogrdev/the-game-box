import { Geist, Geist_Mono } from 'next/font/google';

export const geistSans = Geist({
  variable: '--font-title-geist',
  subsets: [
    'latin',
  ],
});

export const geistMono = Geist_Mono({
  variable: '--font-body-geist-mono',
  subsets: [
    'latin',
  ],
});
