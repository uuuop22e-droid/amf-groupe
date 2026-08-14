"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/lib/site";

const prestations = [
  "Nettoyage d'immeubles",
  "Nettoyage d'écoles",
  "Nettoyage médical et commercial",
  "Nettoyage après travaux",
  "Nettoyage des vitres",
  "Nettoyage de bureaux",
  "Autre demande",
];

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const phone = String(data.get("phone") ?? "");
    const prestation = String(data.get("prestation") ?? "");
    const message = String(data.get("message") ?? "");

    const subject = `Demande de contact — ${name || "site AMF Groupe"}`;
    const body = [
      `Nom / société : ${name}`,
      `Email : ${email}`,
      `Téléphone : ${phone}`,
      `Type de prestation : ${prestation}`,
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
      <div className="flex flex-col items-start gap-3 rounded-3xl border border-black/5 bg-brand-light p-8">
        <CheckCircle2 className="text-brand" size={28} />
        <h3 className="font-display text-xl font-semibold text-ink">
          Votre client email va s&apos;ouvrir
        </h3>
        <p className="text-sm leading-relaxed text-muted">
          Il ne vous reste plus qu&apos;à envoyer le message pré-rempli à{" "}
          {siteConfig.email}. Vous pouvez aussi nous appeler directement au{" "}
          {siteConfig.phone}.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-2 text-sm font-semibold text-brand hover:text-brand-dark"
        >
          Modifier le message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 gap-5 rounded-3xl border border-black/5 bg-white p-8 shadow-[0_1px_2px_rgba(16,32,45,0.04)] sm:grid-cols-2"
    >
      <Field label="Nom / société" name="name" required className="sm:col-span-2" />
      <Field label="Email" name="email" type="email" required />
      <Field label="Téléphone" name="phone" type="tel" />

      <label className="flex flex-col gap-2 text-sm font-medium text-ink sm:col-span-2">
        Type de prestation
        <select
          name="prestation"
          defaultValue=""
          className="rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-ink outline-none transition-all focus:border-brand focus:ring-4 focus:ring-brand/10"
        >
          <option value="" disabled>
            Sélectionnez une prestation
          </option>
          {prestations.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2 text-sm font-medium text-ink sm:col-span-2">
        Message
        <textarea
          name="message"
          rows={5}
          required
          className="resize-none rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-ink outline-none transition-all focus:border-brand focus:ring-4 focus:ring-brand/10"
          placeholder="Décrivez-nous votre besoin en quelques mots..."
        />
      </label>

      <button type="submit" className="btn-primary sm:col-span-2 sm:w-fit">
        Envoyer le message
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
        className="rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-ink outline-none transition-all focus:border-brand focus:ring-4 focus:ring-brand/10"
      />
    </label>
  );
}
