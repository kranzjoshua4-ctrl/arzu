"use client";

import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ProcessIcons } from "@/components/icons/ProcessIcons";
import { ServicesShowcase } from "@/components/sections/ServicesShowcase";
import { SERVICE_BOTTOM_USPS, SERVICE_HIGHLIGHTS } from "@/lib/constants";

export function ServicesSection() {
  return (
    <section
      id="leistungen"
      className="section-padding bg-[#f7f5f3]"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-[1440px] px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
              Unsere Leistungen
            </p>
            <h2
              id="services-heading"
              className="mt-4 font-serif text-3xl leading-tight text-text-primary md:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
            >
              Textilpflege auf höchstem Niveau.
              <br />
              Für jeden{" "}
              <span className="font-[family-name:var(--font-script)] text-4xl font-normal text-secondary md:text-5xl lg:text-[3.25rem]">
                Anspruch.
              </span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-text-secondary md:text-lg">
              Maßgeschneiderte Lösungen für Privat- und Geschäftskunden – von der
              schonenden Textilreinigung bis zum bequemen Abhol- und Lieferservice.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
            {SERVICE_HIGHLIGHTS.map((highlight) => (
              <div key={highlight.title} className="flex flex-col items-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-[0_4px_20px_rgba(0,72,118,0.06)] ring-1 ring-border/60 [&_svg]:text-primary">
                  <ProcessIcons type={highlight.icon} className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-4 text-sm font-bold text-text-primary">
                  {highlight.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                  {highlight.description}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.12}>
          <div className="mt-14">
            <ServicesShowcase />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.16}>
          <div className="mt-8 overflow-hidden rounded-[28px] bg-primary-dark px-6 py-10 md:px-10 md:py-12">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {SERVICE_BOTTOM_USPS.map((usp) => (
                <div key={usp.title} className="flex flex-col items-center text-center sm:items-start sm:text-left lg:items-center lg:text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/10 [&_svg]:text-secondary">
                    <ProcessIcons type={usp.icon} className="h-5 w-5 text-secondary" />
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-white">{usp.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/65">
                    {usp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
