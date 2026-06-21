# CLAUDE.md — Milan Developer Portfolio

## Šta je ovo
Lični portfolio sajt za Milana, web developera. Cilj: vizuelno upečatljiv, profesionalan, **ne kitnjast** — minimalizam sa karakterom, ne generički AI template.

## Stack
- **Next.js** (App Router) + **React**
- **Tailwind CSS**
- **Supabase** (ako zatreba backend deo — npr. contact forma, view counter, CMS-lite za projekte; ne uvoditi dok ne postoji konkretna potreba)
- Deploy: Vercel (pretpostavka, potvrditi)

## Custom skillovi (instalirani u /mnt/skills/user/)
Koristiti ih dosledno, ne ad-hoc:

- **`design-taste-frontend`** — primarni dizajn/taste skill. Diktira layout odluke, spacing, tipografiju, komponentnu arhitekturu. Uvek konsultovati pre nego što se piše UI kod.
- **`imagegen-frontend-web`** — generisanje slika po sekciji sajta (hero, project cards, about, itd.). Pravilo: jedna slika po sekciji, ne sve nabijeno u jednu. Konzistentna paleta kroz ceo sajt.
- **`brandkit`** — generisanje loga i brand sistema. Koristi se jednom na početku za identitet (logo, paleta, tipografski sistem), pa se taj brand kit primenjuje dalje kroz `imagegen-frontend-web` i `design-taste-frontend`.

Redosled rada: **brandkit (identitet) → design-taste-frontend (struktura/taste) → imagegen-frontend-web (vizuali po sekciji)**.

## Brend
- Domen/identitet: **milandjumic.dev** (Milan je vlasnik domena i hostinga)
- Brand kit (logo, paleta, tipografski sistem) se gradi oko ovog imena — ulaz za `brandkit` skill

## Arhitektura sajta
- **Single-page** (scroll-based), sa tranzicijama i animacijama — ali *smisleno i tehnički precizno*, ne efekat radi efekta. Svaka animacija treba da ima funkcionalni razlog (signalizira hijerarhiju, vodi pažnju, daje feedback), ne da bude dekoracija.
- **Projekti**: na single-page-u ide pregled/grid sa karticama (placeholder kartice za sada — sadržaj ubacujemo naknadno)
- Pojedinačni projekti će **eventualno** dobiti svoje zasebne stranice (project overview rute, npr. `/projects/[slug]`) — ne graditi sad, ali ostaviti strukturu (routing, data model) otvorenu za to da se lako doda kasnije bez refaktora

## Sadržajna struktura (single-page sekcije)
- Hero / intro
- O meni (kratko, fokus na pravac: tranzicija ka profesionalnom web dev-u i preduzetništvu)
- Projekti / portfolio grid (placeholderi za sada)
- Veštine (React/Next.js, Tailwind, Supabase, AI implementacija & automatizacija)
- Kontakt

## Smernice za saradnju (iz user preferences)
- Komunikacija na srpskom; kod, komentari, nazivi varijabli, dokumentacija — na engleskom (standard, bez lokalizacije osim ako se eksplicitno dogovori)
- AI implementacija i automatizacija tretirati kao podrazumevane opcije za razmatranje, ne dodatke — gde ima smisla na portfoliju, istaći to (npr. case study, AI-powered feature kao demo)
- Ne afirmisati bezuslovno — ako nešto nije optimalno, reći direktno pre nego što se krene u tom pravcu
- Rad na taskovima: kratko, strukturisano, korak po korak. Diskusija/planiranje: slobodniji narativ
- Brainstorming ideje koje skrenu sa fokusa — zabeležiti, ne pratiti odmah, vratiti na trenutni task

## Workflow / alati za izvršavanje
- Promptovi se generišu ovde (Claude.ai), pa se **copy/paste**-uju u VS Code
- **Claude Code** — primarni izvršilac. Svi netrivijalni taskovi (arhitektura, komponente, logika, brand/image generation skillovi) idu kroz njega.
- **Codex** — sekundarni, koristi se za manje zahtevne taskove (sitne ispravke, fizikalisanje/formatting, mehanički repetitivni rad) — radi uštede resursa i tokena na Claude Code strani.
- Praktična posledica za mene (ovde): kad pravim prompt, naznačiti za koji alat je namenjen (Claude Code vs Codex) ako nije očigledno iz prirode taska.

## Status
- [x] Custom skillovi istraženi i instalirani (brandkit, design-taste-frontend, imagegen-frontend-web)
- [x] CLAUDE.md kreiran
- [x] Brend/domen potvrđen (milandjumic.dev), arhitektura (single-page) odlučena
- [x] Lokalni repo inicijalizovan
- [x] Next.js + Tailwind setup
- [ ] Brand identitet (brandkit) — logo, paleta
- [ ] Struktura stranica / komponenti (uključujući routing skelu za buduće `/projects/[slug]`)
- [ ] Sadržaj (copy, placeholder projekti za prikaz)
- [ ] Supabase integracija (ako se odluči)
