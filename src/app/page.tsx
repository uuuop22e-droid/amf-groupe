import type { Metadata } from "next";
import EntranceExperience from "@/components/EntranceExperience";
import HomeNav from "@/components/HomeNav";
import Panorama360 from "@/components/Panorama360";
import { scenes360 } from "@/lib/scenes";

export const metadata: Metadata = {
  title: "AMF Groupe — L'expérience 360° de la propreté professionnelle",
  description:
    "Entrez dans une scène immersive à 360° et découvrez la transformation avant/après d'un espace professionnel entretenu par AMF Groupe, à Bruxelles et en Wallonie.",
};

export default function HomePage() {
  const scene = scenes360[0];

  return (
    <EntranceExperience>
      <div className="relative h-dvh w-full overflow-hidden bg-ink">
        <Panorama360
          scene={scene}
          autoReveal
          className="h-full w-full"
          badgeOffsetClass="top-20 md:top-28"
        />

        <HomeNav />

        <div className="pointer-events-none absolute bottom-24 left-6 z-20 max-w-xs md:bottom-28 md:left-10 md:max-w-sm">
          <h1 className="animate-fade-up font-display text-2xl leading-[1.15] font-bold text-white opacity-0 [text-shadow:0_2px_20px_rgba(0,0,0,0.5)] [animation-delay:400ms] md:text-3xl">
            Entrez dans l&apos;expérience AMF.
          </h1>
        </div>
      </div>
    </EntranceExperience>
  );
}
