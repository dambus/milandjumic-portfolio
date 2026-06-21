"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { List, X } from "@phosphor-icons/react";

const navLinks = [
  { label: "O meni", href: "#o-meni" },
  { label: "Projekti", href: "#projekti" },
  { label: "Veštine", href: "#vestine" },
  { label: "Kontakt", href: "#kontakt" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="absolute top-0 h-px w-full pointer-events-none"
      />
      <header
        className={`sticky top-0 z-50 transition-colors duration-300 ${
          scrolled
            ? "bg-base-900/95 backdrop-blur-sm border-b border-base-600"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto flex h-16 items-center justify-between px-6">
          <a
            href="#"
            className="group flex items-center gap-3"
            aria-label="Milan Đumić — početna"
          >
            <Image
              src="/logo-mark.svg"
              alt="Milan Đumić logo"
              width={28}
              height={28}
              className="shrink-0"
            />
            <span className="font-display text-sm tracking-wide text-neutral-100 transition-colors group-hover:text-accent-500">
              Milan Đumić
            </span>
          </a>

          <nav
            aria-label="Primarna navigacija"
            className="hidden items-center gap-8 md:flex"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-xs tracking-wider text-neutral-400 transition-colors duration-200 hover:text-neutral-100"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            className="text-neutral-400 transition-colors hover:text-neutral-100 md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Zatvori meni" : "Otvori meni"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <List size={20} />}
          </button>
        </div>

        {menuOpen && (
          <nav
            aria-label="Mobilna navigacija"
            className="bg-base-900/98 border-t border-base-600 md:hidden"
          >
            <ul className="flex flex-col gap-4 px-6 py-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-mono text-sm text-neutral-400 transition-colors hover:text-neutral-100"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
