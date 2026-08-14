"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { services, siteConfig } from "@/lib/site";

const buildingTypes = [
  "Bureaux / entreprise",
  "Immeuble à appartements",
  "École / crèche",
  "Commerce / centre commercial",
  "Cabinet médical",
  "Autre",
];

const frequencies = [
  "Ponctuelle",
  "Hebdomadaire",
  "Plusieurs fois par semaine",
  "Quotidienne",
  "À définir ensemble",
];

export default function DevisForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    const selectedServices = services
      .filter((s) => data.get(`service-${s.slug}`))
      .map((s) => s.title);

    const name = String(data.get("name") ?? "");
    const company = String(data.get("company") ?? "");
    const email = String(data.get("email") ?? "");
    const phone = String(data.get("phone") ?? "");
    const address = String(data.get("address") ?? "");
    const buildingType = String(data.get("buildingType") ?? "");
    const frequency = String(data.get("frequency") ?? "");
    const surface = String(data.get("surface") ?? "");
    const message = String(data.get("message") ?? "");

    const subject = `Demande de devis — ${company || name || "site AMF Groupe"}`;
    const body = [
      `Nom : ${name}`,
      `Société : ${company}`,
      `Email : ${email}`,
      `Téléphone : ${phone}`,
      `Adresse du site à nettoyer : ${address}`,
      `Type de bâtiment : ${buildingType}`,
      `Service(s) souhaité(s) : ${selectedServices.join(", ") || "—"}`,
      `Fréquence souhaitée : ${frequency}`,
      `Surface approximative : ${surface}`,
      "",
      "Message :",
      message,
    ].join("\n");

    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex flex-col items-start gap-3 rounded-3xl border border-black/5 bg-brand-light p-8 lg:p-10">
        <CheckCircle2 className="text-brand" size={28} />
        <h3 className="font-display text-xl font-semibold text-ink">
          Votre client email va s&apos;ouvrir
        </h3>
        <p className="text-sm leading-relaxed text-muted">
          Envoyez le message pré-rempli à {siteConfig.email} et nous
          revenons vers vous avec une réponse personnalisée. Vous pouvez
          aussi nous appeler directement au {siteConfig.phone}.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-2 text-sm font-semibold text-brand hover:text-brand-dark"
        >
          Modifier la demande
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 gap-6 rounded-3xl border border-black/5 bg-white p-8 shadow-[0_1px_2px_rgba(16,32,45,0.04)] lg:p-10"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Nom" name="name" required />
        <Field label="Société" name="company" />
        <Field label="Email" name="email" type="email" required />
        <Field label="Téléphone" name="phone" type="tel" required />
        <Field
          label="Adresse du site à nettoyer"
          name="address"
          className="sm:col-span-2"
        />

        <label className="flex flex-col gap-2 text-sm font-medium text-ink">
          Type de bâtiment
          <select
            name="buildingType"
            defaultValue=""
            className="rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
          >
            <option value="" disabled>
              Sélectionnez un type
            </option>
            {buildingTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-ink">
          Fréquence souhaitée
          <select
            name="frequency"
            defaultValue=""
            className="rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
          >
            <option value="" disabled>
              Sélectionnez une fréquence
            </option>
            {frequencies.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </label>

        <Field
          label="Surface approximative (m²)"
          name="surface"
          className="sm:col-span-2"
        />
      </div>

      <fieldset>
        <legend className="text-sm font-medium text-ink">
          Service(s) souhaité(s)
        </legend>
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {services.map((service) => (
            <label
              key={service.slug}
              className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-black/10 px-4 py-3 text-sm text-ink transition-colors has-[:checked]:border-brand has-[:checked]:bg-brand-light"
            >
              <input
                type="checkbox"
                name={`service-${service.slug}`}
                className="h-4 w-4 accent-brand"
              />
              {service.title}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="flex flex-col gap-2 text-sm font-medium text-ink">
        Message
        <textarea
          name="message"
          rows={5}
          className="resize-none rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
          placeholder="Précisez-nous le contexte de votre demande..."
        />
      </label>

      <button type="submit" className="btn-primary w-fit">
        Demander mon devis
        <ArrowRight size={16} />
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  className,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  className?: string;
}) {
  return (
    <label className={`flex flex-col gap-2 text-sm font-medium text-ink ${className ?? ""}`}>
      {label}
      <input
        name={name}
        type={type}
        required={required}
        className="rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
      />
    </label>
  );
}
