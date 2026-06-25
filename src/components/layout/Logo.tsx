import Image from "next/image";
import Link from "next/link";
import { LOGO_IMAGE } from "@/lib/constants";
import { ROUTES } from "@/lib/routes";

interface LogoProps {
  className?: string;
}

export function Logo({ className = "" }: LogoProps) {
  return (
    <Link href={ROUTES.home} className={`group inline-flex ${className}`}>
      <Image
        src={LOGO_IMAGE}
        alt="arzu – Wäsche nach Wunsch"
        width={156}
        height={48}
        priority
        className="h-11 w-auto object-contain object-left lg:h-12"
      />
    </Link>
  );
}
