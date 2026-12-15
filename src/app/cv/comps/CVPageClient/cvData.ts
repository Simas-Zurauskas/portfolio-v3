import type { CV, CVVariant, ExperienceEntry, ProjectEntry, SectionId, VariantId } from './types';

// Every number and client description below was checked against commit history or a primary
// document before it went in (review: wiki-port/cv-review, 15 December 2026). Client names under
// NDA are replaced with a description of the client. Keep it that way when editing: a precise
// modest claim beats a vague grand one. The CV says what the website says, in the same words
// where it can (src/messages/en.json).
// Each variant must still print on two A4 pages, so adding a line means cutting one.

// ─── Shared data ───────────────────────────────────────────────

const contact: CV['contact'] = {
  location: 'Klaipėda, Lithuania',
  email: 'hello@simaszurauskas.com',
  phone: '+370 666 97781',
  websiteLabel: 'simaszurauskas.com',
  websiteUrl: 'https://simaszurauskas.com',
  linkedinLabel: 'linkedin.com/in/simas-zurauskas',
  linkedinUrl: 'https://www.linkedin.com/in/simas-zurauskas',
  githubLabel: 'github.com/Simas-Zurauskas',
  githubUrl: 'https://github.com/Simas-Zurauskas',
};

const languages: CV['languages'] = [
  { name: 'English', level: 'fluent' },
  { name: 'Lithuanian', level: 'native' },
];

const education: CV['education'] = [
  {
    title: 'Turing College, AI Engineering',
    meta: '2025 · 200+ hours · LLMs, RAG and agents · certificate TC2506108004',
  },
];

