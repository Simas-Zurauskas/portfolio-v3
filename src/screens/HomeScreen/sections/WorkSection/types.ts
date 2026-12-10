export type CardSize = 'regular' | 'wide' | 'tall' | 'large';

export type ProjectRole = {
  title: 'SOLO' | 'CO_CREATOR' | 'TECH_LEAD' | 'AI_ENGINEER' | 'MOBILE_LEAD';
  scope: string[]; // e.g., ["Frontend", "Backend", "AI", "DevOps"]
  teamSize: number; // 1 = solo
};

export type Project = {
  id: string;
  title: string;
  description: string;
  industry: string;
  tech: string[];
  highlights: string[];
  role: ProjectRole;
  images?: string[]; // array of image URLs for slider
  size?: CardSize; // bento grid size
  link?: string; // optional external link
  linkLabel?: string; // custom label (defaults to "View Project")
};
