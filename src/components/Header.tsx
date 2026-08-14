"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile drawer whenever the route changes, and lock body
  // scroll while it's open so it never fights the page's own scroll
  // position (this is what breaks on most "menu after scroll" bugs).
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [open]);

  return (
    // NB: no backdrop-filter/transform on this element — either would make it
    // a containing block and break the drawer's `fixed` positioning below.
    <header className="sticky top-0 z-50 h-[72px] md:h-[88px] shrink-0">
      <div
        className={clsx(
          "h-full border-b transition-colors duration-300",
          scrolled || open
            ? "bg-white/95 backdrop-blur border-black/5 shadow-[0_1px_0_0_rgba(16,32,45,0.04)]"
            : "bg-white/80 backdrop-blur border-transparent"
        )}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link
            href="/"
            className="font-display text-lg font-bold tracking-[0.14em] text-ink"
          >
            AMF <span className="text-brand">GROUPE</span>
          </Link>

          <nav className="hidden md:flex items-center gap-9">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={clsx(
                    "relative py-2 text-[15px] font-medium transition-colors",
                    active ? "text-brand" : "text-ink/70 hover:text-ink"
                  )}
                >
                  {link.label}
                  <span
                    className={clsx(
                      "absolute -bottom-0.5 left-0 h-[2px] rounded-full bg-brand transition-all duration-300",
                      active ? "w-full" : "w-0"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/devis"
              className="hidden sm:inline-flex items-center rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-dark hover:shadow-md active:scale-[0.98]"
            >
              Demander un devis
            </Link>

            <button
              type="button"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-surface"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer — sibling of the blurred bar, still fixed to the viewport */}
      <div
        className={clsx(
          "md:hidden fixed inset-x-0 top-[72px] bottom-0 bg-white transition-all duration-300 ease-out",
          open
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-2 pointer-events-none"
        )}
      >
        <nav className="flex flex-col gap-1 px-6 pt-8">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "border-b border-black/5 py-4 text-xl font-display font-medium",
                  active ? "text-brand" : "text-ink"
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/devis"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-brand px-6 py-3.5 text-base font-semibold text-white"
          >
            Demander un devis
          </Link>
        </nav>
      </div>
    </header>
  );
}
