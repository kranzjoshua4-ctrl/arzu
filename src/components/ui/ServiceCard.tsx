"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";

export interface ServiceCardProps {
  number: string;
  icon: ReactNode;
  title: string;
  description: string;
}

export function ServiceCard({ number, icon, title, description }: ServiceCardProps) {
  return (
    <motion.article
      className="group relative flex min-h-[260px] h-full flex-col overflow-hidden rounded-[18px] border border-[#F1F1F1] bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,0.04)] transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)]"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <motion.div
        className="absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-secondary to-accent"
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      />

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-secondary/[0.03] via-transparent to-accent/[0.04] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      />

      <div className="relative flex items-start justify-between">
        <motion.div
          className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/[0.06]"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.25 }}
        >
          {icon}
        </motion.div>
        <span className="font-serif text-4xl font-medium leading-none text-primary/[0.08]">
          {number}
        </span>
      </div>

      <div className="relative mt-auto pt-6">
        <h3 className="text-base font-semibold leading-snug text-text-primary lg:text-lg">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
          {description}
        </p>
      </div>
    </motion.article>
  );
}