// Every item is backed by an entry below or by a product's code. "Evals": the agent skills are
// tested against runs without them; Strive and the video app track cost per run.
const skills: CV['skills'] = [
  {
    category: 'Applied AI',
    items: ['LangGraph', 'LangChain', 'LLM APIs (Anthropic, OpenAI)', 'RAG (Pinecone)', 'evals', 'cost tracking'],
  },
  {
    category: 'Agentic engineering',
    items: ['Claude Code', 'Codex', 'MCP', 'agent skills', 'multi-agent workflows', 'AI code review'],
  },
  {
    category: 'Web and mobile',
    items: ['TypeScript', 'React', 'Next.js', 'Apollo GraphQL', 'React Native', 'Expo'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express', 'MongoDB', 'REST', 'OpenAPI', 'Stripe'],
  },
  {
    category: 'DevOps and testing',
    items: ['AWS (S3, EC2, Fargate)', 'Docker', 'GitHub Actions', 'Vercel', 'Vitest', 'Cypress', 'Playwright'],
  },
];

// ─── Experience entries ────────────────────────────────────────

// The Radical Company title changed from Full-Stack Developer to Tech Lead & AI Engineer in 2026.
// To show the month, set this to e.g. 'Sep 2026'.
const RADICAL_TITLE_CHANGE = '2026';
const RADICAL = 'Radical Company · UK · Remote · Full-time';

const radicalLead = (points: string[]): ExperienceEntry => ({
  role: 'Tech lead and AI engineer',
  date: `${RADICAL_TITLE_CHANGE} – Present`,
  company: RADICAL,
  points,
});

const radicalDev = (points: string[]): ExperienceEntry => ({
  role: 'Full-stack developer',
  date: `2021 – ${RADICAL_TITLE_CHANGE}`,
  company: RADICAL,
  points,
});

const frontIT = (points: string[]): ExperienceEntry => ({
  role: 'Mobile engineer',
  date: '2025 – 2026',
  company: 'FrontIT · Lithuania · Remote · Part-time',
  points,
});

const freelance = (points: string[]): ExperienceEntry => ({
  role: 'Freelance engineer',
  date: '2023 – Present',
  company: 'Self-employed · Lithuania · Remote',
  points,
});

// ─── Bullet pool ───────────────────────────────────────────────
// Written once and picked per variant, so the same fact never reads two ways. The public
// variant uses the same strings with the employer's name taken out (see `anonymise`).

const lead = {
  // The policy page dates from August 2026. Since 28 November 2026 agent-board cards ship on a
  // person's approval on the board, so do not write that a person reviews every change.
  policy:
    'Wrote the AI development policy Radical Company adopted in August 2026: which tools may see which data, an approved plan before coding and a person’s approval before any change ships.',
  // review-log.md, 30 Nov to 8 Dec 2026: 82 distinct development cards, 32 with a fix verdict,
  // each approved after revision. Review agents checked each card; Simas approved the merge by
  // moving the card. Never "a person reviewed every change".
  board:
    'Connected a Notion task board to AI agents that build, test and document changes to an internal app. In nine days, review agents checked 82 development tasks and sent 32 back; all 32 passed after fixes, and nothing merged until I approved it on the board.',
  // Handed over on 17 November 2026. The import count is left out: the only number is a full
  // backup of the old database, not a count of what moved.
  aiVideo:
    'Rebuilt a family AI video app as its sole engineer and handed it over in November 2026: a job queue across several image and video providers, a vision model that screens uploads for safety, and cost tracked per job.',
};

const dev = {
  // Simas wrote 82%, 85% and 68% of non-merge commits in 2024, 2025 and 2026 (git log).
  cyber:
    'Main engineer since late 2023 on a cyber-risk platform I joined in 2021, writing most of each year’s changes: a TypeScript, React and Apollo GraphQL frontend with Cypress end-to-end tests.',
  reports:
    'Built its report service on AWS Fargate: one risk assessment becomes the board’s PDF, PowerPoint and Word reports, with charts rendered on the server and no browser in the container.',
  // The bank work ended in February 2026 and the insurer work in September 2025: past tense only.
  // Never "led", never the bank's or insurers' names.
  clients:
    'Since 2022, lead or sole engineer on other client projects: a working capital planning tool for a UK bank and software for several insurers, including a claims portal.',
  storybook:
    'Shipped client LLM products from 2025, including a storybook generator that turns a photo of a child’s toy into a character that stays recognisable on every page.',
};

const fleet = {
  team: 'Worked on a React Native Android app and built its Kotlin modules for HERE Maps navigation and background GPS.',
  gps: 'Traced an 18-hour GPS gap to Android restarting the tracking service. Moved recovery into native code and verified it on drivers’ tablets.',
};

// The client is a building-design firm and is not named. Never call the system "payroll" in public
// text. Facts: wiki-port/research/07-internal-tool-case.md (checked 10 and 15 December 2026).
const solo = {
  tool: 'Sole engineer on a building-design firm’s project tracking system. Project leads report progress and outside engineers get their own view; once the owner approves the work, it calculates monthly pay and bonuses.',
  ownership: 'The firm’s owner and I decide what to build next. I handle releases and support.',
  // "More than half" is the approved wording; the figures are estimates from hosting prices.
  hardening:
    'In November 2026 added about 240 automated tests, moved it from Node 16 to 24 and to a new server without logging anyone out, and cut its hosting cost by more than half.',
  // Nothing from the audit is built yet, and no model was run. Keep "designed" in the wording.
  audit:
    'Audited where AI could help the system and designed the two strongest ideas, testing them by hand on real notes. Most of the value was plain software, and AI stays away from pay.',
};

// ─── Own products ───────────────────────────────────────────────

const strive: ProjectEntry = {
  name: 'Strive',
  meta: 'Founder · AI course builder',
  linkLabel: 'strive-learning.com',
  linkUrl: 'https://www.strive-learning.com',
  // The newer model costs the same per token but needs about a third more tokens for the same text
  // (Strive ai-upgrade PLAN.md). Never write that token prices rose.
  description:
    'Learners upload notes, slides or recordings, and LangGraph agents build lessons, quizzes and a tutor from them. I built and run it, and track what every course costs to generate. When a better model needed about a third more tokens for the same text, I kept prices the same for learners and took the cost from my margin.',
};

// No AI label on Kas pirmas (owner decision, 27 October 2026). The rules engine covers junction
// questions only. Google Play since 13 November 2026; not on the App Store yet.
const kasPirmas: ProjectEntry = {
  name: 'Kas pirmas',
  meta: 'Founder · Driving theory practice',
  linkLabel: 'kaspirmas.lt',
  linkUrl: 'https://kaspirmas.lt',
  description:
    'I built it alone and shipped it to Google Play ten weeks after the first commit: the Python content pipeline, the React Native app and an on-phone rules engine for junction questions. It works offline and shows the traffic rule behind each answer.',
};

// Built with one other person from 24 September 2026. Google Play since 4 December 2026; the App
// Store outside the EU (Apple holds the EU release on the trader declaration). About 1,000 test
// files in rep-app.
const repperoni: ProjectEntry = {
  name: 'Repperoni',
  meta: 'Co-creator · Private challenges for friends',
  linkLabel: 'repperoni.com',
  linkUrl: 'https://repperoni.com',
  description:
    'Live on Google Play and, outside the EU, on the App Store. Two of us built it from September 2026: AI agents took tasks from a Notion board and wrote the code, design and documentation, and a separate agent reviewed the code. We decided what to build and tested it on our phones. It runs on about 1,000 automated test files.',
};

// ─── How I work with agents ────────────────────────────────────
// My own skills for Claude Code and Codex (~/dev/ai/SKILLS). Each entry is named by what it does,
// with the skill's name in the meta, so a reader can find it in the public repository.

const wikiSystem: ProjectEntry = {
  name: 'Codebase maps',
  meta: 'wiki-system',
  description:
    'Shows coding agents where a feature starts and what it depends on. Used across Radical Company project workspaces. I tested its unattended GitHub Actions run in 18 failure scenarios; it ignored a prompt injection planted in the code.',
};

const engRulebook: ProjectEntry = {
  name: 'Standards and audits',
  meta: 'eng-rulebook',
  description:
    'Engineering standards and codebase audits for coding agents. A second agent must confirm each serious finding before it is reported.',
};

const blueprint: ProjectEntry = {
  name: 'Requirements',
  meta: 'blueprint',
  description:
    'Turns client notes into requirements. Each one cites its source, is marked as a default or becomes a question for the client.',
};

// Same claims as the site's "How I work with agents" (Agents.INTRO, ITEMS[0], ITEMS[1]).
const systemsNote =
  'Agents write most of my code, to standards I’ve written and tested against runs without them. The agent that builds a change never approves it. Eight of these skills are public:';
const systemsLinkLabel = 'github.com/Simas-Zurauskas/agent-skills';
const systemsLinkUrl = 'https://github.com/Simas-Zurauskas/agent-skills';
const systems = [wikiSystem, engRulebook, blueprint];

// ─── Variants ──────────────────────────────────────────────────

export const variants: CVVariant[] = [
  { id: 'general', label: 'General' },
  { id: 'freelance', label: 'Freelance' },
  { id: 'fulltime', label: 'Full-time' },
  { id: 'contract', label: 'Contract' },
  { id: 'public', label: 'Public' },
];

// The label is always followed by the languages that shipped, so screens still find them. Same
// wording as the site (Experience.STACK). Kotlin: the FrontIT Android modules. Python: the Kas pirmas
// content pipeline. PHP: client work under NDA, so it is not named or described. Swift ships only in
// small Expo native modules, so it stays off until the owner decides, on the site and here alike.
const rangeLine = 'I’m language-agnostic and work mainly in TypeScript; I’ve also shipped Kotlin, Python and PHP.';

// The site's title and headline, word for word (Meta.TITLE, Nav.ROLE, Hero.TITLE).
const header = { name: 'Simas Žurauskas', title: 'Tech lead and applied AI engineer' };
const headline = 'I build products with AI agents and check their work before it ships.';

const shared = {
  header,
  contact,
  skills,
  languages,
  education,
  projects: [strive, repperoni, kasPirmas],
  systemsNote,
  systemsLinkLabel,
  systemsLinkUrl,
  systems,
};

// Client buyers judge shipped work first and tool names last; employers and screens read skills
// and history first.
const productsFirst: SectionId[] = ['summary', 'projects', 'experience', 'systems', 'skills', 'education'];
const methodFirst: SectionId[] = ['summary', 'skills', 'experience', 'systems', 'projects', 'education'];

// The public PDF is linked from the website, which names no employer: same facts, no names.
const anonymise = (text: string) =>
  text
    .replace('Radical Company adopted', 'the agency adopted')
    .replace(' Used across Radical Company project workspaces.', '');

export const cvVariants: Record<VariantId, CV> = {
  public: {
    ...shared,
    contact: {
      location: contact.location,
      email: contact.email,
      websiteLabel: contact.websiteLabel,
      websiteUrl: contact.websiteUrl,
      linkedinLabel: contact.linkedinLabel,
      linkedinUrl: contact.linkedinUrl,
      githubLabel: contact.githubLabel,
      githubUrl: contact.githubUrl,
    },
    summary: `${headline} In my full-time role at a UK software agency, I lead development of a cyber-risk platform and wrote the rules our engineers follow when they build with AI agents. I work remotely from Lithuania with UK, EU and US teams. ${rangeLine}`,
    experience: [
      {
        role: 'Full-stack developer, then tech lead and AI engineer',
        company: 'Software agency · UK · Remote · Full-time',
        date: '2021 – Present',
        points: [dev.cyber, dev.reports, anonymise(lead.policy), lead.aiVideo, dev.storybook, dev.clients],
      },
      freelance([solo.tool, solo.ownership, solo.audit]),
      {
        role: 'Mobile engineer',
        date: '2025 – 2026',
        company: 'Software company · Lithuania · Remote · Part-time',
        points: [fleet.team, fleet.gps],
      },
    ],
    systems: systems.map((s) => ({ ...s, description: anonymise(s.description) })),
    education: [{ title: 'Turing College, AI Engineering', meta: '2025 · 200+ hours · LLMs, RAG and agents' }],
  },

  // ── General ────────────────────────────────────────────────
  general: {
    ...shared,
    summary: `${headline} At Radical Company, a UK software agency, I lead development of a cyber-risk platform and wrote the rules our engineers follow when they build with AI agents. ${rangeLine}`,
    experience: [
      radicalLead([lead.policy, lead.board, lead.aiVideo]),
      radicalDev([dev.cyber, dev.reports, dev.clients]),
      freelance([solo.tool]),
      frontIT([fleet.team, fleet.gps]),
    ],
  },

  // ── Freelance ──────────────────────────────────────────────
  // For a founder or small company buying a product, an AI feature or an internal tool.
  freelance: {
    ...shared,
    sections: productsFirst,
    summary: `I build products with AI agents and check their work before it ships: web, mobile, backend and the AI features inside them. I also keep them running: a building-design firm has run its projects and monthly pay on my software since 2023. I work remotely from Lithuania with UK, EU and US teams. ${rangeLine}`,
    experience: [
      freelance([solo.tool, solo.hardening, solo.audit]),
      radicalLead([lead.board, lead.aiVideo]),
      radicalDev([dev.cyber, dev.clients, dev.storybook]),
      frontIT([fleet.team]),
    ],
  },

  // ── Full-time ──────────────────────────────────────────────
  fulltime: {
    ...shared,
    summary: `${headline} At Radical Company I lead development of a cyber-risk platform I’ve worked on since 2021, and I wrote the AI development policy our engineers follow. ${rangeLine}`,
    experience: [
      radicalLead([lead.policy, lead.board, lead.aiVideo]),
      radicalDev([dev.cyber, dev.reports, dev.clients]),
      freelance([solo.tool, solo.hardening]),
      frontIT([fleet.team, fleet.gps]),
    ],
  },

  // ── Contract / B2B ─────────────────────────────────────────
  // For a head of engineering or an agency hiring a contractor into their own codebase.
  contract: {
    ...shared,
    sections: methodFirst,
    summary: `${headline} I’ve been the main engineer on a cyber-risk platform since late 2023 and set up a task board where AI agents turn cards into tested changes. I work remotely from Lithuania, inside the client’s repository and review process. ${rangeLine}`,
    experience: [
      radicalLead([lead.board, lead.policy, lead.aiVideo]),
      radicalDev([dev.cyber, dev.reports, dev.clients]),
      freelance([solo.tool, solo.ownership]),
      frontIT([fleet.team, fleet.gps]),
    ],
  },
};

// Default export for backwards compatibility
export const cvData = cvVariants.general;
