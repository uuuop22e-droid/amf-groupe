"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { Menu, X, ArrowRight } from "lucide-react";
import { navLinks } from "@/lib/site";

export default function HomeNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [open]);

  return (
    // No backdrop-filter/transform on this element itself — see Header.tsx
    // for why that would break the drawer's `fixed` positioning below.
    <div className="absolute inset-x-0 top-0 z-30 h-[72px] md:h-[84px]">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link
          href="/"
          className="font-display text-sm font-bold tracking-[0.16em] text-white [text-shadow:0_1px_12px_rgba(0,0,0,0.45)] md:text-base"
        >
          AMF <span className="text-white/70">GROUPE</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-white/80 [text-shadow:0_1px_8px_rgba(0,0,0,0.4)] transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/devis"
            className="hidden items-center gap-1.5 rounded-full border border-white/30 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-ink sm:inline-flex"
          >
            Demander un devis
            <ArrowRight size={13} />
          </Link>

          <button
            type="button"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        className={clsx(
          "fixed inset-x-0 top-[72px] bottom-0 bg-white transition-all duration-300 ease-out md:hidden",
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        )}
      >
        <nav className="flex flex-col gap-1 px-6 pt-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="border-b border-black/5 py-4 font-display text-xl font-medium text-ink"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/devis"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-brand px-6 py-3.5 text-base font-semibold text-white"
          >
            Demander un devis
          </Link>
        </nav>
      </div>
    </div>
  );
}
