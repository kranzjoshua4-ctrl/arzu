"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { FaqAccordionItem } from "@/components/sections/FaqAccordionItem";
import { Button } from "@/components/ui/Button";
import { CONTACT_INFO, FAQ_ITEMS } from "@/lib/constants";
import { KONTAKT_PATH } from "@/lib/routes";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function handleToggle(index: number) {
    setOpenIndex((current) => (current === index ? null : index));
  }

  return (
    <section
      id="faq"
      className="section-padding bg-background"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
              FAQ
            </p>
            <h2
              id="faq-heading"
              className="mt-4 font-serif text-3xl leading-tight text-text-primary md:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
            >
              Häufige{" "}
              <span className="text-secondary">Fragen.</span>
              <br />
              Einfach beantwortet.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-text-secondary md:text-lg">
              Alles Wichtige rund um Abholung, Reinigung, Lieferung und unsere
              Services.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08} className="mt-14 md:mt-16">
          <div className="mx-auto flex max-w-3xl flex-col gap-4">
            {FAQ_ITEMS.map((item, index) => (
              <FaqAccordionItem
                key={item.question}
                index={index}
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === index}
                onToggle={() => handleToggle(index)}
              />
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.14} className="mt-14 md:mt-16">
          <div className="overflow-hidden rounded-[32px] bg-gradient-to-br from-[#0B3556] via-[#004876] to-[#0B3556] p-8 shadow-[0_24px_80px_rgba(11,53,86,0.22)] md:p-10 lg:p-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-14">
              <div>
                <h3 className="font-serif text-2xl text-white md:text-3xl">
                  Noch Fragen?
                </h3>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/75 md:text-base">
                  Unser Team berät Sie gerne persönlich.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Button href={KONTAKT_PATH} variant="inverse" size="large">
                    Kontakt aufnehmen
                  </Button>
                  <Button
                    href={KONTAKT_PATH}
                    variant="outline"
                    size="large"
                    className="border-white/25 bg-white/10 text-white hover:border-white/40 hover:bg-white/20 hover:text-white"
                  >
                    Abholung anfragen
                  </Button>
                </div>
              </div>

              <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm sm:flex-row sm:gap-8 lg:flex-col lg:gap-5">
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`}
                  className="group flex items-start gap-4 transition-opacity hover:opacity-90"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-secondary ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-105">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M6.5 4h3l1.5 5-2 1.5a11 11 0 005 5L15.5 13.5 20.5 15v3a2 2 0 01-2 2A15.5 15.5 0 014 7.5a2 2 0 012-2z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-white/50">
                      Telefon
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-white">
                      {CONTACT_INFO.phone}
                    </span>
                  </span>
                </a>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="group flex items-start gap-4 transition-opacity hover:opacity-90"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-secondary ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-105">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <rect x="3" y="6" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M3 8l9 6 9-6" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-white/50">
                      E-Mail
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-white">
                      {CONTACT_INFO.email}
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
