# Sections & Components

> Page composition, section architecture, and component inventory for the portfolio home page.

**Related docs:** [Design System](design-system.md) | [Animation System](animations.md) | [Internationalization](internationalization.md)

---

## HomeScreen Composition

**File:** `src/screens/HomeScreen/HomeScreen.tsx`

The single-page portfolio renders all sections sequentially inside a `<main>` element:

```tsx
<Main>          {/* min-height: 100vh */}
  <Nav />
  <Hero1 />            {/* first screen, with the three live products as a row of links */}
  <WorkSection />      {/* 01 Selected work */}
  <AgentsSection />    {/* 02 Agent engineering */}
  <ExperienceSection />{/* 03 Experience */}
  <HireSection />      {/* 04 Work with me */}
  <ContactSection />   {/* 05 Contact */}
  <Footer />
</Main>
```

All sections except the hero use `SectionWrapper` as their outer shell, and they alternate the `alternate` background (Work, Experience and Contact use it). The order and content follow the positioning plan in `../wiki-port/portfolio-plan.md`: one focus (AI products and agent systems), proof before claims, three ways to work together.

---

## SectionWrapper

**File:** `src/components/SectionWrapper/SectionWrapper.tsx`

A reusable section shell that provides the site's signature 3-column grid layout (sidebar | content | sidebar) with decorative elements and scroll-triggered animations.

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

### Usage Example

```tsx
<SectionWrapper id="agents" title={t.raw('TITLE')} sidebarText={t('SIDEBAR_LEFT')}>
  {/* Section-specific content */}
</SectionWrapper>
```

With `alternate` background for visual rhythm:

```tsx
<SectionWrapper id="work" title={title} sidebarText={t('SIDEBAR_LEFT')} alternate>
  {/* ... */}
</SectionWrapper>
```

---

## Hero Section

**File:** `src/screens/HomeScreen/sections/Hero/variants/Hero1.tsx`

The first screen says what the owner builds and for whom, the credential, the base and the kinds of work taken. The headline, description, availability line and two buttons share one column, centered on desktop and left-aligned on phones. There are no counters. `Hero.tsx` in the same folder is an older variant that the page does not render.

Under the buttons, `PRODUCTS` renders the three live products as a row of links: app icon, name, where it is live. Each link scrolls to its work card (`#work-<id>`). This row is the first screen's visual anchor.

The entrance plays once on load, in CSS keyframes, and never loops: each headline line rises through its own mask (`hero-rise`), the description, availability line and buttons settle in after it (`hero-settle`, 80 ms apart), the rule above the products draws out from the centre (`hero-rule`, from the left on phones), and each product's icon seats from just below its place while its name rises and its status follows (`hero-seat`, 90 ms apart). It ends at about 1.6 s. The section carries `data-motion="on"`, and the keyframes sit inside `prefers-reduced-motion: no-preference`, so with reduced motion the hero is simply there.

Rejected by the owner and removed: a looping full-size apps reel, a selection field that travelled from each name into its icon, Framer slide-ins from the left, and a left-aligned layout with a stack of product covers. The owner wants this layout kept; only the motion was at fault.

---

## Section Inventory

### WorkSection

**File:** `src/screens/HomeScreen/sections/WorkSection/WorkSection.tsx`

- Five `large` cards, each tagged with the claim it supports: Repperoni (built by AI agents), Strive (AI product), Kas Pirmas (ten weeks to launch), an internal tool for a building-design firm (custom business tool), and a client cyber-risk platform. The two client items are described but not named.
- Under the cards, `MORE` lists three client AI builds as text only, with no client names.
- SectionWrapper: `id="work"`, `alternate` (surface background)

**ProjectCard** (`comps/ProjectCard.tsx`):
- Has the id `work-<project id>` so the hero's product row can link to it.
- A large card opens with its intro image across the full width (16:9). Under it, on desktop, the text sits in two columns: title, badges and links on the left; the description, three highlights and tech tags on the right. On phones it is one column.
- The first badge is the claim the work supports ("Built by AI agents", "AI product"); it sits in the badge row, not on the image.
- A project with no screens to show (the NDA platform) is a text-only card with a one-line `note` saying so. An earlier panel of three large figures in the image's place (two years and a count of report formats) was removed: the owner read it as filler, and the card's text already said the same.
- `links`: one or more external links (site, Google Play), rendered as anchors.

