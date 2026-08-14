"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Subtle magnetic pull toward the cursor, adapted from React Bits' Magnet
 * component. Used on primary interactive elements (the video "Entrer"
 * button, main CTAs) for a premium, tactile hover feel — not a gimmick,
 * so the pull stays small and settles with an easy transition.
 */
export default function Magnet({
  children,
  padding = 80,
  strength = 6,
  className,
}: {
  children: ReactNode;
  padding?: number;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    function handleMove(e: MouseEvent) {
      const el = ref.current;
      if (!el) return;
      const { left, top, width, height } = el.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      const distX = Math.abs(centerX - e.clientX);
      const distY = Math.abs(centerY - e.clientY);

      if (distX < width / 2 + padding && distY < height / 2 + padding) {
        setActive(true);
        setPos({
          x: (e.clientX - centerX) / strength,
          y: (e.clientY - centerY) / strength,
        });
      } else {
        setActive(false);
        setPos({ x: 0, y: 0 });
      }
    }

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [padding, strength]);

  return (
    <div ref={ref} className={className} style={{ display: "inline-block" }}>
      <div
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
          transition: active
            ? "transform 0.3s ease-out"
            : "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
          willChange: "transform",
        }}
      >
        {children}
      </div>
    </div>
  );
}
