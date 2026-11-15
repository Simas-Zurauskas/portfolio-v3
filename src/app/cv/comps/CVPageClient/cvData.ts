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
  { category: 'AI & LLM', items: ['LangGraph', 'LangChain', 'Anthropic & OpenAI APIs', 'RAG (Pinecone)', 'evals', 'cost metering'] },
  {
    category: 'Agent engineering',
    items: ['Claude Code', 'Codex', 'MCP', 'agent skills', 'multi-agent orchestration', 'review workflows'],
  },
  {
    category: 'Web & mobile',
    items: ['TypeScript', 'React', 'Next.js', 'Apollo GraphQL', 'React Native', 'Expo', 'Kotlin for Android modules'],
  },
  { category: 'Backend', items: ['Node.js', 'Express', 'MongoDB', 'REST & OpenAPI', 'Socket.IO', 'Stripe'] },
  {
    category: 'Infrastructure & testing',
    items: ['AWS (S3, EC2, ECS Fargate)', 'Docker', 'GitHub Actions', 'Vercel', 'Vitest', 'Cypress'],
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
  scope: 'Technical lead on client projects: architecture, code review, releases. Still in the code most days.',
  policy:
    'Wrote the company’s AI development policy, in force since August 2026: which AI tools and data are allowed, an approved plan before an agent writes code, a human review before anything merges, and engineering standards tied to OWASP ASVS and NIST.',
  audit:
    'Ran a multi-agent audit of a 266-file client codebase against those standards. Every Critical finding had to survive an independent second check before it was reported, which cut four Criticals to one.',
  aiVideo:
    'Sole engineer on a seasonal consumer AI video app, rebuilt this year across four repositories in about two months: multi-provider video generation, a job queue safe to run on several instances, and a migration of nearly 60,000 records from Firebase and Postgres to MongoDB.',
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
  team: 'Largest contributor in a three-engineer team on the Android driver app of an EU truck logistics platform: 137 tickets and 23 releases in 16 months, plus both native Kotlin modules (HERE Maps navigation, background GPS).',
  gps: 'Traced an 18-hour gap in a driver’s GPS data to a tracking service that could not recover after Android restarted it, moved buffering and recovery into native code, and verified the fix on the tablets drivers use.',
};

const solo = {
  construction:
    'Sole engineer since 2023 on a construction company’s project management platform: separate views for site managers, contractors and office staff, payment-cycle tracking, bonus calculation and live updates over Socket.IO.',
  ownership: 'I work directly with the owner on what gets built next, and handle releases and support myself.',
};

// ─── Own product ───────────────────────────────────────────────

const strive: ProjectEntry = {
  name: 'Strive',
  meta: 'Founder · EdTech',
  linkLabel: 'strive-learning.com',
  linkUrl: 'https://www.strive-learning.com',
  description:
    'AI course platform. A learner describes a goal or uploads material, and LangGraph agents plan the course and write each lesson with quizzes, recall cards and optional narration. Credits are sold through Stripe and every generation is billed against its measured provider cost. When a model upgrade raised token costs by about a third, I held the learner price and took it out of margin. Built and run alone, with around 1,700 API tests.',
};

// ─── Agent systems ─────────────────────────────────────────────
// My own skills for Claude Code and Codex (~/dev/ai/SKILLS). Only the ones that are mine to show.

const engRulebook: ProjectEntry = {
  name: 'eng-rulebook',
  meta: 'Standards & audits',
  description:
    'Engineering standards for coding agents, 23 guides from security to AI features. Agents load the relevant checks before writing. In a full audit a fresh agent must confirm each serious finding before it is reported.',
};

const blueprint: ProjectEntry = {
  name: 'blueprint',
  meta: 'Product definition',
  description:
    'Turns notes and client documents into a product spec before any code exists. It never guesses: a sentence traces to a source or becomes an open question. Parallel reviewer agents attack each draft through five adversarial lenses.',
};

const ameriks: ProjectEntry = {
  name: 'ameriks',
  meta: 'Delivery orchestration',
  description:
    'Takes a product from spec and design system through build cycles. An orchestrator assigns tickets to builder agents on separate scopes, holds claims on shared repos, devices and databases, and accepts work only after checking its evidence. Runs four of my own products.',
};

const wikiSystem: ProjectEntry = {
  name: 'wiki-system',
  meta: 'Codebase maps',
  description:
    'Builds a source-backed map of a codebase for agents to navigate by: where behaviour starts, how parts connect, what must change together. Installed in every Radical Company project workspace.',
};

