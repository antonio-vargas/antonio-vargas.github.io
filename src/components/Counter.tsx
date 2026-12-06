"use client";

import { useEffect, useRef } from "react";

/**
 * Cuenta de 0 al valor al entrar en pantalla. `motion` se carga bajo demanda
 * (no bloquea la carga inicial) y escribe directo en el DOM, sin re-render por frame.
 * El valor completo queda siempre disponible para lectores de pantalla.
 */
export function Counter({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const render = (n: number) => {
      el.textContent = `${prefix}${n}${suffix}`;
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      render(value);
      return;
    }
    let stop: (() => void) | undefined;
    let cancelled = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        void import("motion").then(({ animate }) => {
          if (cancelled) return;
          const controls = animate(0, value, {
            duration: 1.4,
            ease: [0.16, 1, 0.3, 1],
            onUpdate: (v) => render(Math.round(v)),
          });
          stop = () => controls.stop();
        });
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(el);
    return () => {
      cancelled = true;
      observer.disconnect();
      stop?.();
    };
  }, [value, prefix, suffix]);

  return (
    <>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {prefix}0{suffix}
      </span>
      <span className="sr-only">
        {prefix}
        {value}
        {suffix}
      </span>
    </>
  );
}
