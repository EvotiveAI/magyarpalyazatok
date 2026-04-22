import type { Metadata } from "next";
import { contentService } from "@/services/contentService";
import { FAQSection } from "@/components/sections/faq-section";
import { FooterCTASection } from "@/components/sections/footer-cta-section";
import { SectionShell } from "@/layouts/section-shell";
import { Eyebrow } from "@/components/ui/eyebrow";

export const metadata: Metadata = {
  title: "GYIK",
  description:
    "Gyakori kérdések a MagyarPályázatok.hu-ról — őszinte, közérthető válaszok, szakzsargon nélkül.",
};

export default async function FaqPage() {
  const items = await contentService.getFaqItems();

  return (
    <>
      <SectionShell spacing="md" fadeBottom>
        <div className="max-w-3xl">
          <Eyebrow>GYIK</Eyebrow>
          <h1 className="mt-5 font-display text-display-xl text-foreground text-balance">
            Néhány őszinte válasz — szakzsargon nélkül.
          </h1>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            Ha valami nincs köztük, írj nekünk — pár napon belül válaszolunk.
          </p>
        </div>
      </SectionShell>

      <FAQSection
        eyebrow="Kérdések"
        headline="A leggyakoribb kérdések"
        items={items}
      />

      <FooterCTASection
        headline="Kérdés, amit nem találtál?"
        description="Írj nekünk — válaszolunk emberi nyelven, gyorsan."
        ctaLabel="Kapcsolatfelvétel"
        ctaHref="/kapcsolat"
      />
    </>
  );
}
