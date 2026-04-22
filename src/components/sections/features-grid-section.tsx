import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { SectionHeader } from "@/components/ui/section-header";
import { SectionShell } from "@/layouts/section-shell";
import type { FeatureItem } from "@/types/content";

const statusLabel: Record<NonNullable<FeatureItem["status"]>, string> = {
  live: "Elérhető",
  soon: "Hamarosan",
  "phase-2": "Phase 2",
};

const statusVariant: Record<
  NonNullable<FeatureItem["status"]>,
  "primary" | "soft" | "outline"
> = {
  live: "primary",
  soon: "soft",
  "phase-2": "outline",
};

interface FeaturesGridSectionProps {
  features: FeatureItem[];
  eyebrow?: string;
  headline?: string;
  description?: string;
}

export function FeaturesGridSection({
  features,
  eyebrow = "Funkciók",
  headline = "Egy platform, amely a vállalkozó nyelvén gondolkodik.",
  description = "Az induló funkciók arra fókuszálnak, hogy időben és érthetően tájékozódhass. A többi fokozatosan jön — átláthatóan, rendszeresen.",
}: FeaturesGridSectionProps) {
  return (
    <SectionShell spacing="lg" tone="subtle">
      <SectionHeader
        eyebrow={eyebrow}
        headline={headline}
        description={description}
        size="lg"
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {features.map((f) => (
          <div
            key={f.id}
            className="group flex h-full flex-col rounded-2xl border border-border/70 bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card sm:p-7"
          >
            <div className="flex items-start justify-between">
              {f.icon && (
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/8 text-primary ring-1 ring-inset ring-primary/10">
                  <Icon name={f.icon} size={20} />
                </div>
              )}
              {f.status && (
                <Badge variant={statusVariant[f.status]}>
                  {statusLabel[f.status]}
                </Badge>
              )}
            </div>
            <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
              {f.title}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
              {f.description}
            </p>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
