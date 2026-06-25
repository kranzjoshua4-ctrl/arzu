import type { Metadata } from "next";
import { KundenportalContent } from "@/components/sections/KundenportalContent";

export const metadata: Metadata = {
  title: "Kundenportal | arzu – Wäsche nach Wunsch",
  description:
    "Melden Sie sich im arzu Kundenportal an – Aufträge verfolgen, Abholungen planen und Wäsche bequem verwalten.",
};

export default function KundenportalPage() {
  return <KundenportalContent />;
}
