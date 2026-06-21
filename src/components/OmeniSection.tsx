"use client";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function OmeniSection() {
  const contentRef = useScrollReveal<HTMLDivElement>();

  return (
    <section
      id="o-meni"
      className="mx-auto max-w-6xl border-t border-base-600 px-6 py-24 md:py-32"
      aria-labelledby="o-meni-heading"
    >
      <div className="grid items-start gap-12 md:grid-cols-[2fr_3fr] md:gap-20">
        <div>
          <h2
            id="o-meni-heading"
            className="font-display text-3xl leading-tight text-neutral-100 md:text-4xl"
          >
            O meni
          </h2>
        </div>

        <div ref={contentRef} className="reveal">
          <p className="max-w-[65ch] text-base leading-relaxed text-neutral-400 md:text-lg">
            Iz Novog Sada sam. Petnaest godina radim kao projektant u sferi energetike
            - nafte i gasa. Isto toliko dugo se, iz hobija, bavim dizajnom i web
            dizajnom - ne profesionalno, već iz znatiželje i potrebe da svojoj
            kreativnoj strani dam prostora da &ldquo;izađe napolje&rdquo;. Odlučio
            sam da ta strana zaslužuje više od hobija, pa sam se ozbiljno posvetio web
            developmentu. Cilj mi je da znanje i veštine podelim sa drugima - naročito
            preduzetnicima u Srbiji, kojima dobar dizajn i AI mogu makar malo olakšati
            put.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {["React", "Next.js", "TypeScript", "Tailwind", "AI"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-base-600 px-3 py-1 font-mono text-xs text-neutral-400"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
