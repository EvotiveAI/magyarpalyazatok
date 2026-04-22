import { CTAButton } from "@/components/ui/cta-button";
import { Icon } from "@/components/ui/icon";
import { SectionHeader } from "@/components/ui/section-header";
import { SectionShell } from "@/layouts/section-shell";
import type { SolutionBlock } from "@/types/content";

export function SolutionSection({ data }: { data: SolutionBlock }) {
  return (
    <SectionShell tone="subtle" spacing="md">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-16 lg:gap-y-0">
        <div className="lg:col-span-5 lg:row-start-1">
          <SectionHeader
            eyebrow={data.eyebrow}
            headline={data.headline}
            description={data.description}
            size="lg"
          />
        </div>

        <div className="lg:col-span-7 lg:row-span-2 lg:row-start-1">
          <ul className="divide-y divide-border/70 rounded-3xl border border-border/70 bg-card">
            {data.values.map((value) => (
              <li
                key={value.id}
                className="flex gap-5 p-6 sm:gap-6 sm:p-7"
              >
                <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/8 text-primary ring-1 ring-inset ring-primary/10">
                  {value.icon && <Icon name={value.icon} size={20} />}
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-[16px] leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {data.cta && (
          <div className="lg:col-span-5 lg:row-start-2 lg:mt-10">
            <CTAButton cta={data.cta} size="lg" />
          </div>
        )}
      </div>
    </SectionShell>
  );
}
