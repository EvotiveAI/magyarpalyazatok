import { homepageContent } from "@/content/homepage";
import { howItWorksSteps } from "@/content/howItWorks";
import { features } from "@/content/features";
import { testimonials } from "@/content/testimonials";
import { trustContent } from "@/content/trust";
import type {
  HomepageContent,
  HowItWorksStep,
  FeatureItem,
  Testimonial,
  FAQItem,
} from "@/types/content";

/**
 * All read methods are async on purpose — when we plug a real CMS or backend,
 * only the body of these methods needs to change. Page components stay the same.
 */

export const contentService = {
  async getHomepageContent(): Promise<HomepageContent> {
    return Promise.resolve(homepageContent);
  },

  async getHowItWorksSteps(): Promise<HowItWorksStep[]> {
    return Promise.resolve(howItWorksSteps);
  },

  async getFeatures(): Promise<FeatureItem[]> {
    return Promise.resolve(features);
  },

  async getTestimonials(): Promise<Testimonial[]> {
    return Promise.resolve(testimonials);
  },

  async getFaqItems(): Promise<FAQItem[]> {
    return Promise.resolve(homepageContent.faq.items);
  },

  async getTrustContent(): Promise<typeof trustContent> {
    return Promise.resolve(trustContent);
  },
};
