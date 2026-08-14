import type { Metadata } from "next";
import Image from "next/image";
import { Phone, Mail, MapPin, Building2 } from "lucide-react";
import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/SplitReveal";
import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez AMF Groupe pour toute demande liée au nettoyage professionnel à Bruxelles et en Wallonie. Téléphone, email et formulaire de contact.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow">Contact</p>
          </Reveal>
          <SplitReveal
            as="h1"
            delay={100}
            className="mt-4 font-display text-4xl leading-tight font-bold text-ink lg:text-5xl"
            text="Parlons de votre projet."
          />
          <Reveal delay={140}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
              Une question, un besoin ponctuel ou un projet de collaboration
              durable&nbsp;? Notre équipe vous répond rapidement.
            </p>
          </Reveal>

          <Reveal delay={200} className="relative mt-10 aspect-[16/10] w-full overflow-hidden rounded-3xl">
            <Image
              src="/images/contact-documents.jpg"
              alt="Préparation d'un dossier client chez AMF Groupe"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Reveal delay={260}>
              <InfoItem icon={Phone} label="Téléphone" href={siteConfig.phoneHref}>
                {siteConfig.phone}
              </InfoItem>
            </Reveal>
            <Reveal delay={310}>
              <InfoItem icon={Mail} label="Email" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
              </InfoItem>
            </Reveal>
            <Reveal delay={360}>
              <InfoItem icon={MapPin} label="Adresse">
                {siteConfig.addressLine1}
                <br />
                {siteConfig.addressLine2}
              </InfoItem>
            </Reveal>
            <Reveal delay={410}>
              <InfoItem icon={Building2} label="TVA">
                {siteConfig.vat}
              </InfoItem>
            </Reveal>
          </div>
        </div>

        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

function InfoItem({
  icon: Icon,
  label,
  href,
  children,
}: {
  icon: typeof Phone;
  label: string;
  href?: string;
  children: React.ReactNode;
}) {
  const content = (
    <div className="group flex items-start gap-3 rounded-2xl border border-black/5 bg-surface p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-[0_12px_30px_-18px_rgba(169,129,44,0.4)]">
      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-brand shadow-sm transition-colors group-hover:bg-brand group-hover:text-white">
        <Icon size={17} />
      </span>
      <span>
        <span className="block text-xs font-semibold uppercase tracking-[0.1em] text-muted/80">
          {label}
        </span>
        <span className="mt-1 block text-sm leading-relaxed text-ink">
          {children}
        </span>
      </span>
    </div>
  );

  return href ? (
    <a href={href} className="block">
      {content}
    </a>
  ) : (
    content
  );
}
