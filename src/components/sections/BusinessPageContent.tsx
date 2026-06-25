"use client";

import { Card } from "@/components/ui/Card";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ProcessIcons } from "@/components/icons/ProcessIcons";
import { BusinessFaqSection } from "@/components/sections/business/BusinessFaqSection";
import { BusinessShowcaseSection } from "@/components/sections/business/BusinessShowcaseSection";
import { BUSINESS_BENEFITS, BUSINESS_PROCESS } from "@/lib/constants";

export function BusinessPageContent() {
  return (
    <>
      <BusinessShowcaseSection />

      <section className="section-padding bg-white" aria-labelledby="business-benefits-heading">
        <div className="mx-auto max-w-[1440px] px-8">
          <ScrollReveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Ihre Vorteile
              </p>
              <h2
                id="business-benefits-heading"
                className="mt-4 font-serif text-3xl leading-tight text-text-primary md:text-4xl"
              >
                Warum Unternehmen arzu vertrauen
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BUSINESS_BENEFITS.map((benefit, index) => (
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

      <section className="section-padding bg-[#f7f5f3]" aria-labelledby="business-process-heading">
        <div className="mx-auto max-w-[1440px] px-8">
          <ScrollReveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                So funktioniert&apos;s
              </p>
              <h2
                id="business-process-heading"
                className="mt-4 font-serif text-3xl leading-tight text-text-primary md:text-4xl"
              >
                In vier Schritten zur zuverlässigen Textilpflege
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BUSINESS_PROCESS.map((step, index) => (
              <ScrollReveal key={step.step} delay={index * 0.08}>
                <Card className="h-full p-8">
                  <span className="font-serif text-4xl font-medium leading-none text-primary/[0.12]">
                    {step.step}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-text-primary">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {step.description}
                  </p>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <BusinessFaqSection />
    </>
  );
}
