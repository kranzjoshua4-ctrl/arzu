"use client";

import { useRef } from "react";
import { Hero } from "@/components/sections/Hero";
import { ProcessBar } from "@/components/sections/ProcessBar";
import {
  useExpressWash,
  useExpressWashDismiss,
} from "@/components/sections/ExpressWashMenu";

export function HomeTop() {
  const expressRef = useRef<HTMLDivElement>(null);
  const express = useExpressWash();
  useExpressWashDismiss(express.open, express.close, expressRef);

  return (
    <>
      <Hero express={express} expressRef={expressRef} />
      <ProcessBar expressPanelOpen={express.open} />
    </>
  );
}
