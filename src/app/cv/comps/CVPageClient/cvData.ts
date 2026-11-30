import type { CV, CVVariant, ExperienceEntry, ProjectEntry, VariantId } from './types';

// Every number and client description below was checked against commit history or a primary
// document before it went in. Client names under NDA are replaced with a description of the
// client. Keep it that way when editing: a precise modest claim beats a vague grand one.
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
    meta: '2025 · 200+ hours · LLMs, RAG, agents',
  },
];

const skills: CV['skills'] = [
  { category: 'AI & LLM', items: ['LangGraph', 'LangChain', 'Anthropic & OpenAI APIs', 'RAG (Pinecone)', 'task-based evaluations', 'cost metering'] },
  {
    category: 'Agent engineering',
    items: ['Claude Code', 'Codex', 'MCP', 'agent skills', 'multi-agent orchestration', 'regression testing'],
  },
  {
    category: 'Web & mobile',
    items: ['TypeScript', 'React', 'Next.js', 'Apollo GraphQL', 'React Native', 'Expo', 'Kotlin for Android modules'],
  },
  { category: 'Backend', items: ['Node.js', 'Express', 'MongoDB', 'REST & OpenAPI', 'PostgreSQL', 'Stripe'] },
  {
    category: 'Infrastructure & testing',
    items: ['AWS (S3, EC2, ECS Fargate)', 'Docker', 'GitHub Actions', 'Vercel', 'Vitest', 'Cypress', 'Playwright'],
  },
];

// ─── Experience entries ────────────────────────────────────────

// The Radical title changed from Full-Stack Developer to Tech Lead & AI Engineer in 2026.
// To show the month, set this to e.g. 'Sep 2026'.
const RADICAL_TITLE_CHANGE = '2026';
const RADICAL = 'Radical Company · UK · Remote · Full-time';

const radicalLead = (points: string[]): ExperienceEntry => ({
  role: 'Tech Lead & AI Engineer',
  date: `${RADICAL_TITLE_CHANGE} – Present`,
  company: RADICAL,
  points,
});

const radicalDev = (points: string[]): ExperienceEntry => ({
  role: 'Full-Stack Developer',
  date: `Mar 2021 – ${RADICAL_TITLE_CHANGE}`,
  company: RADICAL,
  points,
});

const frontIT = (points: string[]): ExperienceEntry => ({
  role: 'Mobile Engineer',
  date: 'Apr 2025 – Jul 2026',
  company: 'FrontIT · Lithuania · Remote · Part-time',
  points,
});

const freelance = (points: string[]): ExperienceEntry => ({
  role: 'Freelance Engineer',
  date: '2023 – Present',
  company: 'Independent',
  points,
});

// ─── Bullet pool ───────────────────────────────────────────────
// Written once and picked per variant, so the same fact never reads two ways.

const lead = {
  policy:
    'Wrote the AI development policy Radical adopted in August 2026. It sets data permissions, requires an approved plan before coding and puts a human reviewer on every agent-written change.',
  audit:
    'Ran a multi-agent audit of a 266-file client codebase against OWASP ASVS and NIST guidance. Four findings initially carried a critical rating. After independent review, one retained that rating.',
  aiVideo:
    'Rebuilt a consumer AI video app as sole engineer. Integrated multiple providers, built a queue that runs across instances and migrated nearly 60,000 records to MongoDB.',
};

const dev = {
  cyber:
    'On the same cyber-risk SaaS since 2021 and its main engineer since late 2023, merging most of what ships. The frontend is 140,000 lines of TypeScript (React, Apollo GraphQL) with Cypress end-to-end tests.',
  reports:
    'Built its report service: a one-shot AWS Fargate task that turns one page schema into PDF, PowerPoint and Word board reports, rendering charts server-side with no headless browser in the container.',
  clients:
    'Since 2022, lead or sole engineer on other client builds, including a working-capital tool for a FTSE 100 bank and a claims portal for a Lloyd’s of London insurer.',
  storybook:
    'Shipped client LLM products from 2025, including a storybook generator that repaints a child’s toy from a photo into one reference character and keeps it consistent on every illustrated page.',
};

const fleet = {
  team: 'Delivered 137 tickets across 23 releases on a three-engineer Android team. Built the Kotlin modules for HERE Maps navigation and background GPS.',
  gps: 'Traced an 18-hour GPS gap to Android restarting the tracking service. Moved recovery into native code and verified it on drivers’ tablets.',
};

const solo = {
  construction:
    'Sole engineer on a construction company’s internal project system since 2023. Site managers track jobs, contractors have a separate view, and office staff track payments and calculate bonuses.',
  ownership: 'The owner and I decide what to build next. I handle releases and support.',
};

// ─── Own product ───────────────────────────────────────────────

