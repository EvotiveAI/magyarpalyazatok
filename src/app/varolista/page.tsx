import type { Metadata } from "next";
import { contentService } from "@/services/contentService";
import { WaitlistSection } from "@/components/sections/waitlist-section";
import { FAQSection } from "@/components/sections/faq-section";
import { SectionShell } from "@/layouts/section-shell";
import { Eyebrow } from "@/components/ui/eyebrow";

export const metadata: Metadata = {
  title: "Várólista",
  description:
    "Iratkozz fel a MagyarPályázatok.hu várólistára — elsőként értesülsz az indulásról és a friss, releváns lehetőségekről.",
};

export default async function WaitlistPage() {
  const content = await contentService.getHomepageContent();

  return (
    <>
      <SectionShell spacing="md" fadeBottom>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Korai hozzáférés</Eyebrow>
          <h1 className="mt-5 font-display text-display-xl text-foreground text-balance">
            Pályázatok magyarul.{" "}
            <span className="italic text-cta">Végre érthetően.</span>
          </h1>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            Add meg az e-mail címed, és elsőként szólunk az indulásról. Addig is
            csak akkor írunk, ha tényleg van miről beszélni.
          </p>
        </div>
      </SectionShell>

      <WaitlistSection data={content.waitlist} />

      <FAQSection
        eyebrow="GYIK"
        headline={content.faq.headline}
        description={content.faq.description}
        items={content.faq.items}
      />
    </>
  );
}
