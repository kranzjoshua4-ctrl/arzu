"use client";

import Image from "next/image";
import { Fragment } from "react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { PROCESS_STEPS } from "@/lib/constants";

function ProcessArrow({ direction }: { direction: "right" | "down" }) {
  return (
    <div
      className="relative flex h-11 w-11 items-center justify-center transition-transform duration-300 group-hover/process:scale-[1.03]"
      aria-hidden="true"
    >
      <span className="absolute inset-0 rounded-full bg-gradient-to-br from-secondary via-secondary/80 to-accent shadow-[0_4px_14px_rgba(84,200,232,0.3)] transition-shadow duration-300 group-hover/process:shadow-[0_5px_16px_rgba(84,200,232,0.38)]" />
      <span className="absolute inset-[3px] rounded-full bg-white" />
      <svg
        className={`relative h-[18px] w-[18px] text-primary ${direction === "down" ? "rotate-90" : ""}`}
        viewBox="0 0 20 20"
        fill="none"
      >
        <path
          d="M7.5 5l5 5-5 5"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function ProcessBar({ expressPanelOpen = false }: { expressPanelOpen?: boolean }) {
  return (
    <section
      className={`relative z-20 px-8 pb-16 transition-[margin] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] lg:pb-24 ${
        expressPanelOpen ? "mt-4 lg:mt-8" : "-mt-8 lg:-mt-16"
      }`}
    >
      <ScrollReveal>
        <div className="group/process mx-auto max-w-[1440px] rounded-[32px] border border-border/50 bg-white shadow-[0_20px_60px_rgba(0,72,118,0.08)] transition-shadow duration-300 hover:shadow-[0_22px_64px_rgba(0,72,118,0.1)]">
          <div className="flex flex-col px-2 py-2 lg:flex-row lg:items-stretch lg:px-3 lg:py-3">
            {PROCESS_STEPS.map((step, index) => (
              <Fragment key={step.title}>
                <div className="relative flex flex-1 items-center gap-5 rounded-[24px] px-5 py-7 transition-colors duration-300 hover:bg-primary-50/35 sm:px-6 lg:gap-6 lg:px-7 lg:py-8 xl:px-8">
                  <div className="relative h-[68px] w-[68px] shrink-0 overflow-hidden rounded-full bg-primary-50 lg:h-[72px] lg:w-[72px]">
                    <Image
                      src={step.iconImage}
                      alt=""
                      fill
                      sizes="72px"
                      className="object-cover"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-text-primary lg:text-[1.05rem]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                      {step.description}
                    </p>
                  </div>
                </div>

                {index < PROCESS_STEPS.length - 1 && (
                  <>
                    <div className="flex items-center justify-center gap-2 py-1 lg:hidden">
                      <div className="h-px w-10 bg-gradient-to-r from-transparent via-border to-border/80" />
                      <ProcessArrow direction="down" />
                      <div className="h-px w-10 bg-gradient-to-l from-transparent via-border to-border/80" />
                    </div>

                    <div className="relative hidden w-14 shrink-0 items-center justify-center lg:flex">
                      <div className="absolute inset-y-5 left-1/2 w-px -translate-x-1/2 bg-border/70" />
                      <ProcessArrow direction="right" />
                    </div>
                  </>
                )}
              </Fragment>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
