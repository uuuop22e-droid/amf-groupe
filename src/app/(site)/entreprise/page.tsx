import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  Users,
  SlidersHorizontal,
  Ruler,
  CalendarClock,
  ScanSearch,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/SplitReveal";
import SpotlightCard from "@/components/SpotlightCard";
import Counter from "@/components/Counter";

export const metadata: Metadata = {
  title: "Notre entreprise",
  description:
    "AMF Groupe, plus de 25 ans d'expérience dans le nettoyage professionnel à Bruxelles et en Wallonie. Découvrez notre équipe, nos valeurs et notre approche sur mesure.",
};

const values = [
  {
    icon: Sparkles,
    title: "25 ans d'expérience",
    text: "AMF Groupe dispose de plus de 25 années d'expérience dans le domaine du nettoyage professionnel.",
  },
  {
    icon: Users,
    title: "Une équipe professionnelle",
    text: "Une équipe qui travaille à temps plein, en équipe, pour garantir efficacité et régularité.",
  },
  {
    icon: SlidersHorizontal,
    title: "Une vraie flexibilité",
    text: "Horaires et produits utilisés sont adaptés aux contraintes et aux exigences de chaque client.",
  },
  {
    icon: Ruler,
    title: "Des solutions sur mesure",
    text: "Chaque intervention est pensée selon les besoins réels du client et la nature des surfaces à entretenir.",
  },
  {
    icon: CalendarClock,
    title: "Intervention régulière ou ponctuelle",
    text: "Possibilité d'intervenir à différents intervalles selon les besoins du client.",
  },
  {
    icon: ScanSearch,
    title: "Une attention aux détails",
    text: "Chaque recoin est soigneusement nettoyé afin d'obtenir un résultat impeccable.",
  },
];

type Stat =
  | { to: number; suffix: string; label: string }
  | { value: string; label: string };

const stats: Stat[] = [
  { to: 25, suffix: "+", label: "Années d'expérience" },
  { to: 6, suffix: "/7", label: "Jours d'intervention" },
  { value: "B2B", label: "Solutions professionnelles" },
  { value: "BXL & WAL", label: "Zone d'intervention" },
];

export default function EntreprisePage() {
  return (
    <>
      <section className="border-b border-black/5 bg-surface px-6 pt-20 pb-16 lg:px-10 lg:pt-28 lg:pb-24">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <p className="eyebrow justify-center">Notre entreprise</p>
          </Reveal>
          <SplitReveal
            as="h1"
            delay={100}
            className="mt-4 font-display text-4xl leading-tight font-bold text-ink lg:text-5xl"
            text="Une entreprise de nettoyage professionnelle, humaine et exigeante."
          />
          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted">
              Depuis plus de 25 ans, AMF Groupe accompagne les entreprises,
              collectivités et syndics d&apos;immeubles de Bruxelles et de
              Wallonie dans l&apos;entretien de leurs espaces.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl">
            <Image
              src="/images/entreprise-bureau.jpg"
              alt="Espace de bureau lumineux entretenu par AMF Groupe"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow">Depuis plus de 25 ans</p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-ink lg:text-[2.25rem]">
              Des espaces impeccables pour les professionnels.
            </h2>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted lg:text-base">
              AMF Groupe accompagne les entreprises, collectivités et
              syndics d&apos;immeubles dans l&apos;entretien et la propreté
              de leurs espaces. Grâce à une équipe expérimentée, nous
              proposons un nettoyage minutieux et adapté aux besoins réels
              de chaque client — bureaux, immeubles, écoles, commerces ou
              cabinets médicaux.
            </p>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted lg:text-base">
              Notre positionnement est clair&nbsp;: travailler exclusivement
              avec des professionnels, en construisant une relation de
              confiance durable plutôt qu&apos;une simple prestation
              ponctuelle.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-surface px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <p className="eyebrow">Notre équipe</p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-ink lg:text-[2.25rem]">
              Une équipe engagée, disponible 6 jours sur 7.
            </h2>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted lg:text-base">
              Notre équipe travaille à temps plein afin de garantir la même
              rigueur et la même régularité à chaque intervention. Les
              horaires et les produits utilisés sont adaptés aux
              contraintes et aux exigences propres à chaque client — y
              compris vos marques de préférence.
            </p>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted lg:text-base">
              Que l&apos;intervention soit régulière ou ponctuelle, nous nous
              organisons pour intervenir aux moments qui conviennent le
              mieux à votre activité.
            </p>
          </Reveal>
          <Reveal
            delay={120}
            className="order-1 relative aspect-[4/3] w-full overflow-hidden rounded-3xl lg:order-2"
          >
            <Image
              src="/images/entreprise-espace.jpg"
              alt="Équipe AMF Groupe intervenant dans un espace professionnel"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center">Pourquoi AMF Groupe</p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-ink lg:text-4xl">
            Une approche professionnelle, à chaque intervention.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value, i) => (
            <Reveal key={value.title} delay={i * 60}>
              <SpotlightCard className="group rounded-2xl border border-black/5 bg-white p-7 shadow-[0_1px_2px_rgba(16,32,45,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgba(169,129,44,0.35)]">
                <div className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                  <value.icon size={20} />
                </div>
                <h3 className="relative mt-5 font-display text-lg font-semibold text-ink">
                  {value.title}
                </h3>
                <p className="relative mt-2.5 text-sm leading-relaxed text-muted">
                  {value.text}
                </p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-black/5 bg-ink px-6 py-16 lg:px-10">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 80} className="text-center">
              <p className="font-display text-3xl font-bold text-white lg:text-4xl">
                {"to" in stat ? (
                  <>
                    <Counter to={stat.to} />
                    {stat.suffix}
                  </>
                ) : (
                  stat.value
                )}
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.12em] text-white/60 lg:text-sm">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 text-center lg:px-10 lg:py-28">
        <Reveal className="mx-auto max-w-2xl">
          <h2 className="font-display text-3xl font-bold text-ink lg:text-4xl">
            Envie de travailler avec une équipe de confiance ?
          </h2>
          <p className="mt-4 text-muted">
            Parlons de votre projet et construisons ensemble une solution de
            nettoyage adaptée à votre activité.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/devis" className="btn-primary">
              Demander un devis
              <ArrowRight size={16} />
            </Link>
            <Link href="/contact" className="btn-outline">
              Nous contacter
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
