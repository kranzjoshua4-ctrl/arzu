"use client";

import { Card } from "@/components/ui/Card";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ProcessIcons } from "@/components/icons/ProcessIcons";
import { BENEFITS } from "@/lib/constants";

export function Benefits() {
  return (
    <section
      id="vorteile"
      className="section-padding bg-white"
      aria-labelledby="benefits-heading"
    >
      <div className="mx-auto max-w-[1440px] px-8">
        <ScrollReveal>
          <div className="mb-12 text-center">
            <h2 id="benefits-heading" className="sr-only">
              Unsere Vorteile
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((benefit, index) => (
            <ScrollReveal key={benefit.title} delay={index * 0.08}>
              <Card className="h-full p-8">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-accent/30 bg-accent/5">
                  <ProcessIcons type={benefit.icon} />
                </div>
                <h3 className="text-lg font-semibold text-text-primary">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {benefit.description}
                </p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
