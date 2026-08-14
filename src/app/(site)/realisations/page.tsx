import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import RealisationsGallery from "@/components/RealisationsGallery";

export const metadata: Metadata = {
  title: "Nos réalisations — Avant / Après en 360°",
  description:
    "Explorez en 360° la transformation d'espaces professionnels entretenus par AMF Groupe : bureaux, salles de réunion et espaces communs, avant et après intervention.",
};

export default function RealisationsPage() {
  return (
    <>
      <section className="border-b border-black/5 bg-surface px-6 pt-20 pb-16 lg:px-10 lg:pt-28 lg:pb-24">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <p className="eyebrow justify-center">Nos réalisations</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-ink lg:text-5xl">
              La preuve du résultat, en immersion.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted">
              Explorez librement chaque environnement à 360°, comparez
              l&apos;avant et l&apos;après, et découvrez le niveau de finition
              que nous visons sur chaque intervention.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
        <Reveal>
          <RealisationsGallery />
        </Reveal>
      </section>

      <section className="border-t border-black/5 bg-brand-dark px-6 py-20 text-center lg:px-10">
        <Reveal className="mx-auto max-w-2xl">
          <h2 className="font-display text-3xl font-bold text-white lg:text-4xl">
            Vous voulez ce résultat chez vous ?
          </h2>
          <p className="mt-4 text-white/70">
            Demandez votre devis gratuit et sans engagement, adapté à votre
            espace.
          </p>
          <Link href="/devis" className="btn-white mt-8 inline-flex">
            Demander un devis
            <ArrowRight size={16} />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
