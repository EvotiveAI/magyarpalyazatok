import { contentService } from "@/services/contentService";
import { HeroSection } from "@/components/sections/hero-section";
import { ProblemSection } from "@/components/sections/problem-section";
import { SolutionSection } from "@/components/sections/solution-section";
import { ValidationSection } from "@/components/sections/validation-section";
import { VisionSection } from "@/components/sections/vision-section";
import { WaitlistSection } from "@/components/sections/waitlist-section";
import { FAQSection } from "@/components/sections/faq-section";
import { HowItWorksSection } from "@/components/sections/how-it-works-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { FooterCTASection } from "@/components/sections/footer-cta-section";

export default async function HomePage() {
  const [content, steps, testimonials] = await Promise.all([
    contentService.getHomepageContent(),
    contentService.getHowItWorksSteps(),
    contentService.getTestimonials(),
  ]);

  return (
    <>
      <HeroSection data={content.hero} />
      <ProblemSection data={content.problem} />
      <SolutionSection data={content.solution} />
      <ValidationSection data={content.validation} />
      <HowItWorksSection steps={steps} />
      <VisionSection data={content.vision} />
      <TestimonialsSection testimonials={testimonials} />
      <WaitlistSection data={content.waitlist} />
      <FAQSection
        eyebrow="GYIK"
        headline={content.faq.headline}
        description={content.faq.description}
        items={content.faq.items}
      />
      <FooterCTASection
        headline="Ne akkor tudj egy pályázatról, amikor már lejárt."
        description="Iratkozz fel, és elsőként szólunk, amikor érdemes lépni."
      />
    </>
  );
}
