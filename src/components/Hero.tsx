"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const PARALLAX_RATIO = 0.2;
const MAX_SHIFT_PX = 40;

export default function Hero() {
  const headlineRef = useScrollReveal<HTMLDivElement>(0);
  const subRef = useScrollReveal<HTMLParagraphElement>(120);
  const ctaRef = useScrollReveal<HTMLDivElement>(240);

  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const activeRef = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    if (!section || !bg) return;

    // Static — no animation, no initial offset
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tick = () => {
      const shift = Math.min(window.scrollY * PARALLAX_RATIO, MAX_SHIFT_PX);
      bg.style.transform = `translate3d(0, -${shift}px, 0)`;
      if (activeRef.current) rafRef.current = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        activeRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          cancelAnimationFrame(rafRef.current);
        }
      },
      { threshold: 0 }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative mx-auto flex min-h-dvh max-w-6xl flex-col justify-center overflow-hidden px-6 pb-24 pt-16"
      aria-label="Uvod"
    >
      {/* Background image wrapper — translated by parallax loop */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="absolute inset-0 will-change-transform"
      >
        {/* Mobile image */}
        <Image
          src="/images/hero-bg-mobile.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-top-right md:hidden"
        />
        {/* Desktop image */}
        <Image
          src="/images/hero-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-top-right hidden md:block"
        />
      </div>

      {/* Desktop scrim: horizontal gradient, text side opaque, node cluster side open */}
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden md:block bg-linear-to-r from-base-900/85 via-base-900/40 to-transparent"
      />

      {/* Mobile scrim: vertical gradient, image detail at top, text zone fades to solid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 md:hidden"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(13,13,15,0.2) 0%, rgba(13,13,15,0.75) 30%, rgba(13,13,15,0.95) 50%, #0D0D0F 65%)",
        }}
      />

      {/* Content — above image and scrims via stacking context */}
      <div className="relative max-w-3xl">
        <div ref={headlineRef} className="reveal">
          <span className="mb-6 block font-mono text-xs uppercase tracking-widest text-accent-500">
            milandjumic.dev
          </span>
          <h1 className="font-display text-5xl leading-[1.02] tracking-tight text-neutral-100 md:text-7xl">
            Milan
            <br />
            Đumić
          </h1>
        </div>

        <p
          ref={subRef}
          className="reveal mt-6 font-mono text-sm leading-relaxed text-accent-500 md:text-base"
        >
          Kod kao temelj, automatizacija kao alat.
        </p>

        <div ref={ctaRef} className="reveal mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#projekti"
            className="inline-flex items-center rounded bg-accent-500 px-6 py-3 font-display text-sm text-base-900 transition-colors duration-200 hover:bg-accent-400 active:scale-[0.98]"
          >
            Pogledaj projekte
          </a>
          <a
            href="#kontakt"
            className="inline-flex items-center rounded border border-base-600 px-6 py-3 font-display text-sm text-neutral-400 transition-colors duration-200 hover:border-neutral-400 hover:text-neutral-100 active:scale-[0.98]"
          >
            Kontakt
          </a>
        </div>
      </div>

      {/* Terminal block */}
      <div className="relative mt-20 max-w-sm">
        <div className="rounded border border-base-600 bg-base-800/90 p-4 backdrop-blur-sm">
          <div className="mb-3 flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-base-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-base-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-base-600" />
          </div>
          <p className="font-mono text-xs leading-relaxed text-neutral-600">
            <span className="text-accent-500">$</span>{" "}
            <span className="text-neutral-400">web dev</span>{" "}
            <span className="text-neutral-100">--mode freelance</span>
            <br />
            <span className="mt-1 block text-neutral-600">
              React · Next.js · AI integracija
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
