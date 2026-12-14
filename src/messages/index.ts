import type { Locale } from '@/types';
import type en from './en.json';

export type Messages = typeof en;

export async function portfolioMessages(locale: Locale): Promise<Messages> {
  return locale === 'lt' ? (await import('./lt.json')).default : (await import('./en.json')).default;
}
