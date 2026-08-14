import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  PhoneCall,
  ScanSearch,
  FileText,
  SprayCan,
  ClipboardCheck,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/SplitReveal";

export const metadata: Metadata = {
  title: "Notre méthode",
  description:
    "Contact, analyse du besoin, devis personnalisé, intervention et suivi : découvrez la méthode de travail d'AMF Groupe pour un nettoyage professionnel sans surprise.",
};

const steps = [
  {
    number: "01",
    icon: PhoneCall,
    title: "Contact",
    text: "Vous prenez contact avec AMF Groupe par téléphone, email ou via notre formulaire de devis pour nous présenter votre besoin.",
  },
  {
    number: "02",
    icon: ScanSearch,
    title: "Analyse du besoin",
    text: "Nous évaluons la charge de travail, les surfaces concernées et les contraintes propres à votre site, sur place ou à distance.",
  },
  {
    number: "03",
    icon: FileText,
    title: "Devis",
    text: "Un devis complet, transparent et adapté à vos besoins vous est envoyé, sans engagement de votre part.",
  },
  {
    number: "04",
    icon: SprayCan,
    title: "Intervention",
    text: "Après validation, notre équipe intervient selon les modalités convenues, avec les produits et le matériel adaptés.",
  },
  {
    number: "05",
    icon: ClipboardCheck,
    title: "Suivi",
    text: "Nous restons à votre écoute pour ajuster la prestation dans le temps et garantir un résultat constant.",
  },
];

export default function MethodePage() {
  return (
    <>
      <section className="border-b border-black/5 bg-surface px-6 pt-20 pb-16 lg:px-10 lg:pt-28 lg:pb-24">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <p className="eyebrow justify-center">Notre méthode</p>
          </Reveal>
          <SplitReveal
            as="h1"
            delay={100}
            className="mt-4 font-display text-4xl leading-tight font-bold text-ink lg:text-5xl"
            text="Une méthode claire, du premier contact au suivi."
          />
          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted">
              Chaque collaboration démarre par une écoute attentive de vos
              besoins et se construit dans la durée, avec un suivi
              régulier de la qualité de nos interventions.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
        {/* Desktop horizontal timeline */}
        <div className="hidden lg:block">
          <div className="relative grid grid-cols-5 gap-6">
            <Reveal className="draw-line absolute top-6 right-0 left-0 h-px bg-gradient-to-r from-black/15 via-black/15 to-transparent">
              {null}
            </Reveal>
            {steps.map((step, i) => (
              <Reveal key={step.number} delay={i * 90} className="relative">
                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-black/10 bg-white text-brand shadow-sm">
                  <step.icon size={20} />
                </div>
                <p className="mt-6 font-display text-2xl font-medium text-brand/70">
                  {step.number}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {step.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Mobile / tablet vertical timeline */}
        <div className="flex flex-col lg:hidden">
          {steps.map((step, i) => (
            <Reveal key={step.number} delay={i * 90} className="relative flex gap-6 pb-12 last:pb-0">
              <div className="flex flex-col items-center">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-brand shadow-sm">
                  <step.icon size={20} />
                </div>
                {i < steps.length - 1 && (
                  <div className="mt-2 w-px flex-1 bg-black/10" />
                )}
              </div>
              <div className="pt-1.5">
                <p className="font-display text-2xl font-medium text-brand/70">
                  {step.number}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2.5 max-w-md text-sm leading-relaxed text-muted">
                  {step.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-black/5 bg-ink px-6 py-20 text-center lg:px-10">
        <Reveal className="mx-auto max-w-2xl">
          <h2 className="font-display text-3xl font-bold text-white lg:text-4xl">
            Prêt à démarrer la première étape ?
          </h2>
          <p className="mt-4 text-white/70">
            Contactez-nous ou demandez directement votre devis gratuit et
            sans engagement.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/devis" className="btn-white">
              Demander un devis
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/contact"
              className="btn text-white/85 hover:text-white"
            >
              Nous contacter
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
