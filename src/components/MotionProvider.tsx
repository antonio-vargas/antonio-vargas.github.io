"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

// Las features de animación se descargan aparte, sin bloquear la carga inicial.
const loadFeatures = () => import("motion/react").then((mod) => mod.domAnimation);

/** Proveedor de motion: carga diferida y respeto de prefers-reduced-motion. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
