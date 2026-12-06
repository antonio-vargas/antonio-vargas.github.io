import type { CSSProperties, ReactNode } from "react";

/**
 * Aparición sutil al entrar en pantalla. Es un componente de servidor: el estado lo
 * maneja un único IntersectionObserver (RevealObserver) y la transición es CSS, así
 * no hidratamos un componente animado por cada bloque. Respeta prefers-reduced-motion.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  return (
    <Tag data-reveal="" className={className} style={{ "--reveal-delay": `${delay}s` } as CSSProperties}>
      {children}
    </Tag>
  );
}
