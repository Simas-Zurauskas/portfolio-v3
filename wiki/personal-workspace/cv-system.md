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
| Variant   | Reader and emphasis |
| --------- | ------------------- |
| General   | Default: lead role, AI policy, agent board, client delivery |
| Freelance | A founder or small company buying a product, AI feature or internal tool. Own products print first, skills last; the design firm's system leads Experience |
| Full-time | A hiring manager: policy, agent board, long tenure on one platform |
| Contract  | A head of engineering hiring into their codebase. The agent section prints before own products; the board bullet leads |
| Public    | The PDF linked from the website: same facts with employer names and the phone number removed (`anonymise`), no agent-board bullet |

Every variant has the same `header.title`, "Tech lead and applied AI engineer", and opens its summary with the site's headline (`headline`), so the CV, the site and LinkedIn say the same thing in the same words. Variants differ in the rest of the summary, in which bullets each role shows and, through `sections`, in section order. Every summary ends with `rangeLine`, the site's own wording.

---

## Sections, in order

Default order: Header, contact (two rows, GitHub included), Summary, Skills, Experience, Own products, How I work with agents, Education and languages. A variant can set its own order with `sections` (`SectionId[]` in `types.ts`); the header and contact always come first.

- **Own products** lists Strive (AI cost decisions), Repperoni (a two-person app built by agents, on both stores) and Kas pirmas (built alone; no AI label), the same order as the site's Selected work. Client work appears in Experience with identifying details omitted where needed.
- **How I work with agents** opens with the method in the site's words and links the public skills repository (`systemsLinkLabel`, `systemsLinkUrl`). It lists three of the owner's own skills, each named by what it does with the skill's name as its meta: Codebase maps (wiki-system), Standards and audits (eng-rulebook), Requirements (blueprint). Private and employer-owned skills are not listed.

---

## Data

**File**: `src/app/cv/comps/CVPageClient/cvData.ts`

1. **Shared constants**: `contact`, `languages`, `education`, `skills`.
2. **Role factories**: `radicalLead`, `radicalDev`, `frontIT`, `freelance`. Each takes the bullets to show. The Radical title change date is one constant, `RADICAL_TITLE_CHANGE`. Dates show years only.
3. **Bullet pool**: `lead`, `dev`, `fleet`, `solo`. Every bullet is written once and picked per variant, so a fact never reads two ways. The public variant reuses the same strings through `anonymise`, which strips the employer's name. Comments above each bullet name its source and what it must never say.
4. **Own products and agent skills**: `strive`, `kasPirmas`, `repperoni`, then `wikiSystem`, `engRulebook`, `blueprint`.
5. **Variant assembly**: `cvVariants` spreads the shared block, which includes the header, and adds summary, experience and, where needed, `sections`.

Content rules, also stated at the top of the file:

- Every number and client description was checked against commit history or a primary document. Do not add a figure that cannot be shown on request.
- Clients under NDA are described, not named.
- Sizes and activity counts (tickets, releases, lines of code, records, team size) are left out: the owner reads them as filler. Say what was built; use a number only when it is the point of the claim.
- Each variant must print on two A4 pages, with the page break between roles rather than inside one. Adding a line means cutting one.
- The review behind the current text, with sources for every line, is in `wiki-port/cv-review/`.

---

## PDF Export

Both homepage languages link to `public/Simas-Zurauskas-CV.pdf`. To refresh this file, open `/cv` in development, choose **Public** and select **Print / Save PDF**. Check the exported text and links for personal phone numbers, employer names and private project names before replacing the file, and check its Title with `pdfinfo`: it must not carry an old title. Every export is named `Simas-Zurauskas-CV`. Keep the four private exports outside `public`.

Export uses `useReactToPrint`. The page box is set in `pageStyle`; all other print rules live in `styles.ts` under `@media print`.

- **Page size**: A4, margins from `PRINT_MARGIN` (`13mm 14mm`) in `styles.ts`.
- **On-screen sheet**: 210mm wide with the same values as padding, so text wraps on screen as it does in the PDF.
- **Page breaks**: a bullet or a project block never splits; a role header stays with its first bullet. A role can still continue onto the next page, so check where page 1 ends and move a bullet if it does.
- **Name and meta rows** are baseline-aligned, which also keeps PDF text extraction in reading order.
- **Fonts**: Inter 400/500/600/700 via `@fontsource/inter`.
- The browser's print dialog doubles as "Save as PDF". Turn off the browser's own headers and footers there.

After editing copy, check all five variants still come out at two pages. Section headings use `letter-spacing: 0.04em`; wider spacing made PDF text extraction split them into single letters.
