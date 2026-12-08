# FAZRUL — Personal Portfolio (MotionSites-style) — Antigravity Build Brief

Build this in ONE run, completely. Deliverable: ONE self-contained `index.html`
saved as `fazrul-portfolio/index.html` in the workspace. Verify at 1440x900 and
390x844 (no horizontal overflow, hero title not clipped, cards reveal, marquee
moves), 0 console errors, then report path, size and check results.

## Concept
A personal portfolio for FAZRUL (owner of B&Z Web Studio) in the style of
motionsites.ai: dark premium gallery, video-first hero, GIANT grotesk
typography, oversized project cards with big titles, buttery motion everywhere.
Motion is the point of this site — if it doesn't move beautifully, it fails.

## Assets (base64 text files in this same repo folder — decode before use)
- `logo-bz.b64.txt` — Fazrul's EXACT B&Z logo PNG. Use as-is (nav mark +
  favicon). NEVER redraw, regenerate or approximate it.
- `hero-loop.mp4.b64.txt` — hero video: glossy 3D ceramic B&Z letters standing
  on rippling velvet (1080x1080, 25fps, seamless loop). Autoplay, muted, loop,
  playsinline.
- Card posters (JPG): `nightward-card`, `forma-card`, `arunika-card`,
  `lumiere-card`, `satumeja-card`, `salonrapi-card` (each `.jpg.b64.txt`).

## Identity & copy (Indonesian, first person where noted)
- Name: FAZRUL — Web Developer & Motion Designer, owner of B&Z Web Studio,
  based in Serang, Indonesia.
- WhatsApp (every CTA): https://wa.me/6282117488321
- Socials: Instagram & Threads @bz_devweb, YouTube @bzdevweb,
  email zruldek@gmail.com.
- Promise repeated consistently: website jadi 48 jam, harga jelas di depan,
  DP 50% untuk mengunci jadwal.

## Design system
- Background near-black `#0a0a0f`; panels `#121218`; text off-white `#f2f1ec`;
  muted `#9b99a8`; accents: periwinkle `#a7a6e8`, lilac `#c4c1ff`, butter
  `#f8ec9e`, B&Z green `#10c66e` (sparing — logo/CTA highlights only).
- Type: embed Space Grotesk (display, uppercase, tight tracking, sizes via
  clamp up to ~11vw) + Inter (body). If a font cannot be embedded, fall back to
  system sans and note it in the report.
- Radius: cards 24-28px. Thin 1px borders `rgba(255,255,255,.08)`.
- Lenis 1.1.13 smooth scroll inlined (lerp 0.09). No external requests except
  none — fully self-contained like the Nightward build.

## Sections
1. **Preloader (short)**: "FAZRUL®" letters stagger up, curtain lifts, ≤1.2s,
   skippable on click. Reduced-motion: skip entirely.
2. **Nav** (fixed, mix-blend or glass on scroll): logo mark + "FAZRUL®",
   links Karya / Layanan / Tentang / Kontak, CTA pill "Mulai Proyek" → WA.
3. **Hero**: eyebrow "WEB DEVELOPER — MOTION DESIGNER — SERANG, ID".
   Giant title, three lines: "FAZRUL" (filled) / "BUAT WEBSITE" (outline
   stroke) / "& MOTION." (filled, green dot). Lines slide-up masked on load,
   staggered. Under it: one line — "Saya Fazrul, pemilik B&Z Web Studio. Saya
   membangun website & motion yang mengubah pengunjung jadi pelanggan."
   Then the hero video in a wide rounded card (21:9 crop, object-fit cover),
   slight parallax on scroll, with a floating badge chip "● Tersedia untuk
   proyek baru". Scroll hint at bottom.
4. **Marquee** (infinite, two rows crossing at slight angles or one row):
   "WEBSITE — MOTION — VIDEO EDITING — KASIR ONLINE — LANDING PAGE —" repeat,
   outline text alternating with filled.
5. **Karya Pilihan** — MotionSites-style gallery. Section title giant:
   "KARYA PILIHAN". Grid: alternating large cards (7/5 split rhythm), each
   card = poster image (hover: scale 1.05 + slight rotate, title slides),
   project name HUGE under/over the image, tag + year row, whole card links
   to the live demo (new tab):
   - NIGHTWARD — Profil Studio / 2026 — poster nightward-card —
     https://afzfdl-gif.github.io/index.html/bz-nightward/
   - FORMA-BZ — Company Profile / 2026 — poster forma-card —
     https://afzfdl-gif.github.io/index.html/forma-bz/
   - ARUNIKA — Resto & Kasir Online / 2026 — poster arunika-card —
     https://afzfdl-gif.github.io/index.html/makanan-minuman/
   - LUMIÈRE — Klinik Kecantikan / 2026 — poster lumiere-card —
     https://afzfdl-gif.github.io/index.html/klinik-kecantikan/
   - SATU MEJA — Kafe & Pemesanan / 2026 — poster satumeja-card —
     https://afzfdl-gif.github.io/index.html/kafe/
   - SALON RAPI — Salon & Barbershop / 2026 — poster salonrapi-card —
     https://afzfdl-gif.github.io/index.html/salon-barbershop/
   - CRYNXPIEE — Fan Page Editor (wide typographic card, no poster, big
     outlined text) — https://crynxpiee.github.io/
   Cards reveal on scroll: translateY 60px + fade, staggered 80ms, once.
6. **Layanan & Harga** — 3 dark cards (hover: lift + border glow), each with
   price and WA button "Pesan Paket Ini":
   - Bio-Link — Rp200rb — "Link hub & mini storefront untuk bio sosmed."
   - Landing Page — Rp500rb — "Satu halaman yang menjual, jadi 48 jam."
   - Company Profile — Rp1jt — "Profil perusahaan multi-halaman yang rapi."
   Note under: "Semua paket: DP 50% dulu, sisanya setelah live. Harga masih
   bisa nego — chat dulu aja."
7. **Tentang** — big statement text with word-by-word reveal on scroll:
   "Saya percaya website bagus itu bukan yang paling ramai — tapi yang paling
   jelas: jelas nawarin apa, jelas harganya, jelas cara pesannya." Plus chips:
   Website 48 Jam / Kasir Online / Motion Graphics / Video Editing / AI
   Workflow / WhatsApp Commerce. Plus 3 stats: "20+ demo live", "48 jam
   rata-rata jadi", "3 paket, harga jelas".
8. **Kontak / Footer** — giant "PUNYA PROYEK?" (hover: letters fill), big WA
   button "Chat WhatsApp — 0821-1748-8321", socials row, footer line
   "© 2026 Fazrul — B&Z Web Studio. Dibuat dengan standar yang sama untuk
   setiap klien." NO watermark anywhere.

## Motion rules (the whole point)
- Everything eases with custom cubic-bezier (0.22, 1, 0.36, 1); nothing linear
  except the marquee.
- Headline/section titles: masked line slide-ups on enter.
- Cards: reveal + hover micro-motion as specified; images subtle parallax
  (translateY ±4% tied to scroll position).
- Marquee never stops (except reduced-motion).
- Buttons: hover scale 1.03 + arrow nudge.
- `prefers-reduced-motion`: disable Lenis, marquee, parallax, preloader;
  show all content statically.
- Mobile ≤820px: single column, title via clamp, cards full width, nav
  collapses to logo + CTA only. Touch: cards get the hover treatment on tap.

## Hard rules
- Logo file used as-is. No placeholder/lorem text. No external stock images —
  only the provided assets. All links above used verbatim.
