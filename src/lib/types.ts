/** A value provided in both site languages. */
export interface Localized<T = string> {
  en: T;
  es: T;
}

export interface SocialLink {
  label: string;
  url: string;
  /** key used to pick an inline icon in the UI */
  icon: 'email' | 'linkedin' | 'github' | 'whatsapp' | 'phone';
}

export interface Profile {
  name: string;
  headline: Localized;
  valueProp: Localized;
  location: Localized;
  email: string;
  phone: string;
  /** digits only, for wa.me links */
  whatsapp: string;
  socials: SocialLink[];
  cv: { en: string; es: string };
  summary: Localized;
  /** short, emphasized AI-workflow highlight */
  aiHighlight: Localized;
  badges: string[];
  photo: string;
  photoAlt: Localized;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface GalleryImage {
  src: string;
  alt: Localized;
}

export interface Project {
  slug: string;
  featured: boolean;
  /** controls ordering of featured cards (lower = first) */
  order: number;
  title: Localized;
  company: Localized | null;
  /** `null` renders a visible TODO marker */
  role: Localized | null;
  /** empty string renders a visible TODO marker */
  dates: string;
  summary: Localized;
  /** empty array renders a visible TODO marker */
  stack: string[];
  links: ProjectLink[];
  heroImage: string;
  /** Case-study body. `null` fields render a visible TODO marker. */
  problem: Localized | null;
  whatIBuilt: Localized | null;
  keyDecision: Localized | null;
  results: Localized | null;
  gallery: GalleryImage[];
}

export interface ExperienceItem {
  company: string | null;
  role: Localized | null;
  dates: string;
  location: Localized | null;
  description: Localized | null;
}

export interface EducationItem {
  institution: string;
  credential: Localized;
  dates: string;
}

export interface Certification {
  name: string;
}

export interface SkillGroup {
  title: Localized;
  skills: string[];
}
