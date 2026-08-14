"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import clsx from "clsx";
import { ChevronDown, Volume2, VolumeX } from "lucide-react";

type Stage = "INTRO" | "ENTERING" | "WEBSITE";

/**
 * Position of the "ENTRER" button over video 1, aligned with the gate.
 * Tweak these two values to match your footage — everything else adapts
 * automatically (the button stays centred on this point at every size).
 */
const ENTRY_BUTTON_STYLE = {
  "--entry-button-top": "58%",
  "--entry-button-left": "50%",
} as CSSProperties;

const OVERLAY_FADE_MS = 1000;
const SESSION_KEY = "amf-entrance-seen";

export default function EntranceExperience({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false); // sessionStorage check resolved
  const [stage, setStage] = useState<Stage>("INTRO");
  const [overlayMounted, setOverlayMounted] = useState(true);
  const [soundOn, setSoundOn] = useState(false);

  const video1Ref = useRef<HTMLVideoElement>(null);
  const video2Ref = useRef<HTMLVideoElement>(null);
  const fallbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Skip the intro entirely if it's already been seen this session.
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      // sessionStorage unavailable (privacy mode, etc.) — just play the intro.
    }
    if (seen) {
      setStage("WEBSITE");
      setOverlayMounted(false);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (stage !== "WEBSITE") return;
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {}
    const t = setTimeout(() => setOverlayMounted(false), OVERLAY_FADE_MS);
    return () => clearTimeout(t);
  }, [stage]);

  useEffect(() => () => {
    if (fallbackTimer.current) clearTimeout(fallbackTimer.current);
  }, []);

  function handleEnter() {
    const v1 = video1Ref.current;
    const v2 = video2Ref.current;

    if (v2) {
      v2.currentTime = 0;
      v2.play().catch(() => {});
    }
    setStage("ENTERING");
    if (v1) setTimeout(() => v1.pause(), 700);

    // Safety net: if video 2 never fires `onEnded` (missing file, codec
    // issue...), don't trap the visitor behind a broken video forever.
    fallbackTimer.current = setTimeout(() => setStage("WEBSITE"), 20000);
  }

  function handleVideo2Ended() {
    if (fallbackTimer.current) clearTimeout(fallbackTimer.current);
    setStage("WEBSITE");
  }

  function toggleSound() {
    setSoundOn((on) => {
      const next = !on;
      if (video1Ref.current) video1Ref.current.muted = !next;
      if (video2Ref.current) video2Ref.current.muted = !next;
      return next;
    });
  }

  // Avoid a flash of the intro while the sessionStorage check resolves.
  if (!ready) return null;

  return (
    <>
      {overlayMounted && (
        <div
          className={clsx(
            "fixed inset-0 z-[100] h-dvh w-screen overflow-hidden bg-ink transition-opacity ease-in-out",
            stage === "WEBSITE" ? "pointer-events-none opacity-0" : "opacity-100"
          )}
          style={{ transitionDuration: `${OVERLAY_FADE_MS}ms` }}
        >
          {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
          <video
            ref={video1Ref}
            src="/videos/intro.mp4"
            autoPlay
            muted={!soundOn}
            playsInline
            preload="auto"
            className={clsx(
              "absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out",
              stage === "INTRO" ? "opacity-100" : "opacity-0"
            )}
          />
          {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
          <video
            ref={video2Ref}
            src="/videos/entrance.mp4"
            muted={!soundOn}
            playsInline
            preload="auto"
            onEnded={handleVideo2Ended}
            className={clsx(
              "absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out",
              stage === "ENTERING" ? "opacity-100" : "opacity-0"
            )}
          />

          {stage === "INTRO" && (
            <button
              type="button"
              onClick={handleEnter}
              style={ENTRY_BUTTON_STYLE}
              className="group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2.5 top-[var(--entry-button-top)] left-[var(--entry-button-left)]"
            >
              <span className="text-xs font-semibold tracking-[0.35em] text-white uppercase [text-shadow:0_1px_10px_rgba(0,0,0,0.6)]">
                Entrer
              </span>
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 transition-all duration-300 group-hover:scale-110 group-hover:border-white group-hover:bg-white/10">
                <ChevronDown
                  size={16}
                  className="text-white transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundOn ? "Couper le son" : "Activer le son"}
            className="absolute right-6 bottom-6 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white/80 backdrop-blur-sm transition-colors hover:text-white"
          >
            {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>
        </div>
      )}

      <div
        className="transition-opacity ease-out"
        style={{
          transitionDuration: `${OVERLAY_FADE_MS}ms`,
          opacity: stage === "WEBSITE" ? 1 : 0,
        }}
      >
        {stage !== "INTRO" && children}
      </div>
    </>
  );
}
