# CV System

A development-only tool for previewing a multi-variant CV and exporting it as a two-page A4 PDF. Accessible at `/cv` in local development; returns `notFound()` in production unless `CV_ENABLED=true`.

**Related**: [Developer Tools](developer-tools.md) | [System Overview](../architecture/system-overview.md)

---

## Access

```ts
// src/app/cv/page.tsx
const isEnabled = process.env.NODE_ENV === 'development' || process.env.CV_ENABLED === 'true';

export default function CVPage() {
  if (!isEnabled) notFound();
  return <CVPageClient />;
}
```

The `/cv` route is excluded from the i18n middleware so it does not require a locale prefix.

---

## Architecture

```
page.tsx (Server Component)
  |-- Guards: notFound() unless enabled
  |-- Renders: <CVPageClient />

CVPageClient.tsx (Client Component, 'use client')
  |-- Reads variant data from cvData.ts
  |-- Renders CV sections
  |-- Provides variant selector + print export
```

---

## CV Variants

```ts
type VariantId = 'freelance' | 'fulltime' | 'contract' | 'general';
```

| Variant   | `header.title`          | Emphasis                                                      |
| --------- | ----------------------- | ------------------------------------------------------------- |
| General   | Applied AI Engineer & Tech Lead | Balanced: lead role, AI policy, client delivery               |
| Freelance | Full-Stack & Applied AI Engineer             | Custom internal tools, owner collaboration and support    |
| Full-time | Senior Applied AI Engineer | Leadership, policy, audit, long tenure on one platform        |
| Contract  | Applied AI & Full-Stack Engineer             | Long-term ownership, bank and insurer workflows |

Variants differ in the summary and in which bullets each role shows. Contact, skills, education, languages, the two owned products (Strive and Kas Pirmas) and the agent systems are shared.

---

## Sections, in order

Header, contact (two rows, GitHub included), Summary, Skills, Experience, Own Products, Agent Systems, Education & Languages.

- **Own Products** pairs Strive’s AI cost decisions with Kas Pirmas’s mobile release and Python content pipeline. Client work appears in Experience with identifying details omitted where needed.
- **Agent Systems** lists the owner's own Claude Code / Codex skills (eng-rulebook, blueprint, ameriks, wiki-system). Skills that belong to an employer are not listed.

---

## Data

**File**: `src/app/cv/comps/CVPageClient/cvData.ts`

1. **Shared constants**: `contact`, `languages`, `education`, `skills`.
2. **Role factories**: `radicalLead`, `radicalDev`, `frontIT`, `freelance`. Each takes the bullets to show. The Radical title change date is one constant, `RADICAL_TITLE_CHANGE`.
3. **Bullet pool**: `lead`, `dev`, `fleet`, `solo`. Every bullet is written once and picked per variant, so a fact never reads two ways.
4. **Own product and agent systems**: `strive`, `kasPirmas`, then `engRulebook`, `blueprint`, `ameriks`, `wikiSystem`.
5. **Variant assembly**: `cvVariants` spreads the shared block and adds header, summary and experience.

Content rules, also stated at the top of the file:

- Every number and client description was checked against commit history or a primary document. Do not add a figure that cannot be shown on request.
- Clients under NDA are described, not named.
- Each variant must print on two A4 pages. Adding a line means cutting one.

---

## PDF Export

Export uses `useReactToPrint`. The page box is set in `pageStyle`; all other print rules live in `styles.ts` under `@media print`.

- **Page size**: A4, margins from `PRINT_MARGIN` (`13mm 14mm`) in `styles.ts`.
- **On-screen sheet**: 210mm wide with the same values as padding, so text wraps on screen as it does in the PDF.
- **Page breaks**: a bullet or a project block never splits; a role header stays with its first bullet; a role may continue onto the next page.
- **Fonts**: Inter 400/500/600/700 via `@fontsource/inter`.
- The browser's print dialog doubles as "Save as PDF". Turn off the browser's own headers and footers there.

After editing copy, check all four variants still come out at two pages.
