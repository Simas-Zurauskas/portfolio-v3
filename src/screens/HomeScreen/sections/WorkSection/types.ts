export type CardSize = 'regular' | 'wide' | 'tall' | 'large';

export type ProjectRole = {
  title: 'SOLO' | 'CO_CREATOR' | 'MAIN_ENGINEER';
  scope: string[]; // e.g., ["Frontend", "Backend", "AI", "DevOps"]
  teamSize?: number; // 1 = solo; leave out when the team size is not public
};

export type ProjectLink = {
  labelKey: 'VISIT_SITE' | 'GOOGLE_PLAY';
  href: string;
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
  /** The product's own ground colour: it fills the media area around an image that is not cropped. */
  ground?: string;
  /** One quiet line under the text, for a project that cannot show screens. */
  note?: string;
  size?: CardSize; // bento grid size
  links?: ProjectLink[];
};
