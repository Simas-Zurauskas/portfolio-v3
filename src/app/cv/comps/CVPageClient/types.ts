export type SkillGroup = {
  category: string;
  items: string[];
};

export type ExperienceEntry = {
  role: string;
  date: string;
  company: string;
  points: string[];
};

export type ProjectEntry = {
  name: string;
  meta: string;
  description: string;
  /** Shown next to the name and clickable in the exported PDF. */
  linkLabel?: string;
  linkUrl?: string;
};

export type CVLang = 'en' | 'lt';

export type CV = {
  lang: CVLang;
  /** Section headings and the running footer, in the CV's language. */
  labels: {
    summary: string;
    skills: string;
    experience: string;
    projects: string;
    systems: string;
    education: string;
    /** Footer page counter: the text before the page number and between it and the page count. */
    page: [string, string];
  };
  header: {
    name: string;
    title: string;
  };
  contact: {
    location: string;
    email: string;
    websiteLabel: string;
    websiteUrl: string;
    linkedinLabel: string;
    linkedinUrl: string;
    githubLabel: string;
    githubUrl: string;
  };
  summary: string;
  skills: SkillGroup[];
  experience: ExperienceEntry[];
  projects: ProjectEntry[];
  /** Opens "How I work with agents" and links the public skills repository. */
  systemsNote: string;
  systemsLinkLabel: string;
  systemsLinkUrl: string;
  systems: ProjectEntry[];
  education: Array<{ title: string; meta: string }>;
  languages: string;
};
