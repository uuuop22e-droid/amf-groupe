"use client";

import { useRef, useState } from "react";

/**
 * Bare-bones test rig for the two-video entrance clips. No 360, no fade,
 * no redirect — just: video 1 -> click ENTRER -> video 2 -> freeze on
 * its last frame. Temporary, meant to validate the raw video mechanics
 * before the real experience is rebuilt on top of it.
 */
export default function SimpleVideoTest() {
  const [video, setVideo] = useState<1 | 2>(1);
  const video1Ref = useRef<HTMLVideoElement>(null);
  const video2Ref = useRef<HTMLVideoElement>(null);

  function handleEnter() {
    video1Ref.current?.pause();
    setVideo(2);
    // autoPlay should already handle this, but a direct call right inside
    // this click handler is the most reliable way to guarantee playback.
    requestAnimationFrame(() => {
      video2Ref.current?.play().catch(() => {});
    });
  }

  function handleVideo2Ended() {
    // Intentionally empty for now: the last frame just stays on screen.
  }

  return (
    <div className="relative h-dvh w-screen overflow-hidden bg-black">
      {video === 1 && (
        <video
          ref={video1Ref}
          src="/videos/intro.mp4"
          autoPlay
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      {video === 2 && (
        <video
          ref={video2Ref}
          src="/videos/entrance.mp4"
          autoPlay
          muted
          playsInline
          onEnded={handleVideo2Ended}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      {video === 1 && (
        <button
          type="button"
          onClick={handleEnter}
          className="absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-white px-10 py-4 text-base font-semibold tracking-wide text-ink"
        >
          ENTRER
        </button>
      )}
    </div>
  );
}
