"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

/**
 * Splits text into words that fade/rise in with a short stagger, adapted
 * from React Bits' SplitText. Reserved for a handful of page headlines —
 * not every heading, to keep the effect meaningful.
 */
export default function SplitReveal({
  text,
  as: Tag = "span",
  className,
  wordClassName,
  delay = 0,
}: {
  text: string;
  as?: "h1" | "h2" | "span";
  className?: string;
  wordClassName?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref as never} className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <span
            className={clsx(
              "inline-block transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-[110%] opacity-0",
              wordClassName
            )}
            style={{ transitionDelay: `${delay + i * 55}ms` }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
