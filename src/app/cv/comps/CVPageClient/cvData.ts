import type { CV, CVLang } from './types';

// One CV, in English and Lithuanian. The website links it for download, so it has no phone number.
//
// Every number and client description was checked against commit history or a primary document
// (review: wiki-port/research/2026-12-15-cv-review). Clients under NDA are described, never named.
// The CV says what the website says, in the same words where it can (src/messages/en.json and
// lt.json). Keep the two languages saying the same facts: change one, change the other.
// Each language must print on two A4 pages, with the page break between roles, not inside one.
//
// Facts that are easy to get wrong:
// - Agent board (review-log.md, 30 Nov to 8 Dec 2026): 82 development cards, 32 sent back, all 32
//   approved after fixes. Review agents checked them. Do not say a person approved every merge: in
//   the 7-8 December night run the operator session approved cards itself. Never "a person reviewed
//   every change".
// - AI policy (dated August 2026): since 28 November 2026 board cards ship on a person's approval on
//   the board, so do not say a person reviews every change.
// - Cyber-risk platform: "main engineer" holds for the frontend only (82%, 85% and 68% of its
//   commits in 2024-2026; under half of the whole platform's; none in its AI engine).
// - Video app: no import count (the only figure is a full backup), no handover date (not confirmed).
// - Client work ended in 2026 (bank) and 2025 (insurers): past tense, never "led", never names.
// - Design firm: never named, never "payroll". The owner says AI in it is live (2026-12-29); which
//   feature is not recorded, so do not describe one. The audit's screens are designs.
// - Strive: the newer model costs the same per token but needs about a third more tokens.
// - Repperoni: Google Play since 4 December 2026, App Store outside the EU; agents worked from the
//   spec in Notion, not from a task board. About 1,000 test files.
// - Kas pirmas: no AI label (owner decision, 27 October 2026); the rules engine covers junction
//   questions only; Google Play only.
// - Languages: Swift (small Expo modules) is left off, as on the site. PHP rests on client work.

const links = {
  websiteLabel: 'simaszurauskas.com',
  websiteUrl: 'https://simaszurauskas.com',
  linkedinLabel: 'linkedin.com/in/simas-zurauskas',
  linkedinUrl: 'https://www.linkedin.com/in/simas-zurauskas',
  githubLabel: 'github.com/Simas-Zurauskas',
  githubUrl: 'https://github.com/Simas-Zurauskas',
};

const systemsLink = {
  systemsLinkLabel: 'github.com/Simas-Zurauskas/agent-skills',
  systemsLinkUrl: 'https://github.com/Simas-Zurauskas/agent-skills',
};

const productLinks = {
  strive: { linkLabel: 'strive-learning.com', linkUrl: 'https://www.strive-learning.com' },
  repperoni: { linkLabel: 'repperoni.com', linkUrl: 'https://repperoni.com' },
  kasPirmas: { linkLabel: 'kaspirmas.lt', linkUrl: 'https://kaspirmas.lt' },
};

const NAME = 'Simas Žurauskas';
const NBSP = ' ';

// ─── English ───────────────────────────────────────────────────

