"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { BUSINESS_INDUSTRIES } from "@/lib/constants";
import { unternehmenBranchePath } from "@/lib/routes";

type Industry = (typeof BUSINESS_INDUSTRIES)[number];

interface IndustryGridCardProps {
  industry: Industry;
  index: number;
}

export function IndustryGridCard({ industry, index }: IndustryGridCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className="h-full"
    >
      <Link
        href={unternehmenBranchePath(industry.slug)}
        className="group relative flex h-full flex-col overflow-visible rounded-3xl border border-border/50 bg-white shadow-[0_8px_30px_rgba(0,72,118,0.05)] transition-shadow duration-300 hover:shadow-[0_16px_48px_rgba(0,72,118,0.09)]"
      >
        <div className="relative shrink-0">
          <div className="relative aspect-[4/3] overflow-hidden rounded-t-3xl">
            <Image
              src={industry.image}
              alt={industry.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </div>
          <div className="absolute bottom-0 left-5 z-30 h-[52px] w-[52px] translate-y-1/2 overflow-hidden rounded-full bg-white shadow-[0_4px_16px_rgba(0,72,118,0.12)] md:h-14 md:w-14">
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

        <div className="relative z-10 flex flex-1 flex-col rounded-b-3xl bg-white p-6 pt-9 md:p-7 md:pt-10">
          <div className="flex flex-1 items-start justify-between gap-4">
            <div className="min-w-0">
              <h3 className="text-base font-semibold leading-snug text-text-primary md:text-[1.05rem]">
                {industry.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {industry.description}
              </p>
            </div>
            <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-text-secondary/40 transition-colors duration-300 group-hover:bg-primary/[0.06] group-hover:text-primary">
              <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path
                  d="M3.75 9h10.5M9.75 4.5L14.25 9l-4.5 4.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
