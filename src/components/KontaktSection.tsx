"use client";
import { ArrowUpRight } from "@phosphor-icons/react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function KontaktSection() {
  const headingRef = useScrollReveal<HTMLDivElement>();
  const linksRef = useScrollReveal<HTMLDivElement>(120);

  return (
    <section
      id="kontakt"
      className="py-24 md:py-32 px-6 max-w-6xl mx-auto border-t border-base-600"
      aria-labelledby="kontakt-heading"
    >
      {/* Eyebrow + heading (2 of 2 allowed eyebrows) */}
      <div ref={headingRef} className="reveal">
        <span className="font-mono text-xs tracking-widest text-neutral-600 uppercase block mb-3">
          Započni saradnju
        </span>
        <h2
          id="kontakt-heading"
          className="font-display font-700 text-4xl md:text-6xl text-neutral-100 leading-tight max-w-lg"
        >
          Gradimo
          <br />
          <span className="text-accent-500">zajedno.</span>
        </h2>
      </div>

      <div ref={linksRef} className="reveal mt-12 flex flex-col sm:flex-row gap-4">
        <a
          href="mailto:placeholder@milandjumic.dev"
          className="group inline-flex items-center gap-2 px-6 py-3 bg-accent-500 text-base-900 font-display font-500 text-sm rounded hover:bg-accent-400 transition-colors duration-200 active:scale-[0.98]"
        >
          Pošalji poruku
          <ArrowUpRight
            size={14}
            className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
          />
        </a>

        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 px-6 py-3 border border-base-600 text-neutral-400 font-display font-500 text-sm rounded hover:border-neutral-400 hover:text-neutral-100 transition-colors duration-200 active:scale-[0.98]"
        >
          GitHub
          <ArrowUpRight
            size={14}
            className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
          />
        </a>
      </div>
    </section>
  );
}