const en: CV = {
  lang: 'en',
  labels: {
    summary: 'Summary',
    skills: 'Skills',
    experience: 'Experience',
    projects: 'Own products',
    systems: 'How I work with agents',
    education: 'Education and languages',
    page: ['Page ', ' of '],
  },
  header: { name: NAME, title: 'Tech lead and applied AI engineer' },
  contact: { location: 'Klaipėda, Lithuania', email: 'hello@simaszurauskas.com', ...links },
  summary:
    'I design and build reliable AI systems, including a live legal chatbot for a law firm and an agent that rewrites candidates’ CVs for a recruitment agency. At Radical Company, a UK software agency, I lead development of a cyber-risk platform and wrote the rules our engineers follow when they build with AI agents. I’m language-agnostic and work mainly in TypeScript; I’ve also shipped Kotlin, Python and PHP.',
  skills: [
    {
      category: 'Applied AI',
      items: ['LangGraph', 'LangChain', 'LLM APIs (Anthropic, OpenAI)', 'RAG (Pinecone)', 'evals', 'cost tracking'],
    },
    {
      category: 'Agentic engineering',
      items: ['Claude Code', 'Codex', 'MCP', 'agent skills', 'multi-agent workflows', 'AI code review'],
    },
    { category: 'Web and mobile', items: ['TypeScript', 'React', 'Next.js', 'Apollo GraphQL', 'React Native', 'Expo'] },
    { category: 'Backend', items: ['Node.js', 'Express', 'MongoDB', 'REST', 'OpenAPI', 'Stripe'] },
    {
      category: 'DevOps and testing',
      items: ['AWS (S3, EC2, Fargate)', 'Docker', 'GitHub Actions', 'Vercel', 'Vitest', 'Cypress', 'Playwright'],
    },
  ],
  experience: [
    {
      role: 'Tech lead and AI engineer',
      date: '2026 – Present',
      company: 'Radical Company · UK · Remote · Full-time',
      points: [
        'Wrote the AI development policy Radical Company adopted in August 2026: which tools may see which data, an approved plan before coding and a review before any change ships.',
        'Set up a Notion task board where AI agents build, test and document changes to an internal app. In nine days, review agents checked 82 development tasks and sent 32 back; all 32 passed after fixes. Nothing merged before its review passed and its checks were green.',
        'Rebuilt a family AI video app: a job queue across several image and video providers, a vision model that screens uploads for safety, and cost tracked per job.',
      ],
    },
    {
      role: 'Full-stack developer',
      date: '2021 – 2026',
      company: 'Radical Company · UK · Remote · Full-time',
      points: [
        'On a cyber-risk platform since 2021 and the main engineer of its frontend since late 2023, writing most of each year’s frontend changes: TypeScript, React and Apollo GraphQL, with Cypress end-to-end tests.',
        'Built its report service on AWS Fargate: one risk assessment becomes PDF, PowerPoint and Word reports for the client’s directors, with charts rendered on the server and no browser in the container.',
        'From 2022 to 2026, main or sole engineer on other client projects: a working capital planning tool for a UK bank and software for several insurers, including a claims portal.',
      ],
    },
    {
      role: 'Freelance engineer',
      date: '2023 – Present',
      company: 'Self-employed · Lithuania · Remote',
      points: [
        'Sole engineer on a building-design firm’s project tracking system. Project leads report progress and outside engineers get their own view; once the owner approves the work, it calculates monthly pay and bonuses.',
        'In November 2026 added about 240 automated tests, moved it from Node 16 to 24 and to a new server without logging anyone out, and cut its hosting cost by more than half.',
        'Added AI to the system after auditing where it could help and testing the two strongest ideas by hand on real project notes. Kept AI away from pay, and used plain software where it did the job better.',
      ],
    },
    {
      role: 'Mobile engineer',
      date: '2025 – 2026',
      company: 'FrontIT · Lithuania · Remote · Part-time',
      points: [
        'Worked on a React Native Android app and wrote its Kotlin modules for HERE Maps navigation and GPS.',
        'Traced an 18-hour GPS gap to Android restarting the tracking service. Moved recovery into native code and verified it on drivers’ tablets.',
      ],
    },
  ],
  projects: [
    {
      name: 'Strive',
      meta: 'Founder · AI course builder',
      ...productLinks.strive,
      description:
        'Learners upload notes, slides or recordings, and LangGraph agents build lessons, quizzes and a tutor from them. I built and run it, and track what every course costs to generate. When a better model needed about a third more tokens for the same text, I kept lesson prices the same and took the cost from my margin.',
    },
    {
      name: 'Repperoni',
      meta: 'Co-creator · Private challenges for friends',
      ...productLinks.repperoni,
      description:
        'Live on Google Play and, outside the EU, the App Store. Two of us built it from September 2026: AI agents worked from our spec in Notion and wrote the code, design and documentation, and a separate agent reviewed the code. We decided what to build and tested it on our phones. It has about 1,000 automated test files.',
    },
    {
      name: 'Kas pirmas',
      meta: 'Founder · Driving theory practice',
      ...productLinks.kasPirmas,
      description:
        'I built it alone and shipped it to Google Play ten weeks after the first commit: the Python content pipeline, the React Native app and an on-phone rules engine for junction questions. It works offline and shows the traffic rule behind each answer.',
    },
  ],
  systemsNote:
    'Agents write most of my code, to standards I’ve written; I test the main ones against runs without them. The agent that builds a change never approves it. Seven are public as agent skills:',
  ...systemsLink,
  systems: [
    {
      name: 'Codebase maps',
      meta: 'wiki-system',
      description:
        'Shows coding agents where a feature starts and what it depends on. Used across Radical Company project workspaces. I tested its unattended GitHub Actions run in 18 failure scenarios; it ignored a prompt injection planted in the code.',
    },
    {
      name: 'Standards and audits',
      meta: 'eng-rulebook',
      description:
        'Engineering standards and codebase audits for coding agents. Each serious finding goes to a fresh agent to refute, and is proven with a failing test or a reproduction where one can be made.',
    },
    {
      name: 'Requirements',
      meta: 'blueprint',
      description:
        'Turns client notes into requirements. Each one cites its source, is marked as a default or becomes a question for the client.',
    },
  ],
  education: [
    {
      title: 'Turing College, AI Engineering',
      meta: '2025 · 200+ hours · LLMs, RAG and agents · certificate TC2506108004',
    },
  ],
  languages: 'English (fluent), Lithuanian (native)',
};

