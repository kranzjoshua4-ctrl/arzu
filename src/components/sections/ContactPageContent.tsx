"use client";

import { type ReactNode, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { CONTACT_INFO, SERVICE_TRUST_BADGES } from "@/lib/constants";

const SERVICE_OPTIONS = [
  { value: "waescheservice", label: "Wäscheservice" },
  { value: "textilreinigung", label: "Textilreinigung" },
  { value: "express", label: "Expresswäsche" },
  { value: "aenderungsschneiderei", label: "Änderungsschneiderei" },
  { value: "teppichreinigung", label: "Teppichreinigung" },
  { value: "unternehmen", label: "Für Unternehmen" },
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

export function ContactPageContent() {
  const searchParams = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const [serviceType, setServiceType] = useState("waescheservice");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const typ = searchParams.get("typ");
    if (typ === "unternehmen") {
      setServiceType("unternehmen");
    }
    if (typ === "express") {
      setServiceType("express");
    }
    const artikel = searchParams.get("artikel");
    if (artikel) {
      setMessage(
        typ === "express"
          ? artikel
          : `Expresswäsche – gewünschte Artikel:\n${artikel}`,
      );
    }
  }, [searchParams]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <section className="bg-background pt-[100px] lg:pt-[96px]" aria-labelledby="contact-page-heading">
        <div className="mx-auto max-w-[1440px] px-8 pb-16 pt-12 lg:pb-24 lg:pt-16">
          <ScrollReveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                Kontakt & Abholung
              </p>
              <h1
                id="contact-page-heading"
                className="mt-4 font-sans text-3xl font-bold tracking-tight text-text-primary md:text-5xl"
              >
                Abholung anfragen
              </h1>
              <p className="mt-5 text-base leading-relaxed text-text-secondary md:text-lg">
                Fülle das Formular aus – wir melden uns innerhalb von 24 Stunden
                bei dir und vereinbaren einen passenden Abholtermin.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-12">
            <ScrollReveal className="lg:col-span-3">
              <div className="rounded-3xl border border-[#F1F1F1] bg-white p-8 shadow-card md:p-10">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-12 text-center"
                  >
                    <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                      <svg className="h-8 w-8 text-accent" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M5 12l5 5L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <h2 className="font-serif text-2xl text-text-primary">
                      Anfrage erfolgreich gesendet
                    </h2>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-text-secondary">
                      Vielen Dank! Unser Team meldet sich schnellstmöglich bei dir,
                      um deinen Abholtermin zu bestätigen.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <FieldLabel htmlFor="name" required>
                          Name
                        </FieldLabel>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          className={inputClassName}
                          placeholder="Max Mustermann"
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
                        placeholder="name@beispiel.de"
                      />
                    </div>

                    <div>
                      <FieldLabel htmlFor="address" required>
                        Abholadresse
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
                        <FieldLabel htmlFor="date">Wunschtermin</FieldLabel>
                        <input
                          id="date"
                          name="date"
                          type="date"
                          className={inputClassName}
                        />
                      </div>
                      <div>
                        <FieldLabel htmlFor="service">Leistung</FieldLabel>
                        <select
                          id="service"
                          name="service"
                          value={serviceType}
                          onChange={(e) => setServiceType(e.target.value)}
                          className={inputClassName}
                        >
                          {SERVICE_OPTIONS.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <FieldLabel htmlFor="message">Nachricht</FieldLabel>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className={`${inputClassName} resize-none`}
                        placeholder="Besondere Wünsche, Menge der Wäsche, Hinweise zur Abholung …"
                      />
                    </div>

                    <Button type="submit" size="large" showArrow className="w-full sm:w-auto">
                      Abholung anfragen
                    </Button>
                  </form>
                )}
              </div>
            </ScrollReveal>

            <ScrollReveal className="lg:col-span-2" delay={0.1}>
              <div className="space-y-6">
                <div className="rounded-3xl border border-[#F1F1F1] bg-white p-8 shadow-card">
                  <h2 className="font-serif text-xl text-text-primary">
                    Direkter Kontakt
                  </h2>
                  <ul className="mt-6 space-y-4 text-sm">
                    <li>
                      <p className="font-medium text-text-primary">Telefon</p>
                      <a href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`} className="text-text-secondary hover:text-primary">
                        {CONTACT_INFO.phone}
                      </a>
                    </li>
                    <li>
                      <p className="font-medium text-text-primary">E-Mail</p>
                      <a href={`mailto:${CONTACT_INFO.email}`} className="text-text-secondary hover:text-primary">
                        {CONTACT_INFO.email}
                      </a>
                    </li>
                    <li>
                      <p className="font-medium text-text-primary">Öffnungszeiten</p>
                      <p className="text-text-secondary">{CONTACT_INFO.hours}</p>
                    </li>
                    <li>
                      <p className="font-medium text-text-primary">Adresse</p>
                      <p className="text-text-secondary">{CONTACT_INFO.address}</p>
                    </li>
                  </ul>
                </div>

                <div className="rounded-3xl bg-primary p-8 text-white shadow-floating">
                  <h2 className="font-serif text-xl">Warum arzu?</h2>
                  <ul className="mt-4 space-y-3">
                    {SERVICE_TRUST_BADGES.map((badge) => (
                      <li key={badge} className="flex items-center gap-2 text-sm text-white/90">
                        <svg className="h-4 w-4 shrink-0 text-accent" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <path d="M3 8l3.5 3.5L13 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {badge}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
