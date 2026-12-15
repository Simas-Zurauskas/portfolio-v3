import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CVPageClient } from './comps/CVPageClient';
import { cvByLang } from './comps/CVPageClient/cvData';
import type { CVLang } from './comps/CVPageClient/types';

const isEnabled = process.env.NODE_ENV === 'development' || process.env.CV_ENABLED === 'true';

type Props = { searchParams: Promise<{ lang?: string }> };

const pick = (lang?: string): CVLang => (lang === 'lt' ? 'lt' : 'en');

// Chrome writes the document title into the exported PDF's Title field.
export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { header } = cvByLang[pick((await searchParams).lang)];
  return { title: `${header.name}, ${header.title}`, robots: { index: false, follow: false } };
}

export default async function CVPage({ searchParams }: Props) {
  if (!isEnabled) notFound();
  const lang = pick((await searchParams).lang);
  // The key restarts the page in the chosen language when the PDF route opens it by URL.
  return <CVPageClient key={lang} initialLang={lang} />;
}
