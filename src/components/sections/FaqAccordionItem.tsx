"use client";

import { AnimatePresence, motion } from "framer-motion";

function PlusIcon({ open }: { open: boolean }) {
  return (
    <motion.svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      animate={{ rotate: open ? 45 : 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <path
        d="M9 4.5v9M4.5 9h9"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </motion.svg>
  );
}

export function FaqAccordionItem({
  question,
  answer,
  isOpen,
  onToggle,
  index,
  idPrefix = "faq",
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
  idPrefix?: string;
}) {
  const panelId = `${idPrefix}-panel-${index}`;
  const buttonId = `${idPrefix}-button-${index}`;

  return (
    <motion.div
      layout
      className={`overflow-hidden rounded-3xl border border-transparent shadow-[0_8px_32px_rgba(11,53,86,0.06)] transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_48px_rgba(11,53,86,0.1)] ${
        isOpen ? "bg-[#F6FBFF]" : "bg-white"
      }`}
    >
      <button
        id={buttonId}
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="flex min-h-[84px] w-full items-center gap-4 px-5 py-4 text-left sm:px-6 md:px-7"
      >
        <span className="min-w-0 flex-1 text-base font-semibold leading-snug text-text-primary md:text-[1.05rem]">
          {question}
        </span>
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
            isOpen
              ? "border-secondary/30 bg-secondary/15 text-primary"
              : "border-border/70 bg-white text-text-secondary"
          }`}
        >
          <PlusIcon open={isOpen} />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-6 text-sm leading-relaxed text-text-secondary sm:px-6 md:px-7 md:text-base">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
