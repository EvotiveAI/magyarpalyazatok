import type { Metadata } from "next";
import { contentService } from "@/services/contentService";
import { SectionShell } from "@/layouts/section-shell";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";

export const metadata: Metadata = {
  title: "Adatvédelem és bizalom",
  description:
    "Hogyan kezeljük az adataidat a MagyarPályázatok.hu-n? Egyszerűen: minimálisan, átláthatóan, bármikor visszavonhatóan.",
};

export default async function PrivacyPage() {
  const content = await contentService.getTrustContent();

  return (
    <>
      <SectionShell spacing="md" fadeBottom>
        <div className="max-w-3xl">
          <Eyebrow>Bizalom</Eyebrow>
          <h1 className="mt-5 font-display text-display-xl text-foreground text-balance">
            {content.headline}
          </h1>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            {content.intro}
          </p>
        </div>
      </SectionShell>

      <SectionShell spacing="md" tone="subtle">
        <ul className="grid gap-px overflow-hidden rounded-3xl border border-border/70 bg-border/70 sm:grid-cols-2">
          {content.principles.map((p) => (
            <li key={p.id} className="bg-card p-7 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/8 text-primary ring-1 ring-inset ring-primary/10">
                  <Icon name="shield" size={18} />
                </div>
                <span className="text-eyebrow uppercase text-muted-foreground">
                  Alapelv
                </span>
              </div>
              <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight text-foreground">
                {p.title}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                {p.description}
              </p>
            </li>
          ))}
        </ul>
      </SectionShell>

      <SectionShell spacing="md" size="narrow" tone="subtle">
        <div className="rounded-3xl border border-border/70 bg-card p-7 sm:p-10">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            Részletes adatkezelési tájékoztató
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            A teljes adatkezelési tájékoztató — beleértve az adatkezelés jogalapját,
            az érintetti jogokat és a kapcsolattartást — a hivatalos indulás
            előtt kerül publikálásra. Addig is bármikor írhatsz a{" "}
            <a
              href="mailto:hello@magyarpalyazatok.hu"
              className="underline underline-offset-2 hover:text-foreground"
            >
              hello@magyarpalyazatok.hu
            </a>{" "}
            címre.
          </p>
        </div>
      </SectionShell>
    </>
  );
}
