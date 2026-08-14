"use client";

import { useState } from "react";
import clsx from "clsx";
import Panorama360 from "@/components/Panorama360";
import { scenes360 } from "@/lib/scenes";

export default function RealisationsGallery() {
  const [active, setActive] = useState(0);
  const scene = scenes360[active];

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        {scenes360.map((s, i) => (
          <button
            key={s.slug}
            type="button"
            onClick={() => setActive(i)}
            className={clsx(
              "rounded-full border px-5 py-2.5 text-sm font-medium transition-colors",
              i === active
                ? "border-brand bg-brand text-white"
                : "border-black/10 text-ink/70 hover:border-brand/40 hover:text-ink"
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl md:aspect-[21/10]">
        <Panorama360 key={scene.slug} scene={scene} className="h-full w-full" />
      </div>

      <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
        {scene.description}
      </p>
    </div>
  );
}
