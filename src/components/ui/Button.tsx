"use client";

import { type ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "outline" | "inverse";
  size?: "default" | "large";
  showArrow?: boolean;
  href?: string;
  className?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
}

function ArrowIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.75 9h10.5M9.75 4.5L14.25 9l-4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Button({
  children,
  variant = "primary",
  size = "default",
  showArrow = false,
  href,
  className = "",
  type = "button",
  onClick,
  disabled = false,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-3 rounded-full font-medium transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary";

  const variantStyles = {
    primary: "bg-primary text-white hover:bg-primary-dark shadow-card",
    outline:
      "border border-border bg-card text-text-primary hover:bg-background",
    inverse: "bg-white text-primary hover:bg-white/90 shadow-card",
  };

  const sizeStyles = {
    default: "h-11 px-6 text-sm",
    large: "h-14 pl-7 pr-2 text-base",
  };

  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  const content = (
    <>
      <span className="contents">{children}</span>
      {showArrow && (
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
            variant === "inverse"
              ? "bg-primary text-white"
              : "bg-white text-primary"
          }`}
        >
          <ArrowIcon />
        </span>
      )}
    </>
  );

  if (href) {
    const isInternal = href.startsWith("/");

    if (isInternal) {
      return (
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Link href={href} className={combinedClassName}>
            {content}
          </Link>
        </motion.div>
      );
    }

    return (
      <motion.a
        href={href}
        className={combinedClassName}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${combinedClassName}${disabled ? " cursor-not-allowed opacity-50" : ""}`}
      whileHover={disabled ? undefined : { scale: 1.02 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
    >
      {content}
    </motion.button>
  );
}
