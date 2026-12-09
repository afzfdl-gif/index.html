# INSTRUKSI REVISI — Lens Grid (target: MotionSites "Lens Grid / Lumen Optics")

You are revising `index.html` in this folder. It is a working v1 recreation of the
MotionSites design **Lens Grid**. The full target specification is in
`TARGET-SPEC.md` (the design's own build prompt, captured verbatim).

## Your job
Revise and complete `index.html` until it **matches the target spec exactly** —
work through the Acceptance Checklist (section 11 of TARGET-SPEC.md) item by item
and keep fixing whatever is missing or off until every item passes. Verify at
1440×900, 768×1024 and 390×844 with no console errors.

## Known gaps in v1 (fix these, and anything else you find against the spec)
1. **Stack**: v1 inlines Three.js and embeds the sprite sheets at 1920px as data
   URIs to stay self-contained. Restore the spec stack: Three.js 0.160.0 via ES
   module import map (jsdelivr), Lenis 1.1.13 via CDN, Inter from Google Fonts,
   and the four sprite sheets at **3840px** from the exact Higgsfield proxy URLs
   in section 9 of the spec, with the original 3840×2160 crop rectangles.
2. **Focus state (section 7)**: clicking any pair (sphere or grid) must centre
   that exact pair at full brightness, all others at 25%, pairs hidden behind it
   faded to 0, name 26px under it, price + Buy Now row 62px under it, square ✕ at
   its top-right corner; clicking another pair switches focus; empty space / ✕ /
   Esc returns to the grid over 0.7s. Scrolling into section 3 without a click
   focuses the centre cell.
3. **Cursor magnifier (section 5)**: the pair under the cursor stays exactly
   under it and grows ~1.55× on the sphere / ~1.16× in the grid, neighbours grow
   less and spread; rim hover turns the ball; slow idle turn pauses while the
   cursor is on the page.
4. **Grid state (section 6)**: scroll parks on section 2 (lenis.stop), wheel /
   trackpad / drag / arrow keys pan the infinite lattice with throw velocity;
   "–" button, Esc or pinch-out returns to section 1 over 0.9s; section snap
   after 220ms idle wheel.
5. **Filters & flat layout (section 8)**: exact filter fallback logic; change
   animation scatters outward 0.45s then re-forms in 0.4s; "+" collapses the set
   into ONE flat centred block (short last row centred), shadow fades with it.
6. **Responsive (section 10)**: pill centres at top ≤760px with the exact sizes
   listed; touch drag pans grid / turns ball; no hover on touch.
7. Keep the contour-line background, colours, type and DOM structure exactly as
   specified (sections 2–3). No navbar, no headline, no logo.

## Deliverable
- The finished single `index.html` (same folder).
- Commit and push to GitHub repo `afzfdl-gif/index.html`:
  - `antigravity-lensgrid/index.html` (this revised file)
  - also copy it to `test-lensgrid/index.html` so the live demo updates.
- Report which checklist items you verified and how.
