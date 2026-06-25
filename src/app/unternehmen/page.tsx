import type { Metadata } from "next";
import { BusinessPageContent } from "@/components/sections/BusinessPageContent";

export const metadata: Metadata = {
  title: "Für Unternehmen | arzu – Wäsche nach Wunsch",
  description:
    "Professioneller Wäscheservice für Hotels, Praxen, Büros und mehr. Feste Abholrhythmen, Hygienestandards und persönlicher Ansprechpartner.",
};

export default function UnternehmenPage() {
  return <BusinessPageContent />;
}
