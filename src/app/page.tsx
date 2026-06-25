import { HomeTop } from "@/components/sections/HomeTop";
import { ServicesSection } from "@/components/sections/services-section";
import { Benefits } from "@/components/sections/Benefits";
import { FaqSection } from "@/components/sections/FaqSection";

export default function Home() {
  return (
    <>
      <HomeTop />
      <ServicesSection />
      <Benefits />
      <FaqSection />
    </>
  );
}
