"use client";

import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ProcessIcons } from "@/components/icons/ProcessIcons";
import { HOW_IT_WORKS_STEPS, SERVICE_AREA_IMAGE } from "@/lib/constants";
import { KONTAKT_PATH } from "@/lib/routes";

export function HowItWorks() {
  return (
    <section
      id="ueber-uns"
      className="section-padding bg-background"
      aria-labelledby="how-it-works-heading"
    >
      <div className="mx-auto max-w-[1440px] px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-3 lg:pt-4">
            <ScrollReveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                So einfach geht&apos;s
              </p>
              <h2
                id="how-it-works-heading"
                className="mt-4 font-serif text-3xl leading-tight text-text-primary md:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
              >
                In 3 einfachen Schritten zu sauberer Wäsche
              </h2>
              <div className="mt-8">
                <Button href={KONTAKT_PATH} size="large" showArrow>
                  Mehr erfahren
                </Button>
              </div>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {HOW_IT_WORKS_STEPS.map((step, index) => (
              <ScrollReveal key={step.step} delay={index * 0.1}>
                <Card className="overflow-hidden">
                  <div className="relative h-44 w-full">
                    <Image
                      src={step.image}
                      alt={step.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover"
                      loading="lazy"
                    />
                    <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-sm font-bold text-primary shadow-card">
                      {step.step}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-text-primary">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                      {step.description}
                    </p>
                  </div>
                </Card>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="lg:col-span-4" delay={0.2}>
            <Card hover={false} className="relative h-full min-h-[480px] overflow-hidden border-0 shadow-floating">
              <Image
                src={SERVICE_AREA_IMAGE}
                alt="arzu Lieferfahrzeug unterwegs"
                fill
                sizes="(max-width: 1024px) 100vw, 400px"
                className="object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm">
                  <ProcessIcons type="location" />
                </div>
                <h3 className="font-serif text-2xl font-medium">
                  Für Sie unterwegs
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/85">
                  Unser Servicegebiet wächst stetig.
                  <br />
                  Wir sind auch in Ihrer Nähe.
                </p>
              </div>
            </Card>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
