import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Entreprise de nettoyage professionnel à Bruxelles et en Wallonie",
  description:
    "AMF Groupe : la propreté professionnelle, pensée pour votre entreprise. Une équipe de nettoyage fiable et expérimentée à Bruxelles et en Wallonie, disponible 6 jours sur 7.",
};

export default function HomePage() {
  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-white">
      <Header />

      <section className="relative min-h-0 flex-1 overflow-hidden">
        {/* Desktop / tablet composition */}
        <div className="hidden h-full md:grid md:grid-cols-2">
          <div className="flex flex-col justify-center gap-6 px-10 lg:gap-8 lg:px-16 xl:px-24">
            <Reveal>
              <p className="eyebrow">AMF Groupe</p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="text-balance font-display text-[clamp(2rem,3vw+1.1rem,3.5rem)] leading-[1.08] font-bold text-ink">
                La propreté professionnelle, pensée pour votre entreprise.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="max-w-md text-[15px] leading-relaxed text-muted lg:text-base">
                Une entreprise de nettoyage fiable et expérimentée pour les
                professionnels à Bruxelles et en Wallonie.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <Link href="/services" className="btn-primary w-fit">
                Découvrir nos services
                <ArrowRight size={16} />
              </Link>
            </Reveal>
          </div>

          <div className="relative h-full">
            <Image
              src="/images/hero-corridor.jpg"
              alt="Espace professionnel entretenu par AMF Groupe"
              fill
              priority
              sizes="50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06345F]/30 via-transparent to-black/5" />
            <Reveal
              delay={360}
              className="absolute bottom-8 left-8 rounded-2xl bg-white/95 px-5 py-4 shadow-lg backdrop-blur"
            >
              <p className="font-display text-2xl font-bold text-brand">
                25+
              </p>
              <p className="text-xs text-muted">ans d&apos;expérience</p>
            </Reveal>
          </div>
        </div>

        {/* Mobile composition: full-bleed background, no added height */}
        <div className="relative flex h-full flex-col md:hidden">
          <Image
            src="/images/hero-corridor.jpg"
            alt="Espace professionnel entretenu par AMF Groupe"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06345F] via-[#06345F]/60 to-[#06345F]/15" />

          <div className="relative z-10 mt-auto flex flex-col gap-3 px-6 pb-9 [@media(max-height:640px)]:gap-2 [@media(max-height:640px)]:pb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/80">
              AMF Groupe
            </p>
            <h1 className="text-balance font-display text-[clamp(1.5rem,6.5vw,2.1rem)] leading-[1.14] font-bold text-white">
              La propreté professionnelle, pensée pour votre entreprise.
            </h1>
            <p className="max-w-sm text-sm leading-relaxed text-white/80">
              Une entreprise de nettoyage fiable et expérimentée à Bruxelles
              et en Wallonie.
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <Link href="/services" className="btn-primary">
                Découvrir nos services
                <ArrowRight size={16} />
              </Link>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-2 text-xs text-white backdrop-blur">
                <strong>25+</strong> ans d&apos;expérience
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
