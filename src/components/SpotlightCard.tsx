"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import clsx from "clsx";

/**
 * A card with a cursor-tracked warm sheen on hover, adapted from React
 * Bits' SpotlightCard. The glow itself lives in globals.css (.card-spotlight)
 * so this component only has to track the pointer position.
 */
export default function SpotlightCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={clsx("card-spotlight", className)}
    >
      {children}
    </div>
  );
}
