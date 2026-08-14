import type { Metadata } from "next";
import { Phone, Clock, ShieldCheck } from "lucide-react";
import Reveal from "@/components/Reveal";
import DevisForm from "@/components/DevisForm";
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
    text: "Un devis clair, transparent, sans obligation de votre part.",
  },
  {
    icon: Clock,
    title: "Réponse rapide",
    text: "Une réponse personnalisée selon vos besoins, sous peu de jours.",
  },
  {
    icon: Phone,
    title: "Un contact direct",
    text: `Vous pouvez aussi nous joindre au ${siteConfig.phone}.`,
  },
];

export default function DevisPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow">Demander un devis</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-ink lg:text-5xl">
              Un espace impeccable commence ici.
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
              Décrivez-nous votre projet en quelques informations : nous
              vous recontactons avec une offre personnalisée et sans
              engagement.
            </p>
          </Reveal>

          <Reveal delay={200} className="mt-10 flex flex-col gap-4">
            {perks.map((perk) => (
              <div key={perk.title} className="flex items-start gap-3.5">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand">
                  <perk.icon size={18} />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-ink">
                    {perk.title}
                  </span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-muted">
                    {perk.text}
                  </span>
                </span>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal delay={120}>
          <DevisForm />
        </Reveal>
      </div>
    </section>
  );
}
