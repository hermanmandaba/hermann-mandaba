// ─── Language ───────────────────────────────────────────────────────────────
export type Lang = "fr" | "en";

// ─── Navigation ─────────────────────────────────────────────────────────────
export interface NavItem {
  label: string;
  href: string;
}

// ─── Technology ─────────────────────────────────────────────────────────────
export type TechCategory = "frontend" | "backend" | "devops" | "environment";

export interface Technology {
  icon: string;
  name: string;
  type: string;
  category: TechCategory;
  darkInvert?: boolean;
}

// ─── Project ─────────────────────────────────────────────────────────────────
export interface Project {
  id: string;
  emoji: string;
  year: string;
  title: string;
  description: string;
  tags: string[];
  demoUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  image?: string;
  ownerName?: string;
  ownerInitials?: string;
  ownerColor?: string;
}

// ─── Process Step ────────────────────────────────────────────────────────────
export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: string;
}

// ─── Testimonial ─────────────────────────────────────────────────────────────
export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  rating: number;
}

// ─── FAQ ─────────────────────────────────────────────────────────────────────
export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

// ─── Contact Form ─────────────────────────────────────────────────────────────
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  budget?: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
}
