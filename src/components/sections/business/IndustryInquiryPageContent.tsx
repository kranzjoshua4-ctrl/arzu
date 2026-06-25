"use client";

import { type ReactNode, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { CONTACT_INFO } from "@/lib/constants";
import type { BusinessIndustry } from "@/lib/constants";
import { ROUTES } from "@/lib/routes";

const PICKUP_RHYTHM_OPTIONS = [
  { value: "taeglich", label: "Täglich" },
  { value: "woechentlich", label: "Wöchentlich" },
  { value: "zweiwoechentlich", label: "Alle zwei Wochen" },
  { value: "monatlich", label: "Monatlich" },
  { value: "individuell", label: "Individuell / nach Bedarf" },
] as const;

function FieldLabel({
  htmlFor,
  children,
  required,
}: {
  htmlFor: string;
  children: ReactNode;
  required?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-text-primary">
      {children}
      {required && <span className="text-accent"> *</span>}
    </label>
  );
}

const inputClassName =
  "w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm text-text-primary outline-none transition-colors placeholder:text-text-secondary/60 focus:border-secondary focus:ring-2 focus:ring-secondary/20";

interface IndustryInquiryPageContentProps {
  industry: BusinessIndustry;
}

export function IndustryInquiryPageContent({ industry }: IndustryInquiryPageContentProps) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      className="bg-[#F8F8F6] pt-[100px] lg:pt-[96px]"
      aria-labelledby="industry-inquiry-heading"
    >
      <div className="mx-auto max-w-[1440px] px-8 pb-20 pt-12 lg:pb-28 lg:pt-16">
        <ScrollReveal>
          <Link
            href={`${ROUTES.unternehmen}#branchen`}
            className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-primary"
          >
            <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path
                d="M11.25 4.5L6.75 9l4.5 4.5"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Zurück zu allen Branchen
          </Link>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <ScrollReveal className="lg:col-span-5">
            <div className="relative min-h-[320px] overflow-hidden rounded-[32px] shadow-[0_20px_60px_rgba(0,0,0,0.08)] sm:min-h-[420px] lg:sticky lg:top-28 lg:min-h-[520px]">
              <Image
                src={industry.image}
                alt={industry.title}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/50 to-primary/10" />
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
                <span className="font-serif text-4xl font-bold text-secondary/90">
                  {industry.number}
                </span>
                <h1
                  id="industry-inquiry-heading"
                  className="mt-2 font-serif text-2xl font-bold leading-tight text-white md:text-3xl lg:text-4xl"
                >
                  {industry.title}
                </h1>
                <p className="mt-4 text-sm font-bold leading-relaxed text-white/85 md:text-base">
                  {industry.description}
                </p>
              </div>
              <div className="absolute left-6 top-6 h-14 w-14 overflow-hidden rounded-full bg-white shadow-[0_4px_16px_rgba(0,72,118,0.12)]">
                <Image
                  src={industry.cardIcon}
                  alt=""
                  fill
                  sizes="56px"
                  className="object-cover"
                  aria-hidden="true"
                />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal className="lg:col-span-7" delay={0.08}>
            <div className="rounded-3xl border border-border/60 bg-white p-8 shadow-card md:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                Angebot anfragen
              </p>
              <h2 className="mt-3 font-serif text-2xl font-bold text-text-primary md:text-3xl">
                Ihren Bedarf präzisieren
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary md:text-base">
                Teilen Sie uns die Details zu Ihrem Betrieb mit – wir erstellen ein
                individuelles Angebot für{" "}
                <span className="font-semibold text-text-primary">{industry.title}</span>.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-12 text-center"
                >
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                    <svg className="h-8 w-8 text-accent" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M5 12l5 5L19 7"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-text-primary">
                    Anfrage erfolgreich gesendet
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-text-secondary">
                    Vielen Dank! Unser Team meldet sich innerhalb von 24 Stunden mit einem
                    passenden Angebot für {industry.title}.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-6" noValidate>
                  <input type="hidden" name="branche" value={industry.slug} />
                  <input type="hidden" name="service" value="unternehmen" />

                  <div>
                    <FieldLabel htmlFor="branche-display">Branche</FieldLabel>
                    <input
                      id="branche-display"
                      type="text"
                      readOnly
                      value={industry.title}
                      className={`${inputClassName} cursor-default bg-background font-semibold text-text-primary`}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <FieldLabel htmlFor="company" required>
                        Unternehmen
                      </FieldLabel>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        required
                        autoComplete="organization"
                        className={inputClassName}
                        placeholder="Firmenname"
                      />
                    </div>
                    <div>
                      <FieldLabel htmlFor="contact" required>
                        Ansprechpartner
                      </FieldLabel>
                      <input
                        id="contact"
                        name="contact"
                        type="text"
                        required
                        autoComplete="name"
                        className={inputClassName}
                        placeholder="Vor- und Nachname"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <FieldLabel htmlFor="email" required>
                        E-Mail
                      </FieldLabel>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        className={inputClassName}
                        placeholder="name@unternehmen.de"
                      />
                    </div>
                    <div>
                      <FieldLabel htmlFor="phone" required>
                        Telefon
                      </FieldLabel>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        className={inputClassName}
                        placeholder="+49 123 456 789"
                      />
                    </div>
                  </div>

                  <div>
                    <FieldLabel htmlFor="address" required>
                      Standort / Adresse
                    </FieldLabel>
                    <input
                      id="address"
                      name="address"
                      type="text"
                      required
                      autoComplete="street-address"
                      className={inputClassName}
                      placeholder="Straße, PLZ Ort"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <FieldLabel htmlFor="rhythm">Gewünschter Abholrhythmus</FieldLabel>
                      <select id="rhythm" name="rhythm" className={inputClassName} defaultValue="woechentlich">
                        {PICKUP_RHYTHM_OPTIONS.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <FieldLabel htmlFor="volume">Geschätztes Textilvolumen</FieldLabel>
                      <select id="volume" name="volume" className={inputClassName} defaultValue="mittel">
                        <option value="klein">Klein (bis 50 kg / Woche)</option>
                        <option value="mittel">Mittel (50–200 kg / Woche)</option>
                        <option value="gross">Groß (über 200 kg / Woche)</option>
                        <option value="unklar">Noch unklar</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <FieldLabel htmlFor="message">Ihre Anfrage im Detail</FieldLabel>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      className={`${inputClassName} resize-none`}
                      placeholder={industry.inquiryPlaceholder}
                    />
                  </div>

                  <Button type="submit" size="large" showArrow className="w-full sm:w-auto">
                    Angebot anfragen
                  </Button>
                </form>
              )}

              <p className="mt-8 border-t border-border/60 pt-6 text-sm text-text-secondary">
                Lieber direkt?{" "}
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`}
                  className="font-medium text-primary hover:underline"
                >
                  {CONTACT_INFO.phone}
                </a>{" "}
                oder{" "}
                <a href={`mailto:${CONTACT_INFO.email}`} className="font-medium text-primary hover:underline">
                  {CONTACT_INFO.email}
                </a>
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
