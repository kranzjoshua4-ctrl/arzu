"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ServiceIcons } from "@/components/icons/ServiceIcons";
import type { BUSINESS_INDUSTRIES } from "@/lib/constants";
import { unternehmenBranchePath } from "@/lib/routes";

type Industry = (typeof BUSINESS_INDUSTRIES)[number];

interface IndustryListItemProps {
  industry: Industry;
  isActive: boolean;
  onSelect: () => void;
  index: number;
}

export function IndustryListItem({
  industry,
  isActive,
  onSelect,
  index,
}: IndustryListItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: "easeOut" }}
      className="lg:flex-1"
    >
      <Link
        href={unternehmenBranchePath(industry.slug)}
        onMouseEnter={onSelect}
        onFocus={onSelect}
        aria-current={isActive ? "true" : undefined}
        className={`relative flex min-h-[76px] w-full items-center gap-3 rounded-[16px] border px-4 text-left transition-all duration-300 md:px-5 lg:h-full lg:min-h-[72px] lg:gap-4 lg:px-5 ${
          isActive
            ? "border-secondary/30 bg-white shadow-[0_12px_40px_rgba(0,0,0,0.06)]"
            : "border-border/80 bg-white/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:border-border hover:bg-white hover:shadow-[0_8px_30px_rgba(0,0,0,0.05)]"
        }`}
      >
        {isActive && (
          <motion.span
            layoutId="industry-accent"
            className="absolute bottom-3 left-0 top-3 w-[3px] rounded-full bg-secondary"
            transition={{ duration: 0.45, ease: "easeOut" }}
          />
        )}

        <span
          className={`w-7 shrink-0 text-sm font-bold ${
            isActive ? "text-secondary" : "text-text-secondary/50"
          }`}
        >
          {industry.number}
        </span>

        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
            isActive ? "bg-primary/[0.08]" : "bg-background"
          }`}
        >
          <ServiceIcons type={industry.icon} />
        </span>

        <span
          className={`min-w-0 flex-1 text-sm font-bold ${
            isActive ? "text-text-primary" : "text-text-secondary"
          }`}
        >
          {industry.title}
        </span>

        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
            isActive ? "bg-primary text-white" : "bg-background text-text-secondary"
          }`}
        >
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
  );
}
