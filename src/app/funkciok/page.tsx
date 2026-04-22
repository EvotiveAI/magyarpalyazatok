import type { Metadata } from "next";
import { contentService } from "@/services/contentService";
import { FeaturesGridSection } from "@/components/sections/features-grid-section";
import { FooterCTASection } from "@/components/sections/footer-cta-section";
import { SectionShell } from "@/layouts/section-shell";
import { Eyebrow } from "@/components/ui/eyebrow";

export const metadata: Metadata = {
  title: "Funkciók",
  description:
    "A MagyarPályázatok.hu funkciói — közérthető összefoglalók, releváns értesítések, pályázati naptár és lépésről lépésre vezetett folyamat.",
};

export default async function FeaturesPage() {
  const features = await contentService.getFeatures();

  return (
    <>
      <SectionShell spacing="md" fadeBottom>
        <div className="max-w-3xl">
          <Eyebrow>Funkciók</Eyebrow>
          <h1 className="mt-5 font-display text-display-xl text-foreground text-balance">
            A funkciók, amik valódi munkát vesznek le rólad.
          </h1>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            Az induláskor a megértésre és az időbeli tájékozódásra fókuszálunk.
            A többi fokozatosan jön — átláthatóan kommunikálva, mindig úgy, hogy
            valódi értéket adjon.
          </p>
        </div>
      </SectionShell>

      <FeaturesGridSection features={features} />

      <FooterCTASection
        headline="Maradj képben — mielőtt mások beszélnek róla."
        description="Iratkozz fel, és nálunk lesz először, ami fontos lehet a vállalkozásodnak."
      />
    </>
  );
}
