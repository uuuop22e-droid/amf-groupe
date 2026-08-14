"use client";

import Link from "next/link";
import { useState } from "react";
import clsx from "clsx";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/entreprise", label: "Entreprise" },
  { href: "/methode", label: "Méthode" },
  { href: "/contact", label: "Contact" },
  { href: "/devis", label: "Devis" },
];

/**
 * Fully transparent header meant to sit on top of the video entrance
 * experience: just the logo and a hamburger, no background bar. The menu
 * it opens is a small semi-transparent panel (not a full-screen sheet) so
 * the video stays visible behind and around it. Links stagger in on open,
 * adapted from React Bits' staggered-menu pattern.
 */
export default function VideoExperienceHeader() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed inset-x-0 top-0 z-[100]">
      <div className="flex items-center justify-between px-6 py-5 md:px-10">
        <Link
          href="/"
          className="font-display text-sm font-semibold tracking-[0.16em] text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.5)] md:text-base"
        >
          AMF <span className="text-white/70">GROUPE</span>
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center text-white [filter:drop-shadow(0_1px_6px_rgba(0,0,0,0.5))]"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div
        className={clsx(
          "absolute top-[64px] right-6 w-56 origin-top-right rounded-2xl border border-white/15 bg-black/45 p-2 backdrop-blur-md transition-all duration-300 md:right-10",
          open ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"
        )}
      >
        <nav className="flex flex-col">
          {links.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={clsx(
                "rounded-xl px-4 py-2.5 text-sm font-medium text-white/90 transition-all duration-300 hover:bg-white/10 hover:text-white",
                open ? "translate-x-0 opacity-100" : "translate-x-2 opacity-0"
              )}
              style={{ transitionDelay: open ? `${i * 40}ms` : "0ms" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
