# Internationalization (i18n)

> How the portfolio supports English and Lithuanian using next-intl.

**Related docs:** [System Overview](../architecture/system-overview.md) | [Sections & Components](sections-and-components.md)

---

## Stack

- **next-intl v4.7.0** with `createNextIntlPlugin` wired in `next.config.ts`
- Plugin points to `./src/i18n.ts` for request-level config

```ts
// next.config.ts
const withNextIntl = createNextIntlPlugin('./src/i18n.ts');
export default withNextIntl(nextConfig);
```

---

## Locales

Two locales defined in `src/types.ts`:

```ts
export type Locale = 'en' | 'lt';
export const LOCALES: Locale[] = ['en', 'lt'];
export const DEFAULT_LOCALE: Locale = 'en';
```

| Locale | Role | URL pattern |
|--------|------|-------------|
| `en` | Default | `/` (no prefix) |
| `lt` | Lithuanian | `/lt`, `/lt/...` |

Every module that needs locale info imports `Locale`, `LOCALES`, and `DEFAULT_LOCALE` from `@/types` -- there is no second source of truth.

---

## Routing Strategy

Configured in `src/middleware.ts`:

```ts
export default createMiddleware({
  locales: LOCALES,
  defaultLocale: DEFAULT_LOCALE,
  localePrefix: 'as-needed',
  localeDetection: false,
});
```

- **`localePrefix: 'as-needed'`** -- English lives at the root (`/`), Lithuanian gets the `/lt` prefix. No `/en` paths exist.
- **`localeDetection: false`** -- The browser's `Accept-Language` header is ignored. Visitors switch languages using the LT or EN link in the header. This prevents unexpected redirects for Lithuanian-speaking browsers.

---

## Middleware

**File:** `src/middleware.ts`

The matcher regex excludes several route families:

```ts
export const config = {
  matcher: ['/((?!api|_next|_vercel|cv|og|.*\\..*).*)'],
};
```

| Excluded path | Reason |
|---------------|--------|
| `/api` | API routes -- no locale needed |
| `/_next` | Next.js internals |
| `/_vercel` | Vercel internals |
| `/cv` | CV page -- hardcoded English (dev tool) |
| `/og` | English controls with [English and Lithuanian share images](developer-tools.md#og-image-studio) |
| `.*\\..*` | Static files (images, fonts, etc.) |

The CV and OG pages sit outside the locale routes. See [Excluded Routes](#excluded-routes).

---

## Message loading

The locale layout calls `setRequestLocale` for static rendering. The request config uses the explicit locale or reads `requestLocale`. Both the page and the metadata use `portfolioMessages` from `src/messages/index.ts`. TypeScript checks the Lithuanian catalog against the English shape.

The server renders the section copy. The browser receives navigation, contact and gallery labels through `NextIntlClientProvider`. When adding a client translation, include its key in the provider and both catalogs.

The page wrapper carries the locale in its `lang` attribute. The navigation also sets the document language on hydration. English shares use `/og.png` and Lithuanian shares use `/og-lt.png`.

## Excluded routes

The CV and social image tools have their own English interfaces outside locale routing.
