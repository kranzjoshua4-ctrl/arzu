import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactPageContent } from "@/components/sections/ContactPageContent";

export const metadata: Metadata = {
  title: "Abholung anfragen | arzu – Wäsche nach Wunsch",
  description:
    "Fordere deine kostenlose Wäscheabholung an. Schnell, unkompliziert und mit persönlichem Service – arzu kümmert sich um den Rest.",
};

export default function KontaktPage() {
  return (
    <Suspense>
      <ContactPageContent />
    </Suspense>
  );
}
