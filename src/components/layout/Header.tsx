"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/Button";
import { NAV_LINKS } from "@/lib/constants";
import { KONTAKT_PATH, ROUTES } from "@/lib/routes";

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      {open ? (
        <path
          d="M5 5l10 10M15 5L5 15"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      ) : (
        <>
          <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

function isLinkActive(
  pathname: string,
  match: (typeof NAV_LINKS)[number]["match"],
): boolean {
  if (match === "home") return pathname === ROUTES.home;
  if (match === "kontakt") return pathname === ROUTES.kontakt;
  if (match === "unternehmen") return pathname === ROUTES.unternehmen;
  return false;
}

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === ROUTES.home;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isOverlay = isHome && !scrolled && !menuOpen;

  return (
    <header
      className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
        isOverlay ? "top-3 lg:top-4" : "top-0"
      } ${
        isOverlay
          ? "border-b border-transparent bg-transparent"
          : "border-b border-border/60 bg-white/90 backdrop-blur-[20px]"
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between pl-6 pr-6 lg:h-[80px] lg:pl-7 lg:pr-7">
        <Logo />

        <nav className="hidden items-center gap-10 lg:flex xl:gap-11" aria-label="Hauptnavigation">
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(pathname, link.match);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-sm font-medium transition-colors hover:text-primary ${
                  active ? "text-primary" : "text-text-secondary"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-secondary" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 lg:translate-x-2">
          <Button
            href={ROUTES.kundenportal}
            variant="outline"
            className={`hidden sm:inline-flex ${
              isOverlay
                ? "border-white/60 bg-white/90 backdrop-blur-sm hover:bg-white"
                : ""
            }`}
          >
            Kundenportal
          </Button>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className={`flex h-11 w-11 items-center justify-center rounded-full border text-primary shadow-card transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary lg:hidden ${
              isOverlay
                ? "border-white/60 bg-white/90 backdrop-blur-sm hover:bg-white"
                : "border-border bg-white hover:bg-background"
            }`}
            aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={menuOpen}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-border bg-white/95 backdrop-blur-[20px] lg:hidden"
            aria-label="Mobile Navigation"
          >
            <div className="flex flex-col gap-1 px-8 py-4">
              {NAV_LINKS.map((link) => {
                const active = isLinkActive(pathname, link.match);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors hover:bg-background ${
                      active ? "text-primary" : "text-text-secondary"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="flex flex-col gap-2 pt-2">
                <Button href={ROUTES.kundenportal} variant="outline" className="w-full">
                  Kundenportal
                </Button>
                <Button href={KONTAKT_PATH} className="w-full">
                  Abholung anfragen
                </Button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
