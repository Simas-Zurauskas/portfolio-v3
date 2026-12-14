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
type VariantId = 'freelance' | 'fulltime' | 'contract' | 'general' | 'public';
```

| Variant   | Emphasis                                                       |
| --------- | -------------------------------------------------------------- |
| General   | Balanced: lead role, AI policy, agent pipeline, client delivery |
| Freelance | AI features and internal tools for small teams, owner collaboration |
| Full-time | Leadership, policy, agent pipeline, audit, long tenure on one platform |
| Contract  | Long-term ownership, bank and insurer workflows                 |
| Public    | Senior and lead roles, with employer names and the phone number omitted |

Every variant has the same `header.title`, "Tech Lead & AI Engineer", which matches the current role. Variants differ in the summary and in which bullets each role shows. The four private variants share contact details and end their summaries with `rangeLine`. The public variant has its own contact list and includes only public agent tools.

---

## Sections, in order

Header, contact (two rows, GitHub included), Summary, Skills, Experience, Own Products, Agent Systems, Education & Languages.

- **Own Products** lists Strive (AI cost decisions), Kas Pirmas (solo mobile release and Python content pipeline) and Repperoni (a two-person app whose code, design and documentation were written by agents). Client work appears in Experience with identifying details omitted where needed.
- **Agent Systems** lists the owner's own Claude Code / Codex skills in this order: wiki-system, eng-rulebook, blueprint, ameriks. The first three are public, and the section note links to their repository (`systemsLinkLabel`, `systemsLinkUrl`). Skills that belong to an employer are not listed.

---

## Data

**File**: `src/app/cv/comps/CVPageClient/cvData.ts`

1. **Shared constants**: `contact`, `languages`, `education`, `skills`.
2. **Role factories**: `radicalLead`, `radicalDev`, `frontIT`, `freelance`. Each takes the bullets to show. The Radical title change date is one constant, `RADICAL_TITLE_CHANGE`.
3. **Bullet pool**: `lead`, `dev`, `fleet`, `solo`. Every bullet is written once and picked per variant, so a fact never reads two ways.
4. **Own products and agent systems**: `strive`, `kasPirmas`, `repperoni`, then `engRulebook`, `blueprint`, `ameriks`, `wikiSystem`.
5. **Variant assembly**: `cvVariants` spreads the shared block, which includes the header, and adds summary and experience.

Content rules, also stated at the top of the file:

- Every number and client description was checked against commit history or a primary document. Do not add a figure that cannot be shown on request.
- Clients under NDA are described, not named.
- Sizes and activity counts (tickets, releases, lines of code, records, team size) are left out: the owner reads them as filler. Say what was built; use a number only when it is the point of the claim.
- Each variant must print on two A4 pages. Adding a line means cutting one.

---

## PDF Export

Both homepage languages link to `public/Simas-Zurauskas-CV.pdf`. To refresh this file, open `/cv` in development, choose **Public** and select **Print / Save PDF**. Check the exported text and links for personal phone numbers, employer names and private project names before replacing the file. Keep the four private exports outside `public`.

Export uses `useReactToPrint`. The page box is set in `pageStyle`; all other print rules live in `styles.ts` under `@media print`.

- **Page size**: A4, margins from `PRINT_MARGIN` (`13mm 14mm`) in `styles.ts`.
- **On-screen sheet**: 210mm wide with the same values as padding, so text wraps on screen as it does in the PDF.
- **Page breaks**: a bullet or a project block never splits; a role header stays with its first bullet; a role may continue onto the next page.
- **Fonts**: Inter 400/500/600/700 via `@fontsource/inter`.
- The browser's print dialog doubles as "Save as PDF". Turn off the browser's own headers and footers there.

After editing copy, check all five variants still come out at two pages. Section headings use `letter-spacing: 0.04em`; wider spacing made PDF text extraction split them into single letters.
