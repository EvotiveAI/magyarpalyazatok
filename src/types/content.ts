/**
 * Core content types — used by content/, services/ and section components.
 * These match the future shape of a CMS payload, so swapping mock data
 * for a real backend later is a one-file change.
 */

export type IconName =
  | "sparkles"
  | "compass"
  | "clock"
  | "shield"
  | "zap"
  | "layers"
  | "messageCircle"
  | "trendingUp"
  | "fileText"
  | "search"
  | "bell"
  | "checkCircle"
  | "info"
  | "lock"
  | "users"
  | "target"
  | "lightbulb"
  | "arrowRight";

export interface CTA {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "ghost";
}

export interface ValuePoint {
  id: string;
  title: string;
  description: string;
  icon?: IconName;
}

export interface Stat {
  id: string;
  value: string;
  label: string;
  caption?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role?: string;
  company?: string;
}

export interface ArticlePreview {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readingMinutes: number;
  publishedAt: string;
}

export interface Article extends ArticlePreview {
  body: string[];
  author: { name: string; role: string };
}

export interface ProblemBlock {
  eyebrow: string;
  headline: string;
  description: string;
  points: ValuePoint[];
  cta?: CTA;
}

export interface SolutionBlock {
  eyebrow: string;
  headline: string;
  description: string;
  values: ValuePoint[];
  cta?: CTA;
}

export interface ValidationBlock {
  eyebrow: string;
  headline: string;
  description: string;
  stats: Stat[];
  closing: string;
}

export interface VisionBlock {
  eyebrow: string;
  headline: string;
  description: string;
  pillars: ValuePoint[];
}

export interface WaitlistBlock {
  eyebrow: string;
  headline: string;
  description: string;
  formCta: string;
  perks: string[];
}

export interface HeroBlock {
  eyebrow: string;
  headline: string;
  highlightedWord: string;
  subheadline: string;
  primaryCta: CTA;
  secondaryCta?: CTA;
  trustNote: string;
}

export interface HowItWorksStep {
  id: string;
  step: string;
  title: string;
  description: string;
  icon?: IconName;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon?: IconName;
  status?: "live" | "soon" | "phase-2";
}

export interface HomepageContent {
  hero: HeroBlock;
  problem: ProblemBlock;
  solution: SolutionBlock;
  validation: ValidationBlock;
  vision: VisionBlock;
  waitlist: WaitlistBlock;
  faq: { headline: string; description: string; items: FAQItem[] };
}