const strive: ProjectEntry = {
  name: 'Strive',
  meta: 'Founder · EdTech',
  linkLabel: 'strive-learning.com',
  linkUrl: 'https://www.strive-learning.com',
  description:
    'I built and run Strive. Learners upload documents and LangGraph agents generate a course with quizzes and a tutor. I meter provider cost per generation. When a model upgrade raised token costs by about a third, I kept learner prices stable and absorbed the difference in margin.',
};

const kasPirmas: ProjectEntry = {
  name: 'Kas Pirmas',
  meta: 'Founder · Mobile',
  linkLabel: 'kaspirmas.lt',
  linkUrl: 'https://kaspirmas.lt',
  description:
    'Shipped a Lithuanian driving theory app to Google Play in ten weeks. I built the Python content pipeline, a rules engine for checking answers and the React Native app. Learners can practise offline and see the traffic rule behind each answer.',
};

// ─── Agent systems ─────────────────────────────────────────────
// My own skills for Claude Code and Codex (~/dev/ai/SKILLS). Only the ones that are mine to show.

const engRulebook: ProjectEntry = {
  name: 'eng-rulebook',
  meta: 'Standards & audits',
  description:
    'Requires a second reviewer to confirm each serious finding before the agent reports it.',
};

const blueprint: ProjectEntry = {
  name: 'blueprint',
  meta: 'Product definition',
  description:
    'Turns client notes into requirements. Each requirement points back to a source or becomes a question for the client.',
};

const ameriks: ProjectEntry = {
  name: 'ameriks',
  meta: 'Delivery orchestration',
  description:
    'Used on four of my products. Assigns agents separate pieces of work and checks the evidence before accepting a change.',
};

const wikiSystem: ProjectEntry = {
  name: 'wiki-system',
  meta: 'Codebase maps',
  description:
    'Maps code entry points and dependencies for coding agents. Installed across Radical Company project workspaces.',
};

const systemsNote = 'Tools I wrote for teams using Claude Code and Codex.';
const systems = [engRulebook, blueprint, ameriks, wikiSystem];

// ─── Variants ──────────────────────────────────────────────────

export const variants: CVVariant[] = [
  { id: 'general', label: 'General' },
  { id: 'freelance', label: 'Freelance' },
  { id: 'fulltime', label: 'Full-time' },
  { id: 'contract', label: 'Contract' },
];

const shared = { contact, skills, languages, education, projects: [strive, kasPirmas], systemsNote, systems };

export const cvVariants: Record<VariantId, CV> = {
  // ── General ────────────────────────────────────────────────
  general: {
    ...shared,
    header: { name: 'Simas Žurauskas', title: 'Applied AI Engineer & Tech Lead' },
    summary:
      'I build web and mobile products in TypeScript. At Radical Company I lead delivery for UK banking, insurance and cyber-risk clients. I also build tools that let engineering teams check the work of coding agents before release.',
    experience: [
      radicalLead([lead.policy, lead.aiVideo]),
      radicalDev([dev.cyber, dev.reports, dev.clients]),
      freelance([solo.construction]),
      frontIT([fleet.team, fleet.gps]),
    ],
  },

  // ── Freelance ──────────────────────────────────────────────
  freelance: {
    ...shared,
    header: { name: 'Simas Žurauskas', title: 'Full-Stack & Applied AI Engineer' },
    summary:
      'I build custom internal tools and web and mobile products for small teams. A construction company uses my software to track jobs and payments. When a client needs an AI feature, I test it against real examples and measure the cost per run.',
    experience: [
      freelance([solo.construction, solo.ownership]),
      radicalLead([lead.aiVideo]),
      radicalDev([dev.clients, dev.storybook, dev.cyber]),
      frontIT([fleet.team]),
    ],
  },

  // ── Full-time ──────────────────────────────────────────────
  fulltime: {
    ...shared,
    header: { name: 'Simas Žurauskas', title: 'Senior Applied AI Engineer' },
    summary:
      'I build and operate products that use language models, and I design the checks teams use when agents write code. At Radical Company I lead client delivery and wrote the AI development policy used by our engineers.',
    experience: [
      radicalLead([lead.policy, lead.audit, lead.aiVideo]),
      radicalDev([dev.cyber, dev.reports, dev.clients]),
      freelance([solo.construction]),
      frontIT([fleet.team, fleet.gps]),
    ],
  },

  // ── Contract / B2B ─────────────────────────────────────────
  contract: {
    ...shared,
    header: { name: 'Simas Žurauskas', title: 'Applied AI & Full-Stack Engineer' },
    summary:
      'I have worked on the same cyber-risk platform since 2021 and have been its main engineer since late 2023. My client work includes a working-capital tool for a UK bank and a claims portal for an insurer. I work remotely from Lithuania.',
    experience: [
      radicalLead([lead.policy, lead.audit, lead.aiVideo]),
      radicalDev([dev.cyber, dev.reports, dev.clients]),
      freelance([solo.construction]),
      frontIT([fleet.team, fleet.gps]),
    ],
  },
};

// Default export for backwards compatibility
export const cvData = cvVariants.general;
