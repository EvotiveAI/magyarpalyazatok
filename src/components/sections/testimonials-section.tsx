import { SectionHeader } from "@/components/ui/section-header";
import { SectionShell } from "@/layouts/section-shell";
import type { Testimonial } from "@/types/content";

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
  eyebrow?: string;
  headline?: string;
  description?: string;
}

export function TestimonialsSection({
  testimonials,
  eyebrow = "Vélemények",
  headline = "Vállalkozók, akik másképp olvasnak pályázatokat.",
  description = "Pár visszajelzés azoktól, akik már megtapasztalták, milyen, amikor érthetően magyarázzák el a lehetőségeket.",
}: TestimonialsSectionProps) {
  return (
    <SectionShell spacing="md" tone="subtle">
      <SectionHeader
        eyebrow={eyebrow}
        headline={headline}
        description={description}
        size="lg"
      />

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {testimonials.map((t) => (
          <figure
            key={t.id}
            className="flex h-full flex-col justify-between rounded-2xl border border-border/70 bg-card p-7"
          >
            <blockquote className="font-display text-xl leading-snug text-foreground text-balance">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-8">
              <div className="text-sm font-medium text-foreground">{t.author}</div>
              {(t.role || t.company) && (
                <div className="mt-0.5 text-sm text-muted-foreground">
                  {[t.role, t.company].filter(Boolean).join(" · ")}
                </div>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    </SectionShell>
  );
}
