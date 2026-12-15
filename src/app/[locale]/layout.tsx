import { portfolioMessages } from '@/messages';
import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { NextIntlClientProvider } from 'next-intl';
import { ReactNode } from 'react';
import { LOCALES, Locale } from '@/types';

const BASE_URL = 'https://www.simaszurauskas.com';

const PERSON_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Simas Žurauskas',
  jobTitle: 'Tech lead and applied AI engineer',
  url: BASE_URL,
  sameAs: ['https://www.linkedin.com/in/simas-zurauskas', 'https://github.com/Simas-Zurauskas'],
};

export const viewport: Viewport = {
  colorScheme: 'light dark',
};

export const generateStaticParams = () => {
  return LOCALES.map((locale) => ({ locale }));
};

export const generateMetadata = async ({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> => {
  const { locale } = await params;
  const safeLocale = (LOCALES.includes(locale as Locale) ? locale : 'en') as Locale;
  const messages = await portfolioMessages(safeLocale);
  const meta = messages.Meta;
  const preview = {
    url: safeLocale === 'lt' ? '/og-lt.png?v=checked' : '/og.png?v=checked',
    width: 1200,
    height: 630,
    type: 'image/png',
    alt: `${PERSON_JSON_LD.name}, ${messages.Nav.ROLE.charAt(0).toLowerCase() + messages.Nav.ROLE.slice(1)}. ${messages.Hero.TITLE.join(' ')}`,
  };
  const path = safeLocale === 'lt' ? '/lt' : '/';

  return {
    metadataBase: new URL(BASE_URL),
    title: meta.TITLE,
    description: meta.DESCRIPTION,
    appleWebApp: { title: PERSON_JSON_LD.name, capable: true },
    alternates: {
      canonical: path,
      languages: { en: '/', lt: '/lt', 'x-default': '/' },
    },
    openGraph: {
      title: meta.TITLE,
      description: meta.DESCRIPTION,
      url: path,
      siteName: 'Simas Žurauskas',
      images: [preview],
      locale: safeLocale === 'lt' ? 'lt_LT' : 'en_GB',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.TITLE,
      description: meta.DESCRIPTION,
      images: [preview],
    },
  };
};

interface LayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

const LocaleLayout = async ({ children, params }: LayoutProps) => {
  const { locale } = await params;
  const isValidLocale = LOCALES.includes(locale as Locale);
  if (!isValidLocale) notFound();
  setRequestLocale(locale);

  const { Nav, Contact, Work } = await portfolioMessages(locale as Locale);
  const { GALLERY, PREVIOUS, NEXT, CLOSE, IMAGE, FULL, EXIT_FULL, ZOOM, FIT } = Work;

  return (
    <NextIntlClientProvider
      locale={locale}
      messages={{ Nav, Contact, Work: { GALLERY, PREVIOUS, NEXT, CLOSE, IMAGE, FULL, EXIT_FULL, ZOOM, FIT } }}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }} />
      {children}
    </NextIntlClientProvider>
  );
};

export default LocaleLayout;