const systemsNote = 'My own skills for Claude Code and Codex. Each coordinates several agents and keeps review separate from authorship.';
const systems = [engRulebook, blueprint, ameriks, wikiSystem];

// ─── Variants ──────────────────────────────────────────────────

export const variants: CVVariant[] = [
  { id: 'general', label: 'General' },
  { id: 'freelance', label: 'Freelance' },
  { id: 'fulltime', label: 'Full-time' },
  { id: 'contract', label: 'Contract' },
];

const shared = { contact, skills, languages, education, projects: [strive], systemsNote, systems };

export const cvVariants: Record<VariantId, CV> = {
  // ── General ────────────────────────────────────────────────
  general: {
    ...shared,
    header: { name: 'Simas Žurauskas', title: 'AI Engineer & Tech Lead' },
    summary:
      'AI engineer and tech lead with more than five years of production work in TypeScript: React and Next.js, React Native, Node.js. Since 2025 much of what I build runs on LLMs, with LangGraph for retrieval, agents and generation pipelines.\n\nAt Radical Company I lead delivery for UK clients in banking, insurance and cyber risk, and I wrote the AI development policy the team works under. I design my own multi-agent systems, where one agent’s work is checked by another before a person approves it, and I run Strive, an AI course platform I built alone.',
    experience: [
      radicalLead([lead.scope, lead.policy, lead.aiVideo]),
      radicalDev([dev.cyber, dev.reports, dev.clients]),
      freelance([solo.construction]),
      frontIT([fleet.team, fleet.gps]),
    ],
  },

  // ── Freelance ──────────────────────────────────────────────
  freelance: {
    ...shared,
    header: { name: 'Simas Žurauskas', title: 'AI Engineer' },
    summary:
      'I build web, mobile and AI products for founders and small teams, usually as the only engineer, from the first conversation through launch and support. More than five years and around 25 products in TypeScript: React and Next.js, React Native, Node.js, and LangGraph for the AI parts.\n\nI work with coding agents under multi-agent workflows I designed myself, each with a separate review step, which is how one engineer can cover web, mobile and backend properly. I also run my own AI product, Strive, so I know what AI features cost to run because I pay for mine.',
    experience: [
      freelance([solo.construction, solo.ownership]),
      radicalLead([lead.scope, lead.aiVideo]),
      radicalDev([dev.clients, dev.storybook, dev.cyber]),
      frontIT([fleet.team]),
    ],
  },

  // ── Full-time ──────────────────────────────────────────────
  fulltime: {
    ...shared,
    header: { name: 'Simas Žurauskas', title: 'AI Engineer & Tech Lead' },
    summary:
      'AI engineer and tech lead with more than five years of production work in TypeScript. I lead delivery at Radical Company for UK clients in banking, insurance and cyber risk, and since 2025 much of what I ship runs on LLMs: retrieval, LangGraph agents, generated media.\n\nI care about the unglamorous parts: tests, cost metering, and making sure agent-written code is safe to merge. I wrote my company’s AI development policy, I design the multi-agent systems behind it, and one client platform has kept me for five years, the last three as its main engineer.',
    experience: [
      radicalLead([lead.scope, lead.policy, lead.audit, lead.aiVideo]),
      radicalDev([dev.cyber, dev.reports, dev.clients]),
      freelance([solo.construction]),
      frontIT([fleet.team, fleet.gps]),
    ],
  },

  // ── Contract / B2B ─────────────────────────────────────────
  contract: {
    ...shared,
    header: { name: 'Simas Žurauskas', title: 'AI Engineer' },
    summary:
      'More than five years of production software for UK and EU clients in banking, insurance, cyber risk, logistics and consumer apps, leading inside a client’s team or as the only engineer. TypeScript throughout: React, Next.js, React Native, Node.js, and LangGraph for LLM features.\n\nI pick up a domain quickly and I stay: one cyber-risk platform has kept me for five years. Where agents write the code, it gets checked before it ships. I design the multi-agent workflows I use, each with an independent review step, and I wrote the review and audit rules my current company works under.',
    experience: [
      radicalLead([lead.scope, lead.policy, lead.audit, lead.aiVideo]),
      radicalDev([dev.cyber, dev.reports, dev.clients]),
      freelance([solo.construction]),
      frontIT([fleet.team, fleet.gps]),
    ],
  },
};

// Default export for backwards compatibility
export const cvData = cvVariants.general;
