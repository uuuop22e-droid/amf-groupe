"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { Move3d } from "lucide-react";
import type { Scene360 } from "@/lib/scenes";

const SCALE = 1.24;

export default function Panorama360({
  scene,
  className,
  autoReveal = false,
  badgeOffsetClass = "top-5",
}: {
  scene: Scene360;
  className?: string;
  /** Automatically transitions avant -> apres once, shortly after mount. */
  autoReveal?: boolean;
  /** Vertical offset for the "demo scene" badge, to clear any nav overlay. */
  badgeOffsetClass?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);

  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const velocity = useRef({ x: 0, y: 0 });
  const dragStart = useRef({ x: 0, y: 0, panX: 0, panY: 0 });
  const isDragging = useRef(false);
  const hasInteracted = useRef(false);
  const rangeRef = useRef({ x: 220, y: 90 });
  const rafRef = useRef<number | null>(null);
  const idleT = useRef(0);

  const [phase, setPhase] = useState<"avant" | "apres">("avant");
  const [showHint, setShowHint] = useState(true);
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);

  // Measure the pannable range from the container's real size.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      rangeRef.current = {
        x: (rect.width * (SCALE - 1)) / 2,
        y: (rect.height * (SCALE - 1)) / 2,
      };
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Auto reveal apres shortly after mount, unless the user has already
  // interacted with the avant/apres toggle themselves.
  useEffect(() => {
    if (!autoReveal) return;
    const t = setTimeout(() => {
      if (!userToggled.current) setPhase("apres");
    }, 2600);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoReveal]);

  const userToggled = useRef(false);

  // Animation loop: smooth "current" toward "target", apply transform,
  // handle idle auto-drift and post-drag inertia.
  useEffect(() => {
    const wrap = imgWrapRef.current;
    if (!wrap) return;

    const tick = () => {
      if (!isDragging.current) {
        if (!hasInteracted.current) {
          // Gentle idle drift so the scene reads as interactive before
          // the visitor ever touches it.
          idleT.current += 0.0032;
          const r = rangeRef.current;
          target.current.x = Math.sin(idleT.current) * r.x * 0.35;
          target.current.y = Math.sin(idleT.current * 0.6) * r.y * 0.2;
        } else if (Math.abs(velocity.current.x) > 0.02 || Math.abs(velocity.current.y) > 0.02) {
          // Inertia after release.
          target.current.x += velocity.current.x;
          target.current.y += velocity.current.y;
          velocity.current.x *= 0.92;
          velocity.current.y *= 0.92;
          clampTarget();
        }
      }

      current.current.x += (target.current.x - current.current.x) * 0.08;
      current.current.y += (target.current.y - current.current.y) * 0.08;

      wrap.style.transform = `translate3d(-50%, -50%, 0) translate3d(${current.current.x}px, ${current.current.y}px, 0)`;

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  function clampTarget() {
    const r = rangeRef.current;
    target.current.x = Math.max(-r.x, Math.min(r.x, target.current.x));
    target.current.y = Math.max(-r.y, Math.min(r.y, target.current.y));
  }

  function onPointerDown(e: React.PointerEvent) {
    isDragging.current = true;
    hasInteracted.current = true;
    setShowHint(false);
    velocity.current = { x: 0, y: 0 };
    dragStart.current = {
      x: e.clientX,
      y: e.clientY,
      panX: target.current.x,
      panY: target.current.y,
    };
    (e.target as Element).setPointerCapture?.(e.pointerId);
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!isDragging.current) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    const prevX = target.current.x;
    const prevY = target.current.y;
    target.current.x = dragStart.current.panX + dx;
    target.current.y = dragStart.current.panY + dy;
    clampTarget();
    velocity.current = { x: target.current.x - prevX, y: target.current.y - prevY };
  }

  function endDrag() {
    isDragging.current = false;
  }

  function selectPhase(next: "avant" | "apres") {
    userToggled.current = true;
    setPhase(next);
  }

  return (
    <div
      ref={containerRef}
      className={clsx(
        "group relative h-full w-full overflow-hidden bg-ink select-none",
        className
      )}
      style={{ touchAction: "none" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerLeave={endDrag}
    >
      <div
        ref={imgWrapRef}
        className="absolute top-1/2 left-1/2 cursor-grab active:cursor-grabbing"
        style={{ width: `${SCALE * 100}%`, height: `${SCALE * 100}%` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={scene.apres}
          alt={`${scene.label} — après intervention AMF Groupe`}
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-[1400ms] ease-out"
          style={{ opacity: phase === "apres" ? 1 : 0 }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={scene.avant}
          alt={`${scene.label} — avant intervention AMF Groupe`}
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-[1400ms] ease-out"
          style={{
            opacity: phase === "avant" ? 1 : 0,
            filter: "grayscale(0.55) brightness(0.72) contrast(0.94) saturate(0.85)",
          }}
        />

        {scene.hotspots.map((h, i) => (
          <button
            key={h.label}
            type="button"
            className="absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2"
            style={{ left: `${h.x}%`, top: `${h.y}%` }}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              setActiveHotspot((cur) => (cur === i ? null : i));
            }}
          >
            <span className="relative flex h-3.5 w-3.5 items-center justify-center">
              <span className="absolute h-full w-full animate-ping rounded-full bg-white/70" />
              <span className="relative h-2.5 w-2.5 rounded-full border border-white/90 bg-white/90 shadow-[0_0_0_3px_rgba(169,129,44,0.35)]" />
            </span>
            <span
              className={clsx(
                "rounded-full bg-ink/80 px-3 py-1 text-xs font-medium whitespace-nowrap text-white backdrop-blur transition-all duration-200",
                activeHotspot === i
                  ? "translate-x-0 opacity-100"
                  : "pointer-events-none -translate-x-1 opacity-0 md:group-hover:translate-x-0 md:group-hover:opacity-100"
              )}
            >
              {h.label}
            </span>
          </button>
        ))}
      </div>

      {/* Demo badge */}
      <div
        className={clsx(
          "pointer-events-none absolute left-5 z-20 rounded-full border border-white/15 bg-black/25 px-3 py-1.5 text-[11px] font-medium tracking-wide text-white/85 backdrop-blur-md",
          badgeOffsetClass
        )}
      >
        Scène de démonstration
      </div>

      {/* Drag hint */}
      <div
        className={clsx(
          "pointer-events-none absolute inset-x-0 top-1/2 z-20 flex -translate-y-1/2 justify-center transition-opacity duration-700",
          showHint ? "opacity-100" : "opacity-0"
        )}
      >
        <span className="flex items-center gap-2 rounded-full border border-white/20 bg-black/25 px-4 py-2 text-xs font-medium text-white/90 backdrop-blur-md">
          <Move3d size={14} />
          Glissez pour explorer
        </span>
      </div>

      {/* Avant / Après toggle */}
      <div className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2">
        <div className="relative flex items-center rounded-full border border-white/20 bg-black/30 p-1 backdrop-blur-md">
          <span
            className={clsx(
              "absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-full bg-white transition-transform duration-500 ease-out",
              phase === "apres" ? "translate-x-[calc(100%+8px)]" : "translate-x-0"
            )}
          />
          <button
            type="button"
            onClick={() => selectPhase("avant")}
            className={clsx(
              "relative z-10 min-w-[92px] rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-300",
              phase === "avant" ? "text-ink" : "text-white/80"
            )}
          >
            AVANT
          </button>
          <button
            type="button"
            onClick={() => selectPhase("apres")}
            className={clsx(
              "relative z-10 min-w-[92px] rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-300",
              phase === "apres" ? "text-ink" : "text-white/80"
            )}
          >
            APRÈS
          </button>
        </div>
      </div>
    </div>
  );
}
