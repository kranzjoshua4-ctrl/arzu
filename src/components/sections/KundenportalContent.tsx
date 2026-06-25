"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { KONTAKT_PATH, ROUTES } from "@/lib/routes";

const inputClassName =
  "w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm text-text-primary outline-none transition-colors placeholder:text-text-secondary/60 focus:border-secondary focus:ring-2 focus:ring-secondary/20";

export function KundenportalContent() {
  return (
    <section
      className="bg-background pt-[100px] lg:pt-[96px]"
      aria-labelledby="kundenportal-heading"
    >
      <div className="mx-auto max-w-[1440px] px-8 pb-20 pt-12 lg:pb-28 lg:pt-16">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          <ScrollReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
              Kundenportal
            </p>
            <h1
              id="kundenportal-heading"
              className="mt-4 font-serif text-3xl leading-tight text-text-primary md:text-4xl"
            >
              Ihre Wäsche. Immer im Blick.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-text-secondary">
              Im arzu Kundenportal verwalten Sie Abholungen, verfolgen Aufträge
              und behalten Ihre Textilien bequem im Überblick.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-text-secondary">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                Auftragsstatus in Echtzeit
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                Abholtermine planen
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                Rechnungen & Historie einsehen
              </li>
            </ul>
            <p className="mt-8 text-sm text-text-secondary">
              Noch kein Zugang?{" "}
              <Link href={KONTAKT_PATH} className="font-medium text-primary hover:underline">
                Kontakt aufnehmen
              </Link>
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="rounded-3xl border border-border/60 bg-white p-8 shadow-card md:p-10">
              <h2 className="text-lg font-semibold text-text-primary">Anmelden</h2>
              <p className="mt-2 text-sm text-text-secondary">
                Melden Sie sich mit Ihren Zugangsdaten an.
              </p>
              <form
                className="mt-6 space-y-5"
                onSubmit={(e) => {
                  e.preventDefault();
                }}
              >
                <div>
                  <label htmlFor="portal-email" className="mb-2 block text-sm font-medium text-text-primary">
                    E-Mail
                  </label>
                  <input
                    id="portal-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className={inputClassName}
                    placeholder="name@beispiel.de"
                  />
                </div>
                <div>
                  <label htmlFor="portal-password" className="mb-2 block text-sm font-medium text-text-primary">
                    Passwort
                  </label>
                  <input
                    id="portal-password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    className={inputClassName}
                    placeholder="••••••••"
                  />
                </div>
                <Button type="submit" size="large" className="w-full">
                  Zum Portal
                </Button>
              </form>
              <p className="mt-5 text-center text-xs text-text-secondary">
                Passwort vergessen?{" "}
                <Link href={KONTAKT_PATH} className="font-medium text-primary hover:underline">
                  Support kontaktieren
                </Link>
              </p>
            </div>
          </ScrollReveal>
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-xs text-text-secondary">
          <Link href={ROUTES.home} className="hover:text-primary hover:underline">
            ← Zurück zur Startseite
          </Link>
        </p>
      </div>
    </section>
  );
}
