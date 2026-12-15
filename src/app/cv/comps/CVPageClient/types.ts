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

/** The sections below the contact block, in the order a variant prints them. */
export type SectionId = 'summary' | 'skills' | 'experience' | 'projects' | 'systems' | 'education';

export type CV = {
  /** Print order of the sections. Leave it out for the default order. */
  sections?: SectionId[];
  header: {
    name: string;
    title: string;
  };
  contact: {
    location: string;
    email: string;
    phone?: string;
    websiteLabel: string;
    websiteUrl: string;
    linkedinLabel: string;
    linkedinUrl: string;
    githubLabel: string;
    githubUrl: string;
  };
  skills: SkillGroup[];
  languages: Array<{ name: string; level: string }>;
  education: Array<{ title: string; meta: string }>;
  summary: string;
  experience: ExperienceEntry[];
  projects: ProjectEntry[];
  /** My own agent skills, shown under "How I work with agents". */
  systemsNote?: string;
  /** The public repository the note points to, clickable in the exported PDF. */
  systemsLinkLabel?: string;
  systemsLinkUrl?: string;
  systems: ProjectEntry[];
};

export type VariantId = 'freelance' | 'fulltime' | 'contract' | 'general' | 'public';

export type CVVariant = {
  id: VariantId;
  label: string;
};
