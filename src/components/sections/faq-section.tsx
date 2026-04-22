"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeader } from "@/components/ui/section-header";
import { SectionShell } from "@/layouts/section-shell";
import type { FAQItem } from "@/types/content";

interface FAQSectionProps {
  headline: string;
  description?: string;
  items: FAQItem[];
  eyebrow?: string;
}

export function FAQSection({
  headline,
  description,
  items,
  eyebrow = "GYIK",
}: FAQSectionProps) {
  return (
    <SectionShell spacing="md" tone="subtle">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow={eyebrow}
            headline={headline}
            description={description}
            size="lg"
          />
        </div>

        <div className="lg:col-span-7">
          <Accordion type="single" collapsible className="space-y-3">
            {items.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </SectionShell>
  );
}
