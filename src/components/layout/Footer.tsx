import Link from "next/link";
import { ROUTES } from "@/lib/routes";

export function Footer() {
  return (
    <footer className="border-t border-border bg-white py-10">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-8 text-sm text-text-secondary md:flex-row">
        <p>&copy; {new Date().getFullYear()} arzu – Wäsche nach Wunsch</p>
        <nav aria-label="Footer Navigation">
          <ul className="flex flex-wrap items-center justify-center gap-6">
            <li>
              <Link href={ROUTES.home} className="hover:text-primary">
                Startseite
              </Link>
            </li>
            <li>
              <Link href={ROUTES.kontakt} className="hover:text-primary">
                Kontakt
              </Link>
            </li>
            <li>
              <Link href={ROUTES.impressum} className="hover:text-primary">
                Impressum
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
