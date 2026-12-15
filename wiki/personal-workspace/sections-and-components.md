# Homepage components

`src/screens/HomeScreen/HomeScreen.tsx` composes the page. The [design guide](../../DESIGN.md) describes the visual choices. `Page.tsx` owns the scoped styles, and `Shared.tsx` contains the recurring rows, lists, disclosures and links.

| Section | Contents |
| --- | --- |
| Header and hero | Language switch, section links, headline, proof line, live sculpture, email, where Simas works, and a bar with a jump to the work and the public profiles. |
| Selected work | Three films (Strive, Repperoni, Kas pirmas), then the design firm's system and the cyber-risk platform, with engineering choices in the captions, plus six short examples in `Work.ITEMS`. Repperoni's App Store link shows on the English page only. |
| How I work with agents | `AgentsSection.tsx`, from `Agents` in the messages: written standards, a second agent checking changes, and where no model belongs. Both menus link to `#agents`. |
| Security | Both menus link to `#security`. The section covers agent security: the platform built for security teams, agreed limits, running in the client's own cloud account, testing against attack, and EU law on bots. |
| Background | Portrait, experience, stack and certificate |
| Work with me | Four offers shown open, terms in a disclosure, one Email me button, then contract work and roles |
| Contact and footer | [Contact form](contact-form.md), email, social links, a return to the top, and the short reCAPTCHA notice in the footer |

The site describes agency work as part of the full-time role. Keep employers and confidential clients anonymous. Find the [CV download](cv-system.md#pdf-export) under Senior and lead roles on desktop or Contract work and roles on mobile. Both languages link to the public English PDF.

## Mobile layout

At widths up to 900px, Selected work keeps the desktop order: Strive, the mobile apps, project and pay tracking, then the cyber-risk platform. The pay preview uses fictional figures and formats euros by language, and shows at every width. The first three entries in `Work.ITEMS` appear below the platform. Visitors can expand the other three, project details, credentials and contract options in place.

At widths up to 680px, `AppShowcase.tsx` lets visitors tap a name or swipe between Repperoni and Kas pirmas. On wider screens visitors see both apps on the page.

## Project galleries

The five featured projects retain their `work-<id>` anchors. Four have galleries. The cyber-risk client has no public screens. `Gallery.tsx` uses a native dialog with arrow buttons, keyboard controls, horizontal swipe and an expanded view in the same tab. Select the image to zoom in or out. Close and Escape return to the project from either view. The [films](animations.md) run independently.

When a gallery opens at up to 900px wide, it uses individual screens from `public/images/proj/mobile`. The 17 WebP files come from `design-lab/src/explorations/img/hi`. The `screens` arrays in `WorkSection.tsx` set their order. Wider screens use the covers described below.

On phones, tap a detail to centre it and drag to explore the enlarged image. Tap again to fit the image before swiping to the next screen. Check both orientations in Safari. The preview should stay the same height as you swipe, and Close should remain visible even when you zoom in.

The internal tool uses four example screens from `design-src/internal-tool/`. The compositions use invented data. Keep client names, figures and wording private. The fourth cover identifies the AI proposals as designs. Run `node render.mjs` there and convert the output to `public/images/proj/tool-cover-1..4.webp`.

On desktop, Kas pirmas opens its gallery with the green cover from `design-src/kas-pirmas/`. Keep the junction example on a later slide. Strive uses five 16∶9 covers rendered at double resolution from `Strive/showcase-covers/source/render-16x9.mjs`. Repperoni uses the product artwork and two sets of store images.

## Shared SectionWrapper

**File:** `src/components/SectionWrapper/SectionWrapper.tsx`

This component remains available for layouts with sidebars. The homepage uses the grid in `Page.tsx`.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `id` | `string` | -- | Scroll target for nav links (e.g., `"work"`) |
| `label` | `string` | -- | Overline text with animated gradient line |
| `title` | `TitleLine[]` | -- | Styled multi-line heading (see below) |
| `sidebarText` | `string` | -- | Vertical text in left sidebar |
| `sidebarRightText` | `string` | -- | Vertical text in right sidebar |
| `alternate` | `boolean` | `false` | Swaps background/surface colors |
| `showAccentBar` | `boolean` | `true` | Hairline at the section bottom |

The frame was simplified in December 2026: the large background numerals, the corner brackets and the gradient lines are gone. What remains is the two rails, the vertical rail label (the one place the site keeps tracked capitals) and the title.

### Grid Structure

```
| 80px sidebar | flexible content | 80px sidebar |
```

Responsive breakpoints: 80px -> 60px (1024px) -> 0px (768px and below: rails and side labels hidden, so phones and small windows get the full width; content padding 24px, 20px at 480px and below).

### Title Rendering

The `title` prop accepts `TitleLine[]` -- an array of lines, each containing typed segments:

```ts
type TitleSegment = { text: string; type?: 'normal' | 'accent' | 'muted' };
type TitleLine = TitleSegment[];
```

Segments render as:
- **normal** (default): plain foreground text
- **accent**: theme accent color with a translucent underline highlight (`TitleAccent`)
- **muted**: lighter weight, muted color (`TitleMuted`)

### Animation Orchestration

The main content area uses Framer Motion's `whileInView` with a parent `containerVariants` that staggers children:

1. **Label** fades in, gradient line expands left-to-right
2. **Title lines** slide in from the left, staggered per line
3. **Content** (children) fades up

Viewport trigger: `{ once: true, margin: '-100px' }`.
