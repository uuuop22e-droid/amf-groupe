"use client";

import { useRef, useState } from "react";
import clsx from "clsx";
import VideoExperienceHeader from "@/components/VideoExperienceHeader";

/**
 * Bare-bones test rig for the two-video entrance clips. No 360, no fade,
 * no redirect — just: video 1 -> (onEnded) ENTRER button -> video 2 ->
 * freeze on its last frame. Video 2 is mounted and preloading from the
 * start, paused, so it can start at 0:00 the instant the button is
 * clicked. Temporary, meant to validate the raw video mechanics before
 * the real experience is rebuilt on top of it.
 */
export default function SimpleVideoTest() {
  const [video1Ended, setVideo1Ended] = useState(false);
  const [entered, setEntered] = useState(false);
  const video1Ref = useRef<HTMLVideoElement>(null);
  const video2Ref = useRef<HTMLVideoElement>(null);

  function handleVideo1Ended() {
    setVideo1Ended(true);
  }

  function handleEnter() {
    setEntered(true);
    const v2 = video2Ref.current;
    if (v2) {
      v2.currentTime = 0;
      v2.play().catch(() => {});
    }
  }

  function handleVideo2Ended() {
    // Intentionally empty for now: the last frame just stays on screen.
  }

  return (
    <div className="relative h-dvh w-screen overflow-hidden bg-black">
      <video
        ref={video1Ref}
        src="/videos/intro.mp4"
        autoPlay
        muted
        playsInline
        onEnded={handleVideo1Ended}
        className={clsx(
          "absolute inset-0 h-full w-full object-cover",
          entered ? "opacity-0" : "opacity-100"
        )}
      />

      {/* Preloaded and paused from the start so it can play instantly at 0:00. */}
      <video
        ref={video2Ref}
        src="/videos/entrance.mp4"
        muted
        playsInline
        preload="auto"
        onEnded={handleVideo2Ended}
        className={clsx(
          "absolute inset-0 h-full w-full object-cover",
          entered ? "opacity-100" : "opacity-0"
        )}
      />

      {video1Ended && !entered && (
        <button
          type="button"
          onClick={handleEnter}
          className="absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-white px-10 py-4 text-base font-semibold tracking-wide text-ink"
        >
          ENTRER
        </button>
      )}

      <VideoExperienceHeader />
    </div>
  );
}
