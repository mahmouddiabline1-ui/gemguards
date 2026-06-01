"use client";

import { useEffect, useRef } from "react";
import { registerFlashEl } from "@/lib/transitionFlash";

export default function TransitionFlash() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) registerFlashEl(ref.current);
  }, []);

  return <div ref={ref} className="transition-flash" aria-hidden="true" />;
}