// ─── Lietuvių ──────────────────────────────────────────────────
// Written from the facts in Lithuanian, with the site's terms (lt.json): DI, not AI; product and
// tool names in quotes in sentences, bare in lists and headings; non-breaking space in 1 000.

const lt: CV = {
  lang: 'lt',
  labels: {
    summary: 'Apie mane',
    skills: 'Įgūdžiai',
    experience: 'Patirtis',
    projects: 'Mano produktai',
    systems: 'Kaip dirbu su agentais',
    education: 'Išsilavinimas ir kalbos',
    page: ['Puslapis ', ' iš '],
  },
  header: { name: NAME, title: 'Techninis vadovas ir taikomojo DI inžinierius' },
  contact: { location: 'Klaipėda, Lietuva', email: 'hello@simaszurauskas.com', ...links },
  summary:
    'Kuriu ir diegiu patikimus DI sprendimus. Teisės paslaugų įmonei sukūriau jau veikiantį pokalbių robotą, personalo atrankos agentūrai – kandidatų CV perrašantį agentą. JK programinės įrangos agentūroje „Radical Company“ vadovauju kibernetinės rizikos platformos kūrimui ir parašiau taisykles, kurių programuotojai laikosi kurdami su DI agentais. Programavimo kalba man nėra kliūtis: dažniausiai rašau „TypeScript“, esu išleidęs kodą ir su „Kotlin“, „Python“ bei PHP.',
  skills: [
    {
      category: 'Taikomasis DI',
      items: [
        'LangGraph',
        'LangChain',
        'LLM API (Anthropic, OpenAI)',
        'RAG (Pinecone)',
        'evals',
        'sąnaudų stebėsena',
      ],
    },
    {
      category: 'Darbas su agentais',
      items: ['Claude Code', 'Codex', 'MCP', 'agentų įgūdžiai', 'kelių agentų darbo eigos', 'DI kodo peržiūra'],
    },
    {
      category: 'Žiniatinklis ir mobilieji',
      items: ['TypeScript', 'React', 'Next.js', 'Apollo GraphQL', 'React Native', 'Expo'],
    },
    { category: 'Serverio dalis', items: ['Node.js', 'Express', 'MongoDB', 'REST', 'OpenAPI', 'Stripe'] },
    {
      category: 'Diegimas ir testavimas',
      items: ['AWS (S3, EC2, Fargate)', 'Docker', 'GitHub Actions', 'Vercel', 'Vitest', 'Cypress', 'Playwright'],
    },
  ],
  experience: [
    {
      role: 'Techninis vadovas ir DI inžinierius',
      date: 'nuo 2026 m.',
      company: 'Radical Company · JK · nuotoliu · visu etatu',
      points: [
        'Parašiau DI naudojimo programuojant politiką, patvirtintą 2026 m. rugpjūtį: kokius duomenis kuriems įrankiams galima rodyti, patvirtintas planas prieš programuojant ir peržiūra prieš išleidžiant kiekvieną pakeitimą.',
        'Sukūriau „Notion“ užduočių lentą, kurioje DI agentai kuria, testuoja ir dokumentuoja vidinės programos pakeitimus. Per devynias dienas peržiūros agentai patikrino 82 programavimo užduotis ir 32 grąžino taisyti; pataisytos visos 32 priimtos. Nė vienas pakeitimas nesujungtas, kol nepraėjo peržiūros ir patikrų.',
        'Perkūriau šeimos vaizdo įrašų programėlę su DI: užduočių eilė keliems vaizdų ir vaizdo įrašų tiekėjams, įkeltų vaizdų saugumą tikrinantis vaizdo modelis ir kiekvienos užduoties kainos stebėsena.',
      ],
    },
    {
      role: 'Full-stack programuotojas',
      date: '2021–2026 m.',
      company: 'Radical Company · JK · nuotoliu · visu etatu',
      points: [
        'Nuo 2021 m. kūriau kibernetinės rizikos platformą, nuo 2023 m. pabaigos – pagrindinis jos sąsajos („TypeScript“, „React“, „GraphQL“, „Cypress“) programuotojas, kasmet rašęs daugumą jos pakeitimų.',
        'Sukūriau jos ataskaitų paslaugą „AWS Fargate“ aplinkoje: iš vieno rizikos vertinimo ji parengia vadovybei PDF, „PowerPoint“ ir „Word“ ataskaitas, o diagramas piešia serveryje, be naršyklės.',
        '2022–2026 m. buvau pagrindinis ar vienintelis programuotojas kituose klientų projektuose: apyvartinių lėšų planavimo įrankis JK bankui ir programinė įranga keliems draudikams, tarp jų žalos pranešimų portalas.',
      ],
    },
    {
      role: 'Laisvai samdomas programuotojas',
      date: 'nuo 2023 m.',
      company: 'Savarankiška veikla · Lietuva · nuotoliu',
      points: [
        'Vienintelis projektavimo įmonės projektų apskaitos sistemos programuotojas. Projektų vadovai žymi atliktus darbus, išorės inžinieriai turi savo prieigą, o savininkui patvirtinus sistema apskaičiuoja atlyginimus ir premijas.',
        '2026 m. lapkritį pridėjau apie 240 automatinių testų, perkėliau sistemą iš „Node 16“ į „Node 24“ ir į naują serverį neatjungdamas naudotojų, o prieglobos išlaidas sumažinau daugiau nei perpus.',
        'Įdiegiau sistemoje DI: pirmiausia įvertinau, kur jis galėtų padėti, ir dvi stipriausias idėjas rankiniu būdu išbandžiau su tikrais projektų užrašais. Atlyginimų skaičiavimą palikau be DI.',
      ],
    },
    {
      role: 'Mobiliųjų programėlių programuotojas',
      date: '2025–2026 m.',
      company: 'FrontIT · Lietuva · nuotoliu · puse etato',
      points: [
        'Kūriau „React Native“ „Android“ programėlę ir jos „Kotlin“ modulius „HERE Maps“ navigacijai ir GPS sekimui.',
        'Nustačiau, kad 18 valandų GPS spragą sukeldavo „Android“, iš naujo paleidęs sekimo paslaugą. Atkūrimą perkėliau į savąjį kodą ir patikrinau vairuotojų planšetėse.',
      ],
    },
  ],
  projects: [
    {
      name: 'Strive',
      meta: 'Įkūrėjas · Kursų kūrimas su DI',
      ...productLinks.strive,
      description:
        'Besimokantieji įkelia užrašus, skaidres ar įrašus, o „LangGraph“ agentai iš jų parengia pamokas, testus ir DI mokytoją. „Strive“ sukūriau ir prižiūriu pats, sekdamas kiekvieno kurso generavimo kainą. Kai geresniam modeliui tam pačiam tekstui prireikė maždaug trečdaliu daugiau žetonų, pamokų kainų nekeičiau, o skirtumą padengiau iš maržos.',
    },
    {
      name: 'Repperoni',
      meta: 'Bendrakūrėjas · Uždaros draugų varžybos',
      ...productLinks.repperoni,
      description: `Programėlė pasiekiama „Google Play“, o už ES ribų – ir „App Store“. Dviese ją kūrėme nuo 2026 m. rugsėjo: DI agentai pagal mūsų aprašą „Notion“ rašė kodą, kūrė dizainą ir dokumentaciją, o kodą peržiūrėjo atskiras agentas. Patys sprendėme, ką kurti, ir bandėme ją savo telefonuose. Ją tikrina apie 1${NBSP}000 automatinių testų failų.`,
    },
    {
      name: 'Kas pirmas',
      meta: 'Įkūrėjas · Vairavimo teorija',
      ...productLinks.kasPirmas,
      description:
        'Programėlę sukūriau vienas ir „Google Play“ išleidau praėjus dešimčiai savaičių nuo pirmojo kodo: turinio rengimą su „Python“, „React Native“ programėlę ir telefone veikiantį sankryžų klausimų taisyklių variklį. Ji veikia be interneto ir prie atsakymo parodo Kelių eismo taisyklių punktą.',
    },
  ],
  systemsNote:
    'Didžiąją dalį mano kodo rašo agentai pagal mano parašytus standartus; pagrindinius išbandau lygindamas su darbu be jų. Pakeitimą sukūręs agentas jo netvirtina. Septyni standartai vieši kaip agentų įgūdžiai:',
  ...systemsLink,
  systems: [
    {
      name: 'Kodo žemėlapiai',
      meta: 'wiki-system',
      description:
        'Įrankis programavimo agentams parodo, kur kode prasideda funkcija ir nuo ko ji priklauso. Naudojamas „Radical Company“ projektuose. Jo neprižiūrimą paleidimą per „GitHub Actions“ išbandžiau 18 gedimų scenarijų; į kodą įterptų instrukcijų jis nevykdė.',
    },
    {
      name: 'Standartai ir auditai',
      meta: 'eng-rulebook',
      description:
        'Inžineriniai standartai ir kodo auditai programavimo agentams. Kiekvieną rimtą radinį bando paneigti naujas agentas, o kur įmanoma, jis įrodomas nepraeinančiu testu ar atkartojimu.',
    },
    {
      name: 'Reikalavimai',
      meta: 'blueprint',
      description:
        'Iš kliento užrašų parengia reikalavimus. Kiekvienas jų nurodo šaltinį, yra pažymėtas kaip numatytasis arba tampa klausimu klientui.',
    },
  ],
  education: [
    {
      title: 'DI inžinerija, „Turing College“',
      meta: `2025 m. · 200+${NBSP}val. · kalbos modeliai, RAG ir agentai · sertifikatas TC2506108004`,
    },
  ],
  languages: 'lietuvių (gimtoji), anglų (laisvai)',
};

export const cvByLang: Record<CVLang, CV> = { en, lt };

export const cvLangs: Array<{ id: CVLang; label: string }> = [
  { id: 'en', label: 'English' },
  { id: 'lt', label: 'Lietuvių' },
];
