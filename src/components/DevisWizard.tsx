"use client";

import { useState } from "react";
import clsx from "clsx";
import { ArrowLeft, ArrowRight, Check, CheckCircle2 } from "lucide-react";
import { services, siteConfig } from "@/lib/site";

const companyTypes = [
  "PME / indépendant",
  "Grande entreprise",
  "Commerce / boutique",
  "Syndic / copropriété",
  "École / crèche",
  "Cabinet médical",
  "Autre",
];

const buildingTypes = [
  "Bureaux",
  "Immeuble (communs)",
  "Commerce",
  "École / crèche",
  "Cabinet médical",
  "Autre",
];

const surfaces = [
  "Moins de 100 m²",
  "100 - 300 m²",
  "300 - 600 m²",
  "600 - 1000 m²",
  "Plus de 1000 m²",
];

const frequencies = [
  "Ponctuelle",
  "Hebdomadaire",
  "Plusieurs fois par semaine",
  "Quotidienne",
  "À définir ensemble",
];

const steps = [
  "Entreprise",
  "Locaux",
  "Surface",
  "Fréquence",
  "Services",
  "Coordonnées",
  "Envoi",
];

type WizardData = {
  companyType: string;
  buildingType: string;
  surface: string;
  frequency: string;
  services: string[];
  name: string;
  company: string;
  email: string;
  phone: string;
  address: string;
  message: string;
};

const initialData: WizardData = {
  companyType: "",
  buildingType: "",
  surface: "",
  frequency: "",
  services: [],
  name: "",
  company: "",
  email: "",
  phone: "",
  address: "",
  message: "",
};

function OptionGrid({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => onChange(opt)}
          className={clsx(
            "flex items-center justify-between rounded-2xl border px-5 py-4 text-left text-sm font-medium transition-colors",
            value === opt
              ? "border-brand bg-brand-light text-ink"
              : "border-black/10 text-ink/75 hover:border-brand/40"
          )}
        >
          {opt}
          <span
            className={clsx(
              "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors",
              value === opt ? "border-brand bg-brand text-white" : "border-black/15"
            )}
          >
            {value === opt && <Check size={12} />}
          </span>
        </button>
      ))}
    </div>
  );
}

