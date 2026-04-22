import type { Metadata } from "next";
import { contentService } from "@/services/contentService";
import { ProblemSection } from "@/components/sections/problem-section";
import { SolutionSection } from "@/components/sections/solution-section";
import { ValidationSection } from "@/components/sections/validation-section";
import { VisionSection } from "@/components/sections/vision-section";
import { FooterCTASection } from "@/components/sections/footer-cta-section";
import { SectionShell } from "@/layouts/section-shell";
import { Eyebrow } from "@/components/ui/eyebrow";

export const metadata: Metadata = {
  title: "Miért építjük",
  description:
    "Miért hoztuk létre a MagyarPályázatok.hu-t? Mert a pályázatokat ma nem érthetően kommunikálják — és ezen lehet, és kell változtatni.",
};

export default async function WhyPage() {
  const content = await contentService.getHomepageContent();

  return (
    <>
      <SectionShell spacing="md" fadeBottom>
        <div className="max-w-3xl">
          <Eyebrow>Miért építjük</Eyebrow>
          <h1 className="mt-5 font-display text-display-xl text-foreground text-balance">
            Mert a pályázatok nyelve elszakadt a vállalkozók nyelvétől.
          </h1>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            Ezt nem az emberek tehetik jóvá — ezt nekünk kell. A
            MagyarPályázatok.hu azért készül, hogy újra emberi nyelven beszéljünk
            a lehetőségekről: kinek való, mire jó, mikor érdemes lépni.
          </p>
        </div>
      </SectionShell>

      <ProblemSection data={content.problem} />
      <SolutionSection data={content.solution} />
      <ValidationSection data={content.validation} />
      <VisionSection data={content.vision} />
      <FooterCTASection
        headline="Csatlakozz, és építsük együtt."
        description="A várólistára kerülve elsőként látod, ahogyan az ígéretből rendszer lesz."
      />
    </>
  );
}
