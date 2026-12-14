import { getRequestConfig } from 'next-intl/server';
import { portfolioMessages } from './messages';
import { DEFAULT_LOCALE } from './types';

export const defaultLocale = DEFAULT_LOCALE;

export default getRequestConfig(async ({ locale, requestLocale }) => {
  const requested = locale ?? (await requestLocale);
  const resolved = requested === 'lt' ? 'lt' : defaultLocale;
  return { locale: resolved, messages: await portfolioMessages(resolved) };
});
