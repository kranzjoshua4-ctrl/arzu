"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { FaqAccordionItem } from "@/components/sections/FaqAccordionItem";
import { Button } from "@/components/ui/Button";
import {
  BUSINESS_FAQ_ADVISORY_POINTS,
  BUSINESS_FAQ_ITEMS,
  BUSINESS_FAQ_USPS,
} from "@/lib/constants";
import { KONTAKT_PATH, ROUTES } from "@/lib/routes";

function HeadsetIcon() {
  return (
    <svg className="h-7 w-7 text-secondary" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 12a8 8 0 0116 0v5a2 2 0 01-2 2h-1v-5h4M4 17h1a2 2 0 002-2v-2H4v4zM20 17h-1a2 2 0 01-2-2v-2h3v4z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BusinessFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function handleToggle(index: number) {
    setOpenIndex((current) => (current === index ? null : index));
  }

  return (
    <section
      id="faq-unternehmen"
      className="section-padding bg-background"
      aria-labelledby="business-faq-heading"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
              FAQ für Unternehmen
            </p>
            <h2
              id="business-faq-heading"
              className="mt-4 font-serif text-3xl leading-tight text-text-primary md:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
            >
              Häufige Fragen von
              <br />
              <span className="text-secondary">Geschäftskunden.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-text-secondary md:text-lg">
              Alles Wichtige rund um Zusammenarbeit, Abholung, Lieferzeiten und
              individuelle Lösungen für Unternehmen.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-12 xl:gap-16">
          <ScrollReveal delay={0.06} className="lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-[28px] border border-border/50 bg-white p-8 shadow-[0_16px_48px_rgba(11,53,86,0.08)] transition-shadow duration-300 hover:shadow-[0_20px_56px_rgba(11,53,86,0.11)] md:p-9">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary-50 ring-1 ring-secondary/15">
                <HeadsetIcon />
              </div>
              <h3 className="mt-6 font-serif text-2xl text-text-primary">
                Persönliche Beratung
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary md:text-base">
                Jedes Unternehmen hat individuelle Anforderungen. Unser Team berät
                Sie gerne persönlich.
              </p>
              <ul className="mt-6 space-y-3">
                {BUSINESS_FAQ_ADVISORY_POINTS.map((point) => (
                  <li key={point} className="flex items-center gap-3 text-sm text-text-primary">
                    <svg
                      className="h-4 w-4 shrink-0 text-accent"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 8l3.5 3.5L13 5"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button href={ROUTES.unternehmenKontakt} size="large" showArrow className="w-full sm:w-auto">
                  Angebot anfragen
                </Button>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="flex flex-col gap-4">
              {BUSINESS_FAQ_ITEMS.map((item, index) => (
                <FaqAccordionItem
                  key={item.question}
                  idPrefix="business-faq"
                  index={index}
                  question={item.question}
                  answer={item.answer}
                  isOpen={openIndex === index}
                  onToggle={() => handleToggle(index)}
                />
              ))}
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.14} className="mt-14 md:mt-16">
          <div className="overflow-hidden rounded-[32px] bg-gradient-to-br from-[#0B3556] via-[#004876] to-[#0B3556] p-8 shadow-[0_24px_80px_rgba(11,53,86,0.22)] md:p-10 lg:p-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-14">
              <div>
                <h3 className="font-serif text-2xl text-white md:text-3xl lg:text-[2rem] lg:leading-tight">
                  Bereit für eine zuverlässige Textilversorgung?
                </h3>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 md:text-base">
                  Fordern Sie jetzt Ihr individuelles Angebot an und lassen Sie
                  sich unverbindlich beraten.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Button href={ROUTES.unternehmenKontakt} variant="inverse" size="large">
                    Angebot anfragen
                  </Button>
                  <Button
                    href={KONTAKT_PATH}
                    variant="outline"
                    size="large"
                    className="border-white/25 bg-white/10 text-white hover:border-white/40 hover:bg-white/20 hover:text-white"
                  >
                    Kontakt aufnehmen
                  </Button>
                </div>
              </div>

              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:gap-3.5">
                {BUSINESS_FAQ_USPS.map((usp) => (
                  <li
                    key={usp}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/90 backdrop-blur-sm"
                  >
                    <svg
                      className="h-4 w-4 shrink-0 text-secondary"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 8l3.5 3.5L13 5"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {usp}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
