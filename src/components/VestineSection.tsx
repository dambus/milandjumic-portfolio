"use client";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const vestine = [
  {
    naziv: "React / Next.js",
    opis: "Komponente, App Router, Server Components, optimizacija.",
  },
  {
    naziv: "Tailwind CSS",
    opis: "Utility-first stilovi, dizajn sistemi, responsivnost.",
  },
  {
    naziv: "Supabase",
    opis: "Baza podataka, autentifikacija, real-time, storage.",
  },
  {
    naziv: "AI & Automatizacija",
    opis: "Integracija jezičkih modela, automatizacija workflow-a, API.",
  },
];

export default function VestineSection() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section
      id="vestine"
      className="py-24 md:py-32 px-6 max-w-6xl mx-auto border-t border-base-600"
      aria-labelledby="vestine-heading"
    >
      <div className="grid md:grid-cols-[2fr_3fr] gap-12 md:gap-20 items-start">
        {/* Left: heading */}
        <div>
          <h2
            id="vestine-heading"
            className="font-display font-700 text-3xl md:text-4xl text-neutral-100 leading-tight"
          >
            Veštine
          </h2>
        </div>

        {/* Right: skill pairs grid */}
        <div
          ref={ref}
          className="reveal grid grid-cols-1 sm:grid-cols-2 gap-px bg-base-600 border border-base-600 rounded overflow-hidden"
        >
          {vestine.map((v) => (
            <div
              key={v.naziv}
              className="bg-base-900 p-6 hover:bg-base-800 transition-colors duration-200"
            >
              <h3 className="font-mono text-sm text-accent-500 mb-2 font-500">
                {v.naziv}
              </h3>
              <p className="text-neutral-400 text-sm leading-relaxed">{v.opis}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
