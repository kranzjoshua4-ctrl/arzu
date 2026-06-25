import type { Metadata } from "next";
import { Dancing_Script, Montserrat } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dancingScript = Dancing_Script({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "arzu – Wäsche nach Wunsch | Premium Wäscheservice",
  description:
    "Premium Wäscheservice mit Abholung und Lieferung. Hygienisch, nachhaltig und mit persönlichem Service – Wäsche nach Wunsch.",
  keywords: [
    "Wäscheservice",
    "Wäsche Abholung",
    "Premium Wäscherei",
    "Wäsche nach Wunsch",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${montserrat.variable} ${dancingScript.variable} h-full scroll-smooth`}>
      <body className="min-h-full font-sans antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
