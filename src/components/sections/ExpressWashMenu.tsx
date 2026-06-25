"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { EXPRESS_WASH_ITEMS } from "@/lib/constants";
import { KONTAKT_PATH } from "@/lib/routes";

type Quantities = Record<string, number>;

export type ExpressWashState = ReturnType<typeof useExpressWash>;

function buildArtikelSummary(quantities: Quantities) {
  return EXPRESS_WASH_ITEMS.filter((item) => (quantities[item.id] ?? 0) > 0)
    .map((item) => `${item.label}: ${quantities[item.id]}`)
    .join("\n");
}

function QuantityStepper({
  value,
  onChange,
}: {
  value: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        onClick={() => onChange(Math.max(0, value - 1))}
        disabled={value === 0}
        className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-white text-text-primary transition-colors hover:border-secondary/40 hover:bg-primary-50 disabled:cursor-not-allowed disabled:opacity-35"
        aria-label="Menge verringern"
      >
        <svg width="14" height="14" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M4.5 9h9" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      </button>
      <span className="w-7 text-center text-sm font-semibold tabular-nums text-text-primary">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        className="flex h-8 w-8 items-center justify-center rounded-full border border-secondary/30 bg-secondary/10 text-primary transition-colors hover:bg-secondary/20"
        aria-label="Menge erhöhen"
      >
        <svg width="14" height="14" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path
            d="M9 4.5v9M4.5 9h9"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
}

export function useExpressWash() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [quantities, setQuantities] = useState<Quantities>(() =>
    Object.fromEntries(EXPRESS_WASH_ITEMS.map((item) => [item.id, 0])),
  );

  const totalItems = Object.values(quantities).reduce((sum, qty) => sum + qty, 0);

  function toggle() {
    setOpen((current) => !current);
  }

  function close() {
    setOpen(false);
  }

  function updateQuantity(id: string, next: number) {
    setQuantities((current) => ({ ...current, [id]: next }));
  }

  function handleSubmit() {
    const summary = buildArtikelSummary(quantities);
    if (!summary) return;

    const messageParts = [`Expresswäsche – gewünschte Artikel:\n${summary}`];
    if (note.trim()) {
      messageParts.push(`\nAnmerkung:\n${note.trim()}`);
    }

    const params = new URLSearchParams({
      typ: "express",
      artikel: messageParts.join("\n"),
    });
    setOpen(false);
    router.push(`${KONTAKT_PATH}?${params.toString()}`);
  }

  return {
    open,
    toggle,
    close,
    note,
    setNote,
    quantities,
    updateQuantity,
    totalItems,
    handleSubmit,
  };
}

export function useExpressWashDismiss(
  open: boolean,
  onClose: () => void,
  containerRef: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        onClose();
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose, containerRef]);
}

export function ExpressWashButton({
  open,
  onToggle,
  totalItems,
  className = "",
}: {
  open: boolean;
  onToggle: () => void;
  totalItems: number;
  className?: string;
}) {
  return (
    <Button
      type="button"
      variant="outline"
      size="large"
      onClick={onToggle}
      className={`!h-12 shrink-0 justify-center gap-1.5 whitespace-nowrap !border-0 !bg-[#54c8e8] !px-5 text-sm !text-white shadow-[0_8px_22px_rgba(84,200,232,0.38)] hover:!border-0 hover:!bg-[#3ab4d4] hover:!text-white ${open ? "ring-2 ring-white/50 ring-offset-2" : ""} ${className}`}
      aria-expanded={open}
      aria-controls="express-wash-panel"
      aria-haspopup="dialog"
    >
      <svg
        className="h-4 w-4 shrink-0 text-white"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
      </svg>
      <span className="whitespace-nowrap font-semibold text-white">Expresswäsche</span>
      {totalItems > 0 && (
        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white/25 px-1 text-[10px] font-bold text-white">
          {totalItems}
        </span>
      )}
    </Button>
  );
}

