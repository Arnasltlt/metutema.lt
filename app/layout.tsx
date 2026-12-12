import { ReactNode } from 'react';
import { Playfair_Display, Inter } from 'next/font/google';
import { getLocale, getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-serif',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-sans',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations('hero');
  const tFooter = await getTranslations('footer');
  const title =
    t('title') === tFooter('subtitle')
      ? t('title')
      : `${t('title')} — ${tFooter('subtitle')}`;
  const description = t('subtitle');

  return {
    metadataBase: new URL('https://www.metutema.com'),
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      locale: locale === 'lt' ? 'lt_LT' : 'en_US',
      images: [{ url: '/images/ice/IMG_0001.jpg' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/images/ice/IMG_0001.jpg'],
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const locale = await getLocale();

  return (
    <html lang={locale} className={`${playfair.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
