import { CTAButton } from "@/components/ui/cta-button";
import { FeatureCard } from "@/components/ui/feature-card";
import { SectionHeader } from "@/components/ui/section-header";
import { SectionShell } from "@/layouts/section-shell";
import type { ProblemBlock } from "@/types/content";

export function ProblemSection({ data }: { data: ProblemBlock }) {
  return (
    <SectionShell tone="subtle" spacing="md">
      <SectionHeader
        eyebrow={data.eyebrow}
        headline={data.headline}
        description={data.description}
        size="lg"
        align="center"
        className="max-w-4xl"
      />

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {data.points.map((point, i) => (
          <FeatureCard
            key={point.id}
            icon={point.icon}
            title={point.title}
            description={point.description}
            index={i}
          />
        ))}
      </div>

      {data.cta && (
        <div className="mt-10 flex justify-center">
          <CTAButton cta={data.cta} size="lg" />
        </div>
      )}
    </SectionShell>
  );
}
