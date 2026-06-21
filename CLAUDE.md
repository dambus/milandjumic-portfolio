# CLAUDE.md — Milan Developer Portfolio

## Šta je ovo
Lični portfolio sajt za Milana, web developera. Cilj: vizuelno upečatljiv, profesionalan, **ne kitnjast** — minimalizam sa karakterom, ne generički AI template.

## Stack
- **Next.js** (App Router) + **React**
- **Tailwind CSS**
- **Supabase** (ako zatreba backend deo — npr. contact forma, view counter, CMS-lite za projekte; ne uvoditi dok ne postoji konkretna potreba)
- Deploy: Vercel (pretpostavka, potvrditi)

## Custom skillovi
Source of truth: `.agents/skills/` (projektni, vidljiv Codex-u preko AGENTS.md konvencije)
Takođe kopirani u: `C:\Users\milan\.claude\skills\` (globalna lokacija, vidljiva Claude Code-u na celoj mašini, ne samo ovom projektu)

Ako se skillovi ažuriraju, ažurirati na oba mesta ili ponovo kopirati iz `.agents/skills/` u globalni folder.

Koristiti ih dosledno, ne ad-hoc:

- **`design-taste-frontend`** — primarni dizajn/taste skill. Diktira layout odluke, spacing, tipografiju, komponentnu arhitekturu. Uvek konsultovati pre nego što se piše UI kod.
- **`imagegen-frontend-web`** — generisanje slika po sekciji sajta (hero, project cards, about, itd.). Pravilo: jedna slika po sekciji, ne sve nabijeno u jednu. Konzistentna paleta kroz ceo sajt.
- **`brandkit`** — generisanje loga i brand sistema. Koristi se jednom na početku za identitet (logo, paleta, tipografski sistem), pa se taj brand kit primenjuje dalje kroz `imagegen-frontend-web` i `design-taste-frontend`.

Redosled rada: **brandkit (identitet) → design-taste-frontend (struktura/taste) → imagegen-frontend-web (vizuali po sekciji)**.

## Brend
- Domen/identitet: **milandjumic.dev** (Milan je vlasnik domena i hostinga)
- Brand kit (logo, paleta, tipografski sistem) se gradi oko ovog imena — ulaz za `brandkit` skill

### Brand spec — FINALIZOVAN
- **Logo koncept**: `</>` code-bracket monogram sa dijagonalnim slash-om i highlighter potezom. Personal logika: slash lebdi između breketa bez dodira (asocijacija na M/m), highlight seče slash i dodiruje gornji krak desnog breketa (asocijacija na Đ). Bazirano na Milanovom starijem dizajnu, rekonstruisano u SVG-u i prebojeno na brand paletu.
- Fajl: `/brand/logo-mark.svg` (samostalan mark, viewBox 0 0 220 220)
- Nije pixel-perfect/finalno doteran — po potrebi (ručno ili kroz dalje promptove) može se fino podešavati ugao/pozicija elemenata, ali je trenutna verzija prihvaćena kao dovoljno dobra za nastavak rada
- **Paleta** (Tailwind v4 @theme):
  - `base-900 #0D0D0F` (pozadina), `base-800 #131318` (panel), `base-700 #1C1C24` (elevated), `base-600 #2A2A36` (border)
  - `neutral-100 #F0F0E8` (tekst, koristi se i za breketa/slash u logu), `neutral-400 #8A8A9A` (sekundarni tekst)
  - `accent-500 #00C8C8` (primarni accent — cyan, koristi se i za highlight u logu), `accent-400 #33D6D6` (hover), `accent-900 #001F1F` (tint bg)
- **Tipografija**: Space Grotesk (display/wordmark/naslovi, weight 500 za wordmark) + JetBrains Mono (kod/skill tagovi/terminal cues)
- **Tagline**: "Kod kao temelj, automatizacija kao alat."

## Arhitektura sajta
- **Single-page** (scroll-based), sa tranzicijama i animacijama — ali *smisleno i tehnički precizno*, ne efekat radi efekta. Svaka animacija treba da ima funkcionalni razlog (signalizira hijerarhiju, vodi pažnju, daje feedback), ne da bude dekoracija.
- **Projekti**: na single-page-u ide pregled/grid sa karticama (placeholder kartice za sada — sadržaj ubacujemo naknadno)
- Pojedinačni projekti će **eventualno** dobiti svoje zasebne stranice (project overview rute, npr. `/projects/[slug]`) — ne graditi sad, ali ostaviti strukturu (routing, data model) otvorenu za to da se lako doda kasnije bez refaktora

## Jezik sadržaja sajta
- **Primarni jezik: srpski** (latinica) — hero, about, project opisi, kontakt, sve user-facing tekstove
- Engleska verzija: **opciono, kasnije** — ne graditi i18n strukturu unapred, ali ne praviti ni odluke u kodu koje bi to otežale (npr. hardkodovan tekst direktno u JSX je OK za sada, samo ne mešati jezike unutar iste sekcije)
- Pažnja na dijakritike u kodu: "Đumić" itd. — UTF-8 svuda, bez transliteracije (ne "Dj", nego "Đ") u meta tagovima, alt tekstovima, naslovima
- Fontovi moraju podržavati srpsku latinicu (č, ć, š, ž, đ) — provereno: Space Grotesk i JetBrains Mono pokrivaju Latin Extended-A / srpski latinica set

## Image generation — workflow napomena
`imagegen-frontend-web` i vizuelni deo `brandkit` skilla **ne rade u Claude Code CLI** okruženju (nema native image generation tamo). Workflow:
1. Brief/spec se pravi kroz skill (tekstualni deo radi i u Claude Code-u — paleta, fontovi, koncept)
2. Sama slika/vektor se generiše ovde, u Claude.ai chatu, sa istim brief-om
3. Gotov fajl se ručno snima u projekat (npr. `/brand/logo-mark.svg`)
Ne očekivati da Claude Code sam proizvede finalne PNG/SVG vizuale — samo spec i kod koji ih koristi.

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
- [x] Brand identitet (brandkit) — logo, paleta, tipografija, tagline — gotovo
- [x] Struktura stranica / komponenti (uključujući routing skelu za buduće `/projects/[slug]`)
- [x] Sadržaj — O meni (prava biografija) i Projekti (AIsistent + Comita Technics, real linkovi) gotovi
- [ ] Kontakt sekcija — pravi linkovi (GitHub, LinkedIn, email) — trenutno placeholder
- [ ] Odluka: dodatni image generation prolaz (imagegen-frontend-web) ili sajt ostaje čisto tipografski/grafički bez foto/ilustracija
- [ ] Supabase integracija (ako se odluči)
- [ ] Deploy priprema (Vercel + povezivanje milandjumic.dev domena)
