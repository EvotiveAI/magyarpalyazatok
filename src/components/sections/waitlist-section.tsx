import { Check } from "lucide-react";
import { SectionShell } from "@/layouts/section-shell";
import { WaitlistForm } from "@/features/waitlist/waitlist-form";
import { Eyebrow } from "@/components/ui/eyebrow";
import type { WaitlistBlock } from "@/types/content";

export function WaitlistSection({
  data,
  variant = "expanded",
}: {
  data: WaitlistBlock;
  variant?: "compact" | "expanded";
}) {
  return (
    <SectionShell spacing="md" tone="subtle" id="varolista">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Eyebrow>{data.eyebrow}</Eyebrow>
          <h2 className="mt-5 font-display text-display-lg text-foreground text-balance">
            {data.headline}
          </h2>
          <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
            {data.description}
          </p>

          <ul className="mt-8 space-y-3">
            {data.perks.map((perk) => (
              <li
                key={perk}
                className="flex items-start gap-3 text-[15px] text-foreground/90"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <Check className="h-3 w-3" />
                </span>
                {perk}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <WaitlistForm ctaLabel={data.formCta} variant={variant} />
        </div>
      </div>
    </SectionShell>
  );
}
