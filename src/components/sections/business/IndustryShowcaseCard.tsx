"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import type { BUSINESS_INDUSTRIES } from "@/lib/constants";
import { unternehmenBranchePath } from "@/lib/routes";

type Industry = (typeof BUSINESS_INDUSTRIES)[number];

interface IndustryShowcaseCardProps {
  industry: Industry;
}

export function IndustryShowcaseCard({ industry }: IndustryShowcaseCardProps) {
  return (
    <motion.div
      className="group relative min-h-[380px] w-full overflow-hidden rounded-[32px] bg-neutral-900 shadow-[0_20px_60px_rgba(0,0,0,0.08)] sm:min-h-[460px] lg:h-full lg:min-h-[640px] lg:sticky lg:top-28"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={industry.number}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeInOut" }}
        >
          <Image
            src={industry.image}
            alt={industry.title}
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            priority
          />
        </motion.div>
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-primary/10" />

      <div className="relative flex h-full flex-col justify-end p-7 md:p-8 lg:p-10">
        <div className="relative min-h-[180px] md:min-h-[190px] lg:min-h-[200px]">
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={industry.number}
              className="absolute inset-x-0 bottom-0"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.14, ease: [0.4, 0, 0.2, 1] }}
            >
            <span className="font-serif text-4xl font-bold text-secondary/90 md:text-5xl">
              {industry.number}
            </span>
            <h2 className="mt-2 font-serif text-2xl font-bold leading-tight text-white md:text-3xl lg:text-[2.35rem]">
              {industry.title}
            </h2>
            <p className="mt-3 max-w-md text-sm font-bold leading-relaxed text-white/80">
              {industry.description}
            </p>
            <Link
              href={unternehmenBranchePath(industry.slug)}
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-white transition-opacity hover:opacity-80"
            >
              Mehr erfahren
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm">
                <svg width="14" height="14" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path
                    d="M3.75 9h10.5M9.75 4.5L14.25 9l-4.5 4.5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
