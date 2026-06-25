"use client";

import { Button } from "@/components/ui/Button";
import { KONTAKT_PATH } from "@/lib/routes";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function ContactCTA() {
  return (
    <section
      className="section-padding bg-background"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-[1440px] px-8">
        <ScrollReveal>
          <div className="rounded-3xl bg-primary px-8 py-16 text-center text-white shadow-floating md:px-16">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
              Jetzt starten
            </p>
            <h2
              id="contact-heading"
              className="mt-4 font-serif text-3xl md:text-4xl"
            >
              Bereit für Wäsche nach Wunsch?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/80 md:text-base">
              Fordern Sie jetzt Ihre kostenlose Abholung an. Wir melden uns
              innerhalb von 24 Stunden bei Ihnen.
            </p>
            <div className="mt-8 flex justify-center">
              <Button
                href={KONTAKT_PATH}
                variant="inverse"
                size="large"
                showArrow
              >
                Abholung anfragen
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
