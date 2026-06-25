"use client";

import { type RefObject } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import {
  ExpressWashButton,
  ExpressWashMobilePanel,
  ExpressWashSidePanel,
  type ExpressWashState,
} from "@/components/sections/ExpressWashMenu";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { CUSTOMER_AVATARS, HERO_IMAGE } from "@/lib/constants";
import { KONTAKT_PATH } from "@/lib/routes";

type HeroProps = {
  express: ExpressWashState;
  expressRef: RefObject<HTMLDivElement | null>;
};

export function Hero({ express, expressRef }: HeroProps) {
  return (
    <section
      id="startseite"
      className={`relative pb-8 transition-[min-height] duration-[350ms] ease-out lg:pb-0 ${
        express.open ? "lg:min-h-0" : "lg:min-h-[680px]"
      }`}
      aria-labelledby="hero-heading"
    >
      <motion.div
        className="pointer-events-none absolute inset-0 right-0 hidden lg:left-[23vw] lg:block xl:left-[21vw]"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -inset-[12%]">
            <Image
              src={HERO_IMAGE}
              alt=""
              fill
              priority
              sizes="82vw"
              className="object-cover object-[22%_center]"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-background from-[12%] via-background/10 via-[28%] to-transparent" />
        </div>
      </motion.div>

      <div
        ref={expressRef}
        className="relative z-10 mx-auto max-w-[1440px] px-8 pt-[132px] lg:grid lg:grid-cols-[minmax(0,520px)_1fr] lg:items-start lg:gap-x-10 lg:pt-[144px] lg:pb-16 xl:gap-x-14"
      >
        <div className="z-10 max-w-[520px]">
          <ScrollReveal delay={0.1}>
            <h1
              id="hero-heading"
              className="font-sans text-[clamp(2.35rem,4.8vw,4rem)] font-bold leading-[1.06] tracking-[-0.02em] text-text-primary"
            >
              <span className="block whitespace-nowrap">Wäsche nach</span>
              <span className="text-gradient-wunsch">Wunsch.</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="mt-6 max-w-[520px] text-base leading-relaxed text-text-secondary md:text-lg">
              Premium Wäscheservice mit Abholung und Lieferung. Wir kümmern uns
              um Ihre Wäsche – hygienisch, nachhaltig und mit persönlichem
              Service, den Sie verdienen.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div className="mt-8 flex items-stretch gap-3">
              <Button
                href={KONTAKT_PATH}
                size="large"
                className="!h-12 shrink-0 justify-center gap-2 !px-5 text-sm"
              >
                <svg
                  className="h-4 w-4 shrink-0 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 8.5 12 4l8 4.5v8L12 21l-8-4.5v-8z"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 12v9M12 12 4 8.5M12 12l8-4.5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="whitespace-nowrap">Abholung anfragen</span>
              </Button>
              <ExpressWashButton
                open={express.open}
                onToggle={express.toggle}
                totalItems={express.totalItems}
              />
            </div>
            <ExpressWashMobilePanel {...express} />
          </ScrollReveal>

          <ScrollReveal delay={0.4}>
            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-3">
                {CUSTOMER_AVATARS.map((avatar, index) => (
                  <div
                    key={avatar}
                    className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-white shadow-sm"
                    style={{ zIndex: CUSTOMER_AVATARS.length - index }}
                  >
                    <Image
                      src={avatar}
                      alt=""
                      fill
                      sizes="40px"
                      className="object-cover"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
              <p className="text-sm font-medium text-text-primary">
                <span className="font-semibold">1.000+</span>{" "}
                <span className="text-text-secondary">zufriedene Kunden</span>
              </p>
            </div>
          </ScrollReveal>
        </div>

        <motion.div
          layout
          className="hidden w-full justify-self-start lg:block lg:max-w-[500px] lg:pt-2 lg:pl-20 xl:max-w-[520px] xl:pl-24"
        >
          <ExpressWashSidePanel {...express} />
        </motion.div>

        <motion.div
          className="relative mt-10 h-[320px] sm:h-[420px] lg:hidden"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-0 overflow-hidden rounded-3xl">
            <div className="absolute -inset-[10%]">
              <Image
                src={HERO_IMAGE}
                alt="Sauber gefaltete Handtücher und Bettwäsche"
                fill
                priority
                sizes="100vw"
                className="object-cover object-[22%_center]"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-background/40 via-background/10 to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
