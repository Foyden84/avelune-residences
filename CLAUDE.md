# Avelune Residences — cinematic concept site

## What this is
A concept website for a fictional luxury coastal real-estate developer, **Avelune Residences**: coastal homes designed for natural light. It is a portfolio piece for Integra AI Solutions (work.integraaisolutions.us/work/avelune). Real estate agents and brokers in Northeast Louisiana and central Mississippi will reach it from flyers and ads via QR code, so it must load fast and look finished on a phone first.

The business is fictional. Never present it as real, and never invent awards, sales figures, reviews or testimonials.

## Look (match the existing portfolio image)
Reference images are in `/reference`:
- `avelune-hero-desktop.jpg` — the approved desktop hero. Match it closely.
- `avelune-card.jpg` — the hero photograph (limestone villa, pool, olive tree, sea at golden hour).

From the reference hero:
- Huge thin serif wordmark "AVELUNE" across the hero, with the script line "a life, unhurried" overlapping it.
- Eyebrow above: "A new perspective on coastal living".
- Bottom-left: "Room for light. Space for living."  Bottom-right button: "Explore residences".
- Top nav: logo mark (circle with A) + AVELUNE, links: The vision, Residences, Make an inquiry.
- Palette: warm limestone, sea blue, soft white, deep navy text. Calm, airy, lots of light.
- Type: an elegant high-contrast serif for display (e.g. Cormorant Garamond or similar), a clean sans for body.

## Pages / sections
Single page with anchors, scroll-driven:
1. **Hero** — as above. Subtle scroll-scrubbed motion (slow push-in on the villa, light shifting across the stone).
2. **The vision** — short philosophy: homes oriented to the sun, long sightlines to the water, natural stone and linen. 2–3 short paragraphs + one full-bleed image.
3. **Residences** — 3–4 residence cards (name, bedrooms, interior sq ft, view, "from" price clearly marked as sample). Each opens a detail view with a small gallery and floor-plan placeholder.
4. **Light study** — signature cinematic scroll section: a residence interior as the sun moves from morning to evening while scrolling.
5. **Location** — the coast, amenities, travel times (sample values, labelled).
6. **Make an inquiry** — form (name, email, phone, residence of interest, message). Demo only: no real submission; show a confirmation state and a note that it is a demo.
7. **Footer** — "Avelune Residences is a concept project by Dennis Foy. Not a real business." plus "Site by Integra AI Solutions" linking to https://work.integraaisolutions.us. Match the wording style of the Ouachita House concept footer.

## Stack
- Next.js (App Router) + TypeScript + Tailwind CSS
- GSAP + ScrollTrigger for scroll scenes; Lenis for smooth scroll (respect prefers-reduced-motion)
- Images/video generated with the Higgsfield MCP (match the reference photo's style and light). Compress for web: WebP/AVIF images, short MP4/WebM loops, lazy-load below the fold.
- No database, no auth, no analytics trackers.
- Deploy: GitHub (Foyden84) → Vercel. Target URL: a vercel.app subdomain such as avelune-residences.vercel.app.

## Quality bar
- Mobile first: most visitors arrive by scanning a QR code on a phone. Check at 390px wide.
- Lighthouse performance 85+ on mobile; hero visible in under 2.5s.
- Accessible: real text (not text baked into images), alt text, visible focus, keyboard-usable form.
- Maintainable by one person: keep content (residence data, copy) in one `content.ts` file.

## Done when
- Live on Vercel, matching the reference hero.
- Footer concept disclaimer present.
- Dennis then adds the "Visit the site" link on work.integraaisolutions.us/work/avelune.