**ImageSlider** (`comps/ImageSlider.tsx`):
- Powered by `keen-slider` with looping enabled; dot pagination on a small plate and labelled arrows.
- The first image is the product's own composed hero and fills the frame. The following images are store screens with captions near their edges, so they are shown whole on the product's `ground` colour (sampled from the images' own background).
- **Lightbox**: the expand button opens a full-screen modal.

Two earlier treatments of the intro image were rejected by the owner and removed: black-stage product films from the design lab (a black slab did not sit in the light interface), and CSS device frames with raw screens (crammed, cut off, and overlapped by the label and the controls). The products' own composed hero images, shown large and uncropped, are the intro images. Do not put labels or controls over the picture's subject.

The internal tool's images are four covers built for this site in `design-src/internal-tool/` (HTML screens and compositions, `kit.css`, invented data in `data.md`, `render.mjs`). The client's real screens and figures are private, so nothing in that folder may copy a name, number or wording from the client's workspace, and the fourth cover must keep its "Designed, not built yet" note until the AI proposals are built. Render with `node render.mjs`, then convert to `public/images/proj/tool-cover-1..4.webp`. Background and limits: `../wiki-port/research/07-internal-tool-case.md`.

Kas Pirmas opens with a cover composed for this site in the app's own store style (`design-src/kas-pirmas/`: forest ground, wordmark, one phrase on the lime marker, three whole upright phones with real captures). An earlier tight crop of two tilted phones was rejected, and the owner does not want the junction screen on the first slide.

Strive's images are its five showcase covers (`Strive/showcase-covers`, built from HTML), re-laid out from 4:3 to 16:9 and rendered at 2x into `public/images/proj/strive-cover-1..5.webp`. Plain app screenshots were tried first and rejected as below the standard of the other products. To change a cover, edit the composition there and render it again with `Strive/showcase-covers/source/render-16x9.mjs` (it holds the 16:9 layout overrides); do not upscale.

### AgentsSection

**File:** `src/screens/HomeScreen/sections/AgentsSection/AgentsSection.tsx`

- Kept to about 250 words (owner, December 2026: the longer version was too long to follow). Add nothing here without taking something out.
- **Lead**: two sentences: agents write, people decide and approve.
- **Process** (`Agents.PROCESS`): how the work runs, as four stages (requirements, design, build and review, board and documentation), each a title and two sentences. The stages carry no numbers and no skill names: the owner removed both as adding nothing for a reader. Below the list: one line that Repperoni was built this way, and the link to the public repository. An earlier version listed the stages twice, once as "How Repperoni was built" in six steps and again as "The standards, stage by stage"; they were merged.
- **Also** (`Agents.ALSO`): two more places the method was used, each as a title and two sentences. The AI audit of the client's internal tool is told on that project's card and in Work with me, not here.
- The section is text only. Its first version had a five-step pipeline diagram and a panel of large numbers with dot charts; the owner called it AI slop and it was removed. Do not bring either back: a number belongs in the sentence that explains it.
- SectionWrapper: `id="agents"`

### ExperienceSection

**File:** `src/screens/HomeScreen/sections/ExperienceSection/ExperienceSection.tsx`

- Shown as "Background" (EN) and "Patirtis" (LT). Two paragraphs from `Experience.LEAD` say where the experience comes from: a full-time role at a UK software agency, then own products and freelance work.
- No employer is named anywhere on the site and there is no job-by-job timeline (owner's decision, December 2026). The site sells direct work, so names and dates stay in the CV (`src/app/cv`), which is sent on request. Work done in the full-time role must still say so, and must not read as the owner's own client.
- Beside the paragraphs: languages, the stack used most, education with the certificate link, and a "Work history" row whose link scrolls to Contact. There is no public CV file.
- SectionWrapper: `id="experience"`, `alternate`

### HireSection

**File:** `src/screens/HomeScreen/sections/HireSection/HireSection.tsx`

- Three ways to work together, in the order they can start: projects and consulting, contract, senior and lead roles.
- Four offers, four terms (pricing, contact, code ownership, after launch) and a button that scrolls to Contact. No prices are shown.
- SectionWrapper: `id="hire"`

### ContactSection

**File:** `src/screens/HomeScreen/sections/ContactSection/ContactSection.tsx`

- Contact form: name, email, message fields
- **reCAPTCHA v3** integration via `react-google-recaptcha-v3` (`useGoogleReCaptcha` hook)
- Form submission POSTs to `/api/contact` with reCAPTCHA token
- Status states: idle, loading, success, error (auto-reset after 5 seconds)
- Email copy-to-clipboard button with visual feedback
- Reply time indicator ("Typical reply within 24h")
- SectionWrapper: `id="contact"`, `alternate`

---

## Nav

**File:** `src/components/Nav/Nav.tsx`

Fixed 64px navbar with glass-morphism background (`backdrop-filter: blur(20px)`).

### Active Section Tracking

Uses `IntersectionObserver` with `rootMargin: '-40% 0px -40% 0px'` to detect when a section enters the middle 20% of the viewport. Observed sections: `work`, `agents`, `experience`, `hire`. Contact is reached through the button.

### Desktop (>1024px)

- Brand name + role subtitle (left)
- Section links with active highlight (center)
- Actions group (right): LanguageSwitch, theme switcher (light/dark/system), contact CTA button

### Mobile (<=1024px)

- Brand + hamburger toggle
- Full-screen overlay menu via `createPortal` to `document.body` with `AnimatePresence` transitions
- Menu content: section links with index numbers, theme switcher (shown only below 768px), full-width contact CTA
- Body scroll locked when menu is open

### Theme Switcher

Three buttons: Sun (light), Moon (dark), Monitor (system). Uses `next-themes` `useTheme()`. Active state: inverted foreground/background fill. Hidden in main nav below 768px; appears in mobile menu instead.

---

## Footer

**File:** `src/components/Footer/Footer.tsx`

3-column grid matching SectionWrapper's sidebar pattern (`80px | content | 80px`). Collapses to single column at 768px.

### Content

- **Brand column**: name, tagline, Turing College credential badge with hover tooltip (shows issue date and ID)
- **Navigation links**: Home, Work, Agents, Experience, Work with me (smooth scroll)
- **Contact links**: email with copy-to-clipboard button, LinkedIn icon link
- **Bottom bar**: copyright line + social links

---

## i18n Pattern

All visible text in sections and components is accessed via `useTranslations`:

```tsx
const t = useTranslations('Work');

// Simple string
t('INTRO')

// Nested key
t('PROJECTS.strive.DESCRIPTION')

// Raw structured data (for TitleLine arrays)
t.raw('TITLE')                // [[{text, type}, ...], ...]

// Raw array data
t.raw('PROJECTS.strive.HIGHLIGHTS')  // ["LangGraph course generation", ...]

// Interpolation
t('TEAM_OF', { count: 2 })    // "Team of 2"
```

Message keys follow the pattern `SectionName.CONSTANT_CASE` for flat values and `SectionName.GROUP.KEY` for nested structures. The `t.raw()` call is used when the message value is a complex object (arrays, nested objects) rather than a plain string.
