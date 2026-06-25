"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ServiceIcons } from "@/components/icons/ServiceIcons";
import { SERVICE_SHOWCASE, type ServiceShowcase } from "@/lib/constants";
import { KONTAKT_PATH } from "@/lib/routes";

function ChevronIcon({ direction }: { direction: "right" | "down" }) {
  return (
    <svg
      className={`h-4 w-4 shrink-0 ${direction === "down" ? "rotate-0" : ""}`}
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={direction === "right" ? "M7.5 4.5 12 9l-4.5 4.5" : "M4.5 7.5 9 12l4.5-4.5"}
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ServiceSidebarItem({
  service,
  isActive,
  onSelect,
}: {
  service: ServiceShowcase;
  isActive: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex w-full items-center gap-3 rounded-2xl px-3 py-3.5 text-left transition-all duration-200 md:gap-4 md:px-4 ${
        isActive
          ? "bg-primary-50/80"
          : "hover:bg-background"
      }`}
    >
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold md:h-10 md:w-10 ${
          isActive
            ? "bg-primary text-white"
            : "bg-primary-50 text-text-secondary"
        }`}
      >
        {service.number}
      </span>

      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl md:h-10 md:w-10 ${
          isActive ? "text-primary" : "text-text-secondary/60"
        }`}
      >
        <ServiceIcons type={service.icon} className="h-6 w-6 text-current md:h-7 md:w-7" />
      </span>

      <span
        className={`min-w-0 flex-1 text-sm font-semibold leading-snug md:text-[0.95rem] ${
          isActive ? "text-primary" : "text-text-primary"
        }`}
      >
        {service.title}
      </span>

      <span className={isActive ? "text-primary" : "text-text-secondary/40"}>
        <ChevronIcon direction={isActive ? "right" : "down"} />
      </span>
    </button>
  );
}

function ServiceDetailPanel({
  service,
  onClose,
}: {
  service: ServiceShowcase;
  onClose: () => void;
}) {
  return (
    <motion.div
      key={service.slug}
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -8 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="flex h-full flex-col"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-secondary">
            {service.category}
          </p>
          <h3 className="mt-2 font-serif text-2xl font-bold leading-tight text-text-primary md:text-3xl">
            {service.title}
          </h3>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-secondary md:text-base">
            {service.description}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border/80 text-text-secondary transition-colors hover:bg-background hover:text-text-primary lg:hidden"
          aria-label="Detailansicht schließen"
        >
          <svg width="14" height="14" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path
              d="M5 5l8 8M13 5l-8 8"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      <ul className="mt-6 grid grid-cols-3 gap-x-3 md:gap-x-5">
        {service.features.slice(0, 3).map((feature) => (
          <li key={feature} className="flex min-w-0 items-center gap-1.5 whitespace-nowrap text-xs text-text-primary md:gap-2 md:text-sm">
            <svg className="h-4 w-4 shrink-0 text-accent" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M3 8l3.5 3.5L13 5"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {feature}
          </li>
        ))}
      </ul>

      <div className="relative mt-8 min-h-[280px] flex-1 overflow-hidden rounded-3xl md:min-h-[360px] lg:min-h-[380px]">
        {service.image ? (
          <Image
            src={service.image}
            alt={service.title}
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-primary-100 via-primary-50 to-secondary-50" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/50 via-transparent to-transparent" />
        <div className="absolute bottom-5 left-5 md:bottom-6 md:left-6">
          <Link
            href={`${KONTAKT_PATH}?leistung=${service.slug}`}
            className="inline-flex items-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-primary shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-colors hover:bg-primary-50"
          >
            Mehr erfahren
            <span className="ml-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white">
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
        </div>
      </div>
    </motion.div>
  );
}

export function ServicesShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false);
  const activeService = SERVICE_SHOWCASE[activeIndex];

  function selectService(index: number) {
    setActiveIndex(index);
    setMobileDetailOpen(true);
  }

  return (
    <div className="overflow-hidden rounded-[32px] border border-border/50 bg-white shadow-[0_20px_60px_rgba(0,72,118,0.07)]">
      <div className="flex flex-col lg:min-h-[680px] lg:flex-row">
        <aside className="border-b border-border/60 p-4 md:p-5 lg:w-[42%] lg:border-b-0 lg:border-r lg:p-6">
          <nav className="flex flex-col gap-1 lg:pt-3" aria-label="Leistungen">
            {SERVICE_SHOWCASE.map((service, index) => (
              <ServiceSidebarItem
                key={service.slug}
                service={service}
                isActive={activeIndex === index}
                onSelect={() => selectService(index)}
              />
            ))}
          </nav>
        </aside>

        <div
          className={`relative flex-1 overflow-hidden bg-white p-6 md:p-8 lg:p-10 ${
            mobileDetailOpen ? "block" : "hidden lg:block"
          }`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_65%_at_0%_0%,rgba(230,242,247,0.95)_0%,rgba(221,243,249,0.45)_38%,rgba(255,255,255,0)_68%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_100%_0%,rgba(84,200,232,0.08)_0%,transparent_55%)]"
          />
          <div className="relative z-10">
          <AnimatePresence mode="wait">
            <ServiceDetailPanel
              service={activeService}
              onClose={() => setMobileDetailOpen(false)}
            />
          </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
