import type { Metadata } from "next";
import { contentService } from "@/services/contentService";
import { HowItWorksSection } from "@/components/sections/how-it-works-section";
import { WaitlistSection } from "@/components/sections/waitlist-section";
import { SectionShell } from "@/layouts/section-shell";
import { Eyebrow } from "@/components/ui/eyebrow";

export const metadata: Metadata = {
  title: "Hogyan működik",
  description:
    "Egyszerű, követhető folyamat: feliratkozás után közérthető pályázati összefoglalókat küldünk — időben és csak akkor, ha tényleg releváns.",
};

export default async function HowItWorksPage() {
  const [steps, content] = await Promise.all([
    contentService.getHowItWorksSteps(),
    contentService.getHomepageContent(),
  ]);

  return (
    <>
      <SectionShell spacing="md" fadeBottom>
        <div className="max-w-3xl">
          <Eyebrow>Hogyan működik</Eyebrow>
          <h1 className="mt-5 font-display text-display-xl text-foreground text-balance">
            Tájékozódás, ami nem fárasztó. Csak hasznos.
          </h1>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            Nem azért fizetsz figyelemmel, hogy aztán semmihez nem jutsz közelebb.
            A MagyarPályázatok.hu úgy működik, hogy minden lépés visz előre —
            vagy legalább pontosan tudod, miért nem érdemes most lépned.
          </p>
        </div>
      </SectionShell>

      <HowItWorksSection
        steps={steps}
        eyebrow="Folyamat"
        headline="4 lépés a jobb tájékozódáshoz."
        description="Ezt a folyamatot nem lehet rosszul csinálni — és nem foglal heteket."
      />

      <WaitlistSection data={content.waitlist} />
    </>
  );
}
