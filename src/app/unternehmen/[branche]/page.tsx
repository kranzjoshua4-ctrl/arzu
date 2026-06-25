import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IndustryInquiryPageContent } from "@/components/sections/business/IndustryInquiryPageContent";
import { BUSINESS_INDUSTRIES, getIndustryBySlug } from "@/lib/constants";

interface PageProps {
  params: Promise<{ branche: string }>;
}

export function generateStaticParams() {
  return BUSINESS_INDUSTRIES.map((industry) => ({
    branche: industry.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { branche } = await params;
  const industry = getIndustryBySlug(branche);

  if (!industry) {
    return { title: "Branche nicht gefunden | arzu" };
  }

  return {
    title: `${industry.title} | arzu Für Unternehmen`,
    description: `${industry.description} Fordern Sie jetzt Ihr individuelles Angebot an.`,
  };
}

export default async function IndustryInquiryPage({ params }: PageProps) {
  const { branche } = await params;
  const industry = getIndustryBySlug(branche);

  if (!industry) {
    notFound();
  }

  return <IndustryInquiryPageContent industry={industry} />;
}
