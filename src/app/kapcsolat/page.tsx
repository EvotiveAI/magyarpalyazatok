import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionShell } from "@/layouts/section-shell";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { WaitlistSection } from "@/components/sections/waitlist-section";
import { contentService } from "@/services/contentService";

export const metadata: Metadata = {
  title: "Kapcsolat",
  description:
    "Kapcsolat a MagyarPályázatok.hu csapatával — válaszolunk emberi nyelven, gyorsan.",
};

export default async function ContactPage() {
  const content = await contentService.getHomepageContent();

  return (
    <>
      <SectionShell spacing="md" fadeBottom>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Eyebrow>Kapcsolat</Eyebrow>
            <h1 className="mt-5 font-display text-display-xl text-foreground text-balance">
              Írj nekünk — szakzsargon nélkül.
            </h1>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
              Kérdésed van? Visszajelzésed? Együttműködési ötleted? Egy e-mail —
              és pár napon belül válaszolunk, emberi nyelven.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <a href={`mailto:${siteConfig.email}`}>
                  <Mail className="h-4 w-4" />
                  <span>{siteConfig.email}</span>
                </a>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-border/70 bg-subtle p-7 sm:p-8">
              <h2 className="font-display text-xl font-semibold tracking-tight text-foreground">
                Mire írj inkább e-mailt?
              </h2>
              <ul className="mt-4 space-y-3 text-[15px] text-foreground/85">
                <li>· Tartalmi visszajelzés egy összefoglalóra</li>
                <li>· Sajtó, együttműködés, partnerség</li>
                <li>· Hibajelentés vagy javaslat a működéshez</li>
                <li>· Adatvédelmi kérés</li>
              </ul>
              <p className="mt-6 text-sm text-muted-foreground">
                A pályázati lehetőségekkel kapcsolatos hírekre érdemesebb a
                várólistára feliratkozni — onnan automatikusan tájékoztatunk.
              </p>
            </div>
          </div>
        </div>
      </SectionShell>

      <WaitlistSection data={content.waitlist} variant="compact" />
    </>
  );
}
