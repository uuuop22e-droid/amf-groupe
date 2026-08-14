import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import clsx from "clsx";
import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/SplitReveal";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nos services de nettoyage professionnel",
  description:
    "Nettoyage d'immeubles, d'écoles, de bureaux, de vitres, après travaux et espaces médicaux ou commerciaux : découvrez les services de nettoyage professionnel d'AMF Groupe à Bruxelles et en Wallonie.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-black/5 bg-surface px-6 pt-20 pb-16 lg:px-10 lg:pt-28 lg:pb-24">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <p className="eyebrow justify-center">Nos services</p>
          </Reveal>
          <SplitReveal
            as="h1"
            delay={100}
            className="mt-4 font-display text-4xl leading-tight font-bold text-ink lg:text-5xl"
            text="Des solutions de nettoyage adaptées à chaque environnement professionnel."
          />
          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted">
              Immeubles, écoles, bureaux, commerces ou cabinets médicaux :
              AMF Groupe adapte ses équipes, ses produits et ses horaires à
              la réalité de chaque site, avec la même exigence de propreté.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="flex flex-col gap-24 lg:gap-32">
          {services.map((service, index) => {
            const reversed = index % 2 === 1;
            return (
              <article
                key={service.slug}
                id={service.slug}
                className={clsx(
                  "grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16",
                  reversed && "lg:[direction:rtl]"
                )}
              >
                <Reveal className="group relative aspect-[4/3] w-full overflow-hidden rounded-3xl ring-1 ring-black/[0.06] lg:[direction:ltr]">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 ring-1 ring-inset ring-white/10 transition-colors duration-500 group-hover:ring-brand/30" />
                </Reveal>

                <Reveal
                  delay={120}
                  className="lg:[direction:ltr]"
                >
                  <span className="font-display text-4xl font-medium text-brand/70">
                    {service.number}
                  </span>
                  <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-ink lg:text-[2.25rem]">
                    {service.title}
                  </h2>
                  <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted lg:text-base">
                    {service.description}
                  </p>

                  <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {service.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2.5 text-sm text-ink/80"
                      >
                        <Check
                          size={16}
                          className="mt-0.5 shrink-0 text-brand"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/devis"
                    className="btn-primary mt-9 w-fit"
                  >
                    Demander un devis
                    <ArrowRight size={16} />
                  </Link>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-t border-black/5 bg-ink px-6 py-20 text-center lg:px-10">
        <Reveal className="mx-auto max-w-2xl">
          <h2 className="font-display text-3xl font-bold text-white lg:text-4xl">
            Un besoin qui ne figure pas dans la liste ?
          </h2>
          <p className="mt-4 text-white/70">
            Chaque site a ses particularités. Parlez-nous de votre projet,
            nous construisons une offre sur mesure.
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
