"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { IndustryShowcaseCard } from "./IndustryShowcaseCard";
import { IndustryListItem } from "./IndustryListItem";
import { IndustryGridCard } from "./IndustryGridCard";
import { BUSINESS_INDUSTRIES } from "@/lib/constants";
import { ROUTES } from "@/lib/routes";

export function BusinessShowcaseSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndustry = BUSINESS_INDUSTRIES[activeIndex];

  return (
    <section
      id="branchen"
      className="bg-[#F8F8F6] pt-[100px] lg:pt-[96px]"
      aria-labelledby="business-page-heading"
    >
      <div className="mx-auto max-w-[1440px] px-8 pb-16 pt-12 lg:pb-20 lg:pt-16">
        <motion.div
          className="mx-auto max-w-[900px] text-center"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
            Für Unternehmen
          </p>
          <h1
            id="business-page-heading"
            className="mt-4 font-serif text-3xl leading-tight text-text-primary md:text-5xl lg:text-[3.25rem] lg:leading-[1.12]"
          >
            Wäsche-Service für moderne Unternehmen.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-text-secondary md:text-lg">
            Von Boutique-Hotels bis Pflegeeinrichtungen – wir übernehmen die
            professionelle Versorgung Ihrer Textilien.
          </p>
          <div className="mt-8 flex justify-center">
            <Button href={ROUTES.unternehmenKontakt} size="large" showArrow>
              Angebot anfragen
            </Button>
          </div>
        </motion.div>

        <motion.div
          className="mt-16 grid grid-cols-1 gap-6 lg:mt-20 lg:min-h-[640px] lg:grid-cols-12 lg:items-stretch lg:gap-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
        >
          <div className="lg:col-span-7 lg:flex lg:h-full">
            <IndustryShowcaseCard industry={activeIndustry} />
          </div>

          <div className="flex flex-col gap-2.5 lg:col-span-5 lg:h-full lg:gap-2">
            {BUSINESS_INDUSTRIES.map((industry, index) => (
              <IndustryListItem
                key={industry.number}
                industry={industry}
                isActive={activeIndex === index}
                onSelect={() => setActiveIndex(index)}
                index={index}
              />
            ))}
          </div>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-6">
          {BUSINESS_INDUSTRIES.map((industry, index) => (
            <IndustryGridCard
              key={industry.number}
              industry={industry}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
