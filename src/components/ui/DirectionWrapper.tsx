"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import type { ReactNode } from "react";

export default function DirectionWrapper({ children }: { children: ReactNode }) {
  const { isRTL } = useLanguage();
  return (
    <div dir={isRTL ? "rtl" : "ltr"} className="min-h-screen">
      {children}
    </div>
  );
}
