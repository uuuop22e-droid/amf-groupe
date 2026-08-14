import type { Metadata } from "next";
import { Phone, Clock, ShieldCheck } from "lucide-react";
import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/SplitReveal";
import DevisWizard from "@/components/DevisWizard";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Demander un devis gratuit",
  description:
    "Demandez votre devis gratuit et sans engagement pour le nettoyage professionnel de vos bureaux, immeubles, écoles ou commerces à Bruxelles et en Wallonie.",
};

const perks = [
  {
    icon: ShieldCheck,
    title: "Sans engagement",
    text: "Un devis clair, sans obligation.",
  },
  {
    icon: Clock,
    title: "Réponse rapide",
    text: "Une réponse personnalisée, sous peu de jours.",
  },
  {
    icon: Phone,
    title: "Un contact direct",
    text: siteConfig.phone,
  },
];

export default function DevisPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-20 lg:py-28">
      <div className="text-center">
        <Reveal>
          <p className="eyebrow justify-center">Demander un devis</p>
        </Reveal>
        <SplitReveal
          as="h1"
          delay={100}
          className="mt-4 font-display text-4xl leading-tight font-bold text-ink lg:text-5xl"
          text="Un espace impeccable commence ici."
        />
        <Reveal delay={140}>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted">
            Quelques étapes rapides pour cerner votre besoin : nous vous
            recontactons avec une offre personnalisée et sans engagement.
          </p>
        </Reveal>
      </div>

      <Reveal delay={200} className="mx-auto mt-10 flex max-w-lg flex-wrap items-center justify-center gap-x-8 gap-y-3">
        {perks.map((perk) => (
          <div key={perk.title} className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-light text-brand">
              <perk.icon size={15} />
            </span>
            <span className="text-xs text-muted">
              <span className="block font-semibold text-ink">{perk.title}</span>
              {perk.text}
            </span>
          </div>
        ))}
      </Reveal>

      <Reveal delay={280} className="mt-12">
        <DevisWizard />
      </Reveal>
    </section>
  );
}