function PanelContent({
  note,
  setNote,
  quantities,
  updateQuantity,
  totalItems,
  handleSubmit,
  onClose,
  compact = false,
}: {
  note: string;
  setNote: (value: string) => void;
  quantities: Quantities;
  updateQuantity: (id: string, next: number) => void;
  totalItems: number;
  handleSubmit: () => void;
  onClose: () => void;
  compact?: boolean;
}) {
  return (
    <>
      <div
        className={`flex items-start justify-between gap-3 border-b border-border/60 bg-primary-50/50 ${
          compact ? "px-4 py-3" : "px-5 py-4 md:px-6 md:py-5"
        }`}
      >
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-secondary">
            Expresswäsche
          </p>
          <p className={`mt-1 leading-relaxed text-text-secondary ${compact ? "text-xs" : "text-sm"}`}>
            Artikel auswählen, Menge per +/− anpassen und optional eine Anmerkung
            hinterlassen.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border/80 bg-white text-text-secondary transition-colors hover:bg-background hover:text-text-primary"
          aria-label="Expresswäsche schließen"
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

      <ul
        className={`divide-y divide-border/50 overflow-y-auto px-2 py-1.5 ${
          compact
            ? "max-h-[240px] md:max-h-[260px]"
            : "max-h-[min(42vh,320px)] px-3 py-2 md:max-h-[340px]"
        }`}
      >
        {EXPRESS_WASH_ITEMS.map((item) => (
          <li
            key={item.id}
            className={`flex items-center justify-between gap-3 px-2 ${compact ? "py-2" : "gap-4 py-3"}`}
          >
            <span className={`font-medium text-text-primary ${compact ? "text-xs" : "text-sm"}`}>
              {item.label}
            </span>
            <QuantityStepper
              value={quantities[item.id] ?? 0}
              onChange={(next) => updateQuantity(item.id, next)}
            />
          </li>
        ))}
      </ul>

      <div className={`border-t border-border/60 ${compact ? "px-4 py-3" : "px-5 py-4 md:px-6"}`}>
        <label htmlFor="express-note" className={`font-medium text-text-primary ${compact ? "text-xs" : "text-sm"}`}>
          Anmerkung (optional)
        </label>
        <textarea
          id="express-note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={2}
          placeholder="z. B. Wunschtermin, besondere Hinweise …"
          className={`mt-2 w-full resize-none rounded-2xl border border-border bg-white px-4 text-sm text-text-primary outline-none transition-colors placeholder:text-text-secondary/60 focus:border-secondary focus:ring-2 focus:ring-secondary/20 ${
            compact ? "py-2 text-xs" : "py-3"
          }`}
        />
      </div>

      <div className={`border-t border-border/60 bg-background/40 ${compact ? "px-4 py-3" : "px-5 py-4 md:px-6"}`}>
        <div className="mb-4 flex items-center justify-between text-sm">
          <span className="text-text-secondary">Artikel gesamt</span>
          <span className="font-semibold text-text-primary">{totalItems}</span>
        </div>
        <Button
          type="button"
          size="default"
          className="w-full"
          disabled={totalItems === 0}
          onClick={handleSubmit}
        >
          Express anfragen
        </Button>
      </div>
    </>
  );
}

const sidePanelMotion = {
  initial: { opacity: 0, y: 16, scale: 0.97 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: 10, scale: 0.98 },
  transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
};

const mobilePanelMotion = {
  initial: { opacity: 0, y: 20, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: 16, scale: 0.98 },
  transition: { duration: 0.3, ease: "easeOut" as const },
};

export function ExpressWashSidePanel({
  open,
  close,
  note,
  setNote,
  quantities,
  updateQuantity,
  totalItems,
  handleSubmit,
}: Omit<ExpressWashState, "toggle">) {
  return (
    <AnimatePresence initial={false} mode="popLayout">
      {open && (
        <motion.div
          layout
          id="express-wash-panel"
          role="dialog"
          aria-label="Expresswäsche konfigurieren"
          {...sidePanelMotion}
          style={{ transformOrigin: "top right" }}
          className="w-full overflow-hidden rounded-[24px] border border-white/70 bg-white/95 shadow-[0_20px_64px_rgba(0,72,118,0.16)] backdrop-blur-md"
        >
          <PanelContent
            compact
            note={note}
            setNote={setNote}
            quantities={quantities}
            updateQuantity={updateQuantity}
            totalItems={totalItems}
            handleSubmit={handleSubmit}
            onClose={close}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ExpressWashMobilePanel({
  open,
  close,
  note,
  setNote,
  quantities,
  updateQuantity,
  totalItems,
  handleSubmit,
}: Omit<ExpressWashState, "toggle">) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="express-wash-panel-mobile"
          role="dialog"
          aria-label="Expresswäsche konfigurieren"
          {...mobilePanelMotion}
          className="mt-4 overflow-hidden rounded-[28px] border border-border/60 bg-white shadow-floating lg:hidden"
        >
          <PanelContent
            note={note}
            setNote={setNote}
            quantities={quantities}
            updateQuantity={updateQuantity}
            totalItems={totalItems}
            handleSubmit={handleSubmit}
            onClose={close}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** @deprecated Use useExpressWash + ExpressWashButton + ExpressWashSidePanel in Hero */
export function ExpressWashMenu() {
  const containerRef = useRef<HTMLDivElement>(null);
  const express = useExpressWash();
  useExpressWashDismiss(express.open, express.close, containerRef);

  return (
    <div ref={containerRef} className="relative z-30">
      <ExpressWashButton
        open={express.open}
        onToggle={express.toggle}
        totalItems={express.totalItems}
      />
      <ExpressWashMobilePanel {...express} />
    </div>
  );
}
