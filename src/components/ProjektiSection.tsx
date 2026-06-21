"use client";
import { ArrowUpRight } from "@phosphor-icons/react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const projekti = [
  {
    slug: null,
    href: "https://aisistent.rs",
    naziv: "AIsistent",
    opis: "Generator pravnih dokumenata i poslovnih alata za srpsko tržište - ugovori, HR dokumenti, poslovna komunikacija, generisani uz pomoć AI-ja za nekoliko minuta umesto sati.",
    tag: "AI & Automatizacija",
    bg: "bg-base-700",
    featured: true,
    live: true,
  },
  {
    slug: null,
    href: "https://cmtech.rs",
    naziv: "Comita Technics",
    opis: "Korporativni sajt za EPC i inženjering kompaniju u sektoru energetike - projektovanje, izgradnja i održavanje energetske infrastrukture.",
    tag: "Web sajt",
    bg: "bg-base-800",
    featured: false,
    live: true,
  },
  {
    slug: null,
    href: null,
    naziv: "Sledeći projekat",
    opis: "Nova saradnja je u pripremi - vratite se uskoro.",
    tag: "Uskoro",
    bg: "bg-base-900",
    featured: false,
    live: false,
  },
];

export default function ProjektiSection() {
  const headingRef = useScrollReveal<HTMLDivElement>();
  const gridRef = useScrollReveal<HTMLDivElement>(100);

  return (
    <section
      id="projekti"
      className="py-24 md:py-32 px-6 max-w-6xl mx-auto border-t border-base-600"
      aria-labelledby="projekti-heading"
    >
      <div ref={headingRef} className="reveal mb-12">
        <span className="font-mono text-xs tracking-widest text-neutral-600 uppercase block mb-3">
          Odabrani radovi
        </span>
        <h2
          id="projekti-heading"
          className="font-display font-700 text-3xl md:text-4xl text-neutral-100"
        >
          Projekti
        </h2>
      </div>

      <div ref={gridRef} className="reveal grid md:grid-cols-2 gap-4">
        {projekti.filter((p) => p.featured).map((p) => (
          <ProjectCard key={p.naziv} project={p} className="md:col-span-2" />
        ))}
        {projekti.filter((p) => !p.featured).map((p) => (
          <ProjectCard key={p.naziv} project={p} />
        ))}
      </div>
    </section>
  );
}

type Projekat = (typeof projekti)[number];

function ProjectCard({
  project,
  className = "",
}: {
  project: Projekat;
  className?: string;
}) {
  const isComingSoon = !project.live;

  if (isComingSoon) {
    return (
      <div
        className={`${project.bg} border border-dashed border-base-600 rounded p-6 md:p-8 ${className}`}
        aria-label={project.naziv}
      >
        <span className="font-mono text-xs text-neutral-600 mb-3 block">
          {project.tag}
        </span>
        <h3 className="font-display font-500 text-lg text-neutral-600 mb-3">
          {project.naziv}
        </h3>
        <p className="text-neutral-600 text-sm leading-relaxed">
          {project.opis}
        </p>
      </div>
    );
  }

  return (
    <a
      href={project.href!}
      target="_blank"
      rel="noopener noreferrer"
      className={`group block ${project.bg} border border-base-600 rounded p-6 md:p-8 hover:border-neutral-400 transition-colors duration-200 ${className}`}
      aria-label={`${project.naziv} - otvori projekat`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <span className="font-mono text-xs text-neutral-600 mb-3 block">
            {project.tag}
          </span>
          <h3 className="font-display font-500 text-lg md:text-xl text-neutral-100 mb-3">
            {project.featured && project.naziv === "AIsistent" ? (
              <>
                <span className="text-accent-500">AI</span>
                <span>sistent</span>
              </>
            ) : (
              project.naziv
            )}
          </h3>
          <p className="text-neutral-400 text-sm leading-relaxed max-w-[55ch]">
            {project.opis}
          </p>
        </div>
        <ArrowUpRight
          size={16}
          className="text-neutral-600 group-hover:text-accent-500 transition-colors duration-200 shrink-0 mt-1"
        />
      </div>
    </a>
  );
}