export default function DevisWizard() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<WizardData>(initialData);
  const [sent, setSent] = useState(false);

  const canAdvance =
    (step === 0 && data.companyType) ||
    (step === 1 && data.buildingType) ||
    (step === 2 && data.surface) ||
    (step === 3 && data.frequency) ||
    step === 4 ||
    (step === 5 && data.name && data.email) ||
    step === 6;

  function toggleService(title: string) {
    setData((d) => ({
      ...d,
      services: d.services.includes(title)
        ? d.services.filter((s) => s !== title)
        : [...d.services, title],
    }));
  }

  function handleSubmit() {
    const subject = `Demande de devis — ${data.company || data.name || "site AMF Groupe"}`;
    const body = [
      `Type d'entreprise : ${data.companyType}`,
      `Type de locaux : ${data.buildingType}`,
      `Surface approximative : ${data.surface}`,
      `Fréquence souhaitée : ${data.frequency}`,
      `Service(s) souhaité(s) : ${data.services.join(", ") || "—"}`,
      "",
      `Nom : ${data.name}`,
      `Société : ${data.company}`,
      `Email : ${data.email}`,
      `Téléphone : ${data.phone}`,
      `Adresse du site à nettoyer : ${data.address}`,
      "",
      "Message :",
      data.message,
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
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-black/5 bg-white p-8 shadow-[0_1px_2px_rgba(16,32,45,0.04)] lg:p-10">
      {/* Progress */}
      <div className="mb-8 flex items-center gap-2">
        {steps.map((label, i) => (
          <div key={label} className="flex flex-1 flex-col gap-2">
            <div
              className={clsx(
                "h-1 rounded-full transition-colors",
                i <= step ? "bg-brand" : "bg-black/10"
              )}
            />
          </div>
        ))}
      </div>
      <p className="mb-8 text-xs font-semibold tracking-[0.14em] text-muted uppercase">
        Étape {step + 1} / {steps.length} — {steps[step]}
      </p>

      <div key={step} className="animate-fade-up">
        {step === 0 && (
          <fieldset>
            <legend className="mb-5 font-display text-xl font-semibold text-ink">
              Quel type d&apos;entreprise êtes-vous ?
            </legend>
            <OptionGrid
              options={companyTypes}
              value={data.companyType}
              onChange={(v) => setData((d) => ({ ...d, companyType: v }))}
            />
          </fieldset>
        )}

        {step === 1 && (
          <fieldset>
            <legend className="mb-5 font-display text-xl font-semibold text-ink">
              Quel type de locaux souhaitez-vous entretenir ?
            </legend>
            <OptionGrid
              options={buildingTypes}
              value={data.buildingType}
              onChange={(v) => setData((d) => ({ ...d, buildingType: v }))}
            />
          </fieldset>
        )}

        {step === 2 && (
          <fieldset>
            <legend className="mb-5 font-display text-xl font-semibold text-ink">
              Quelle est la surface approximative ?
            </legend>
            <OptionGrid
              options={surfaces}
              value={data.surface}
              onChange={(v) => setData((d) => ({ ...d, surface: v }))}
            />
          </fieldset>
        )}

        {step === 3 && (
          <fieldset>
            <legend className="mb-5 font-display text-xl font-semibold text-ink">
              Quelle fréquence souhaitez-vous ?
            </legend>
            <OptionGrid
              options={frequencies}
              value={data.frequency}
              onChange={(v) => setData((d) => ({ ...d, frequency: v }))}
            />
          </fieldset>
        )}

        {step === 4 && (
          <fieldset>
            <legend className="mb-5 font-display text-xl font-semibold text-ink">
              Quels services recherchez-vous ?
            </legend>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {services.map((s) => (
                <label
                  key={s.slug}
                  className="flex cursor-pointer items-center gap-3 rounded-2xl border border-black/10 px-5 py-4 text-sm font-medium text-ink/80 transition-colors has-[:checked]:border-brand has-[:checked]:bg-brand-light has-[:checked]:text-ink"
                >
                  <input
                    type="checkbox"
                    checked={data.services.includes(s.title)}
                    onChange={() => toggleService(s.title)}
                    className="h-4 w-4 accent-brand"
                  />
                  {s.title}
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {step === 5 && (
          <fieldset>
            <legend className="mb-5 font-display text-xl font-semibold text-ink">
              Vos coordonnées
            </legend>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <TextField label="Nom" value={data.name} onChange={(v) => setData((d) => ({ ...d, name: v }))} required />
              <TextField label="Société" value={data.company} onChange={(v) => setData((d) => ({ ...d, company: v }))} />
              <TextField label="Email" type="email" value={data.email} onChange={(v) => setData((d) => ({ ...d, email: v }))} required />
              <TextField label="Téléphone" type="tel" value={data.phone} onChange={(v) => setData((d) => ({ ...d, phone: v }))} />
              <TextField
                label="Adresse du site à nettoyer"
                value={data.address}
                onChange={(v) => setData((d) => ({ ...d, address: v }))}
                className="sm:col-span-2"
              />
            </div>
          </fieldset>
        )}

        {step === 6 && (
          <fieldset>
            <legend className="mb-5 font-display text-xl font-semibold text-ink">
              Un mot sur votre projet ?
            </legend>
            <textarea
              value={data.message}
              onChange={(e) => setData((d) => ({ ...d, message: e.target.value }))}
              rows={4}
              placeholder="Précisez-nous le contexte de votre demande (facultatif)..."
              className="w-full resize-none rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-ink outline-none transition-all focus:border-brand focus:ring-4 focus:ring-brand/10"
            />

            <div className="mt-6 space-y-2 rounded-2xl bg-surface p-5 text-sm text-ink/75">
              <p><strong className="text-ink">Entreprise :</strong> {data.companyType || "—"}</p>
              <p><strong className="text-ink">Locaux :</strong> {data.buildingType || "—"} · {data.surface || "—"}</p>
              <p><strong className="text-ink">Fréquence :</strong> {data.frequency || "—"}</p>
              <p><strong className="text-ink">Services :</strong> {data.services.join(", ") || "—"}</p>
              <p><strong className="text-ink">Contact :</strong> {data.name || "—"} · {data.email || "—"}</p>
            </div>
          </fieldset>
        )}

        <div className="mt-9 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className={clsx(
              "inline-flex items-center gap-1.5 text-sm font-semibold text-ink/60 transition-colors hover:text-ink",
              step === 0 && "pointer-events-none opacity-0"
            )}
          >
            <ArrowLeft size={15} />
            Précédent
          </button>

          {step < steps.length - 1 ? (
            <button
              type="button"
              disabled={!canAdvance}
              onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
              className="btn-primary disabled:cursor-not-allowed disabled:opacity-40"
            >
              Suivant
              <ArrowRight size={16} />
            </button>
          ) : (
            <button type="button" onClick={handleSubmit} className="btn-primary">
              Demander mon devis
              <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function TextField({
  label,
  value,
  onChange,
  type = "text",
  required,
  className,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  className?: string;
}) {
  return (
    <label className={clsx("flex flex-col gap-2 text-sm font-medium text-ink", className)}>
      {label}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-ink outline-none transition-all focus:border-brand focus:ring-4 focus:ring-brand/10"
      />
    </label>
  );
}
