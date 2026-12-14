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
    meta: '2025 · 200+ hours · LLMs, RAG, agents · certificate TC2506108004',
  },
];

const skills: CV['skills'] = [
  { category: 'Applied AI', items: ['LangGraph', 'LangChain', 'Anthropic & OpenAI APIs', 'RAG (Pinecone)', 'evaluations', 'cost metering'] },
  {
    category: 'Agent engineering',
    items: ['Claude Code', 'Codex', 'MCP', 'agent skills', 'multi-agent orchestration', 'regression testing'],
  },
  {
    category: 'Web & mobile',
    items: ['TypeScript', 'React', 'Next.js', 'Apollo GraphQL', 'React Native', 'Expo'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express', 'MongoDB', 'REST & OpenAPI', 'Stripe'],
  },
  {
    category: 'DevOps & testing',
    items: ['AWS (S3, EC2, Fargate)', 'Docker', 'GitHub Actions', 'Vercel', 'Vitest', 'Cypress', 'Playwright'],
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
  // The review log covers 30 Nov to 8 Dec 2026. Count each development task once, excluding design reviews.
  pipeline:
    'Connected a Notion task board to AI agents that build and document changes to an internal app. Separate reviewers checked 82 development tasks in nine days. They sent 32 back for fixes and approved all 32 after revision.',
  audit:
    'Ran a multi-agent audit of a 266-file client codebase against OWASP ASVS and NIST guidance. An independent review then checked the four findings rated critical and kept that rating for one.',
  aiVideo:
    'Rebuilt a consumer AI video app as sole engineer. Integrated multiple providers, built a queue that runs across instances and migrated nearly 60,000 records to MongoDB.',
};

const dev = {
  cyber:
    'On the same cyber-risk SaaS since 2021 and its main engineer since late 2023, merging most of what ships. The frontend is 140,000 lines of TypeScript (React, Apollo GraphQL) with Cypress end-to-end tests.',
  reports:
    'Built its report service: a one-shot AWS Fargate task that turns one page schema into PDF, PowerPoint and Word board reports, rendering charts server-side with no headless browser in the container.',
  clients:
    'Since 2022, lead or sole engineer on other client builds, including a working-capital tool for a UK bank and builds for several insurers, among them a claims portal.',
  storybook:
    'Shipped client LLM products from 2025, including a storybook generator that repaints a child’s toy from a photo into one reference character and keeps it consistent on every illustrated page.',
};

const fleet = {
  team: 'Worked on a React Native Android app in TypeScript and built its Kotlin modules for HERE Maps navigation and background GPS.',
  gps: 'Traced an 18-hour GPS gap to Android restarting the tracking service. Moved recovery into native code and verified it on drivers’ tablets.',
};

// The client is a building-design firm and is not named. Facts were checked against the tool's source
// and task records on 10 December 2026 (wiki-port/research/07-internal-tool-case.md).
const solo = {
  tool: 'Sole engineer since 2023 on a building-design firm’s internal system. Project leads report progress, outside engineers get their own view, and the system turns approved progress into monthly pay.',
  ownership: 'The owner and I decide what to build next. I handle releases and support.',
  hardening:
    'In November 2026 added automated tests, upgraded it from Node 16 to 24 and moved it to a new server without logging anyone out.',
  // Nothing from the audit is built yet, and no model was run. Keep "designed" in the wording.
  audit:
    'Audited where AI fits in that tool, testing the strongest ideas by hand against real notes. Most of the value was plain software.',
};

// ─── Own products ───────────────────────────────────────────────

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
    'Shipped a Lithuanian driving theory app to Google Play in ten weeks. I built the Python content pipeline, the rules engine and the React Native app. It works offline and shows the traffic rule behind each answer.',
};

// Built with one other person. Agents wrote the code, design and documentation; work started
// 24 September 2026 and the app is on Google Play.
const repperoni: ProjectEntry = {
  name: 'Repperoni',
  meta: 'Co-creator · Mobile',
  linkLabel: 'repperoni.com',
  linkUrl: 'https://repperoni.com',
  description:
    'A private scoreboard for friend groups, on Google Play. Two of us built it from September 2026. Coding agents took tasks from a Notion board and wrote the code, design and documentation, and a separate agent reviewed the code. We decided what to build and tested it on our phones.',
};

// ─── Agent systems ─────────────────────────────────────────────
// My own skills for Claude Code and Codex (~/dev/ai/SKILLS). Only the ones that are mine to show.
// wiki-system, eng-rulebook and blueprint are in the public repository; ameriks is not.

const engRulebook: ProjectEntry = {
  name: 'eng-rulebook',
  meta: 'Standards & audits',
  description:
    'Engineering guidance and codebase audits for coding agents. A second reviewer must confirm each serious finding before the agent reports it.',
};

const blueprint: ProjectEntry = {
  name: 'blueprint',
  meta: 'Product definition',
  description:
    'Turns client notes into requirements. Each one cites a source or becomes a question for the client.',
};

const ameriks: ProjectEntry = {
  name: 'ameriks',
  meta: 'Delivery orchestration',
  description:
    'Splits work between agents and checks the evidence before accepting a change. Used on my own products.',
};

const wikiSystem: ProjectEntry = {
  name: 'wiki-system',
  meta: 'Codebase maps',
  description:
    'Maps code entry points and dependencies for coding agents. Installed across Radical Company project workspaces. I tested its unattended GitHub Actions run in 18 scenarios, including a prompt injection planted in source code, which it ignored.',
};

const systemsNote = 'Tools I wrote for Claude Code and Codex. The first three are public:';
const systemsLinkLabel = 'github.com/Simas-Zurauskas/agent-skills';
const systemsLinkUrl = 'https://github.com/Simas-Zurauskas/agent-skills';
const systems = [wikiSystem, engRulebook, blueprint, ameriks];

// ─── Variants ──────────────────────────────────────────────────

export const variants: CVVariant[] = [
  { id: 'general', label: 'General' },
  { id: 'freelance', label: 'Freelance' },
  { id: 'fulltime', label: 'Full-time' },
  { id: 'contract', label: 'Contract' },
  { id: 'public', label: 'Public' },
];

// The label is always followed by the languages that shipped, so screens still find them.
// Languages outside the main stack stay in this sentence only, never in the skills list. Kotlin: the FrontIT Android modules.
// Python: the Kas Pirmas content pipeline. PHP: a client project under NDA, so it
// is not named or described.
const rangeLine =
  'I am language-agnostic: mainly TypeScript, and I have also shipped Kotlin, Swift, Python and PHP.';

// One title on every variant, the same as the current role and the LinkedIn headline.
const header = { name: 'Simas Žurauskas', title: 'Tech Lead & AI Engineer' };

const shared = {
  header,
  contact,
  skills,
  languages,
  education,
  projects: [strive, kasPirmas, repperoni],
  systemsNote,
  systemsLinkLabel,
  systemsLinkUrl,
  systems,
};

export const cvVariants: Record<VariantId, CV> = {
  public: {
    header,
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
    summary:
      'I build AI products and lead software delivery for UK clients. I also design the checks engineering teams use to review code written by AI agents. Most of my work is in TypeScript. I’ve also shipped software in Kotlin, Swift, Python and PHP.',
    skills,
    experience: [
      {
        role: 'Full-Stack Developer to Tech Lead & AI Engineer',
        company: 'Software agency · UK · Remote · Full-time',
        date: '2021 – Present',
        points: [
          'Main engineer on a client’s cyber risk platform since late 2023. Moved into the tech lead role in 2026.',
          'Built a reporting service on AWS Fargate that generates PDF, PowerPoint and Word board reports from a single template.',
          'Wrote the agency’s AI development policy, adopted in August 2026. It defines what data agents can use and requires an approved plan and human review of every AI-written change.',
          'Ran a security audit using AI agents, OWASP ASVS and NIST guidance. Independent review reduced the number of findings rated critical from four to one.',
          'Built a working capital planning tool for a UK bank and a claims portal for an insurer.',
        ],
      },
      freelance([solo.tool, solo.ownership]),
      {
        role: 'Mobile Engineer',
        date: '2025 – 2026',
        company: 'Lithuania · Remote · Part-time',
        points: [fleet.team, fleet.gps],
      },
    ],
    projects: [
      {
        ...strive,
        description:
          'I built and run a learning platform where LangGraph agents turn notes into courses with quizzes and a tutor. I track generation costs per course. When a model upgrade raised token costs by about a third, I kept prices steady for learners.',
      },
      { ...kasPirmas, name: 'Kas pirmas' },
      {
        ...repperoni,
        description:
          'Two of us built a private scoreboard for friends and released it on Google Play. We set priorities in Notion and tested the app on our phones. AI agents designed the screens, wrote code and updated the documentation. A separate agent reviewed the code.',
      },
    ],
    systemsNote: 'Tools I built for Claude Code and Codex.',
    systemsLinkLabel,
    systemsLinkUrl,
    systems: [
      {
        ...wikiSystem,
        description:
          'Maps code entry points and dependencies for coding agents. I tested unattended runs in GitHub Actions across 18 scenarios, including one where a source comment contained instructions the agent had to ignore.',
      },
      engRulebook,
      blueprint,
    ],
    education: [{ title: 'Turing College, AI Engineering', meta: '2025 · 200+ hours · LLMs, RAG and agents' }],
    languages,
  },

  // ── General ────────────────────────────────────────────────
  general: {
    ...shared,
    summary:
      `I work in applied AI. I build products on language models, and tools that let engineering teams check the work of coding agents before release. At Radical Company I lead delivery for UK cyber-risk, banking and insurance clients. ${rangeLine}`,
    experience: [
      radicalLead([lead.policy, lead.pipeline, lead.aiVideo]),
      radicalDev([dev.cyber, dev.reports, dev.clients]),
      freelance([solo.tool]),
      frontIT([fleet.team, fleet.gps]),
    ],
  },

  // ── Freelance ──────────────────────────────────────────────
  freelance: {
    ...shared,
    summary:
      `I build AI features, internal tools and web and mobile products for small teams. I test each AI feature against real examples and measure its cost per run. A building-design firm has run its projects and monthly pay on my software since 2023. ${rangeLine}`,
    experience: [
      freelance([solo.tool, solo.hardening, solo.audit]),
      radicalLead([lead.pipeline, lead.aiVideo]),
      radicalDev([dev.cyber, dev.clients, dev.storybook]),
      frontIT([fleet.team]),
    ],
  },

  // ── Full-time ──────────────────────────────────────────────
  fulltime: {
    ...shared,
    summary:
      `I work in applied AI. I build and operate products on language models, and I design the checks teams use when agents write code. At Radical Company I lead client delivery and wrote the AI development policy used by our engineers. ${rangeLine}`,
    experience: [
      radicalLead([lead.policy, lead.pipeline, lead.audit, lead.aiVideo]),
      radicalDev([dev.cyber, dev.reports, dev.clients]),
      freelance([solo.tool]),
      frontIT([fleet.team, fleet.gps]),
    ],
  },

  // ── Contract / B2B ─────────────────────────────────────────
  contract: {
    ...shared,
    summary:
      `I have been on one cyber-risk platform since 2021 and its main engineer since late 2023. My client work includes a working-capital tool for a UK bank and builds for several insurers. I work remotely from Lithuania. ${rangeLine}`,
    experience: [
      radicalLead([lead.policy, lead.pipeline, lead.audit, lead.aiVideo]),
      radicalDev([dev.cyber, dev.reports, dev.clients]),
      freelance([solo.tool]),
      frontIT([fleet.team, fleet.gps]),
    ],
  },
};

// Default export for backwards compatibility
export const cvData = cvVariants.general;
