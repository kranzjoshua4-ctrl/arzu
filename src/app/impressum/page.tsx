import type { Metadata } from "next";
import { CONTACT_INFO } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Impressum | arzu – Wäsche nach Wunsch",
  description: "Impressum und Anbieterkennzeichnung von arzu Wäscheservice.",
};

export default function ImpressumPage() {
  return (
    <section className="bg-background pt-[100px] lg:pt-[96px]">
      <div className="mx-auto max-w-[1440px] px-8 pb-16 pt-12 lg:pb-24 lg:pt-16">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-sans text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
            Impressum
          </h1>

          <div className="mt-10 space-y-8 text-sm leading-relaxed text-text-secondary md:text-base">
            <div>
              <h2 className="mb-3 text-base font-semibold text-text-primary">
                Angaben gemäß § 5 TMG
              </h2>
              <p>
                arzu Wäscheservice
                <br />
                {CONTACT_INFO.address}
              </p>
            </div>

            <div>
              <h2 className="mb-3 text-base font-semibold text-text-primary">
                Kontakt
              </h2>
              <p>
                Telefon: {CONTACT_INFO.phone}
                <br />
                E-Mail:{" "}
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-primary hover:underline"
                >
                  {CONTACT_INFO.email}
                </a>
              </p>
            </div>

            <div>
              <h2 className="mb-3 text-base font-semibold text-text-primary">
                Vertretungsberechtigte Person
              </h2>
              <p>Max Mustermann (Geschäftsführer)</p>
            </div>

            <div>
              <h2 className="mb-3 text-base font-semibold text-text-primary">
                Umsatzsteuer-ID
              </h2>
              <p>
                Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:
                <br />
                DE123456789
              </p>
            </div>

            <div>
              <h2 className="mb-3 text-base font-semibold text-text-primary">
                Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV
              </h2>
              <p>
                Max Mustermann
                <br />
                {CONTACT_INFO.address}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
