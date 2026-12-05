---
version: 1
slug: "docs-index-html"
primary_target: "docs/index.html"
related_targets: ["docs/privacy.html","docs/support.html"]
---

# Shed website (home, privacy, support)

Mode: Persuade (home). Privacy and support are Read pages sharing the same shell.

Audience: everyday iPhone users low on storage, heavy shooters, privacy-minded people (equal weight). Job: understand in seconds what Shed clears, trust it won't lose anything, download it. Action: App Store badge (official Apple badge, self-hosted; link is a placeholder until launch, set in one place, with a "Coming soon" note until then). Proof: real app screenshots from the simulator demo library (Unsplash photos), the app's own numbers. No reviews, ratings or download counts exist; none may be invented. Price: free, no purchases.

Constraints: static HTML/CSS/JS in `docs/`, no build step, no third-party requests (badge, Nunito fallback font and three.js 0.170.0 for the 3D phone are self-hosted; three.js is MIT, its license sits beside it in `docs/assets/vendor/`), dark like the app. The home and Similar Photos screenshots were recaptured from the build with the Similar Photos fix (no runtime patches); that fix must ship in the App Store build.

## Direction contract

THESIS: Scrolling is cleaning. The page refuses the feature-grid landing page (headline, three icon cards, screenshots carousel); instead a plain, descriptive hero hands one 3D iPhone into a pinned story where every chapter removes something real, measured by a compact library meter beside the phone.

OWN-WORLD: The app's world exactly: warm near-black #080401 ground, deep brown-black #100703 panels, coral #F24E4E and burnt orange #DC7623 as solid data marks (the gradient itself lives in the app's screenshots and icon), soft white #F7F7FB text, light gray #A8AAAE secondary. SF Pro Rounded (ui-rounded) display numerals and headings, system body. The app's three-segment composition bar, inside the meter panel, is the page's measuring device. Real screenshots on a 3D iPhone built in code (desert titanium, warm studio reflections); the flat dark frame is the fallback without WebGL. No generic icon tiles.

STORY: The visitor reads what Shed does next to the 3D phone on its home screen, scrolls, and watches the phone fly into the story with one full turn. Then Shed removes duplicate photos, look-alikes, screenshots and oversized videos chapter by chapter, the meter falling with each (duplicate videos appear in the six-collection ledger, not as a chapter, because no capture shows them). The visitor learns deletion is confirmed and recoverable for 30 days, sees that nothing leaves the phone, and taps the App Store badge, which reads "Coming soon" until the real link is set.

FIRST VIEWPORT: Descriptive, no giant number and no bar. Left: the H1 "Free up space. Keep the moments that matter." (outcome first), a lede naming what Shed finds, that it keeps the best of every set and clears the rest, then the App Store badge ("Coming soon" beneath) beside "Free and private. Your photos never leave your iPhone." Right: the 3D iPhone turned towards the copy, showing the real home screen, over a soft coral glow. Badge is the primary action.

FORM: The library that shrinks, position 1 of 7 on the grounded list, dealt as a surface structure. seed:fac404b0a70ab29a. Revised at the user's request on 2026-11-18: the giant gradient number and full-bleed bar became a descriptive hero, a 3D phone and a meter panel that never overlaps the phone. Signature interaction: the hero phone flies into the story with one full turn; then, as each chapter's copy settles beside it, its screen cross-fades to that chapter's real screenshot (a wipe until 2026-11-18, changed at the user's request) and the meter counts down. Motion grammar: one flight and one scrubbed sequence; the later phones only turn a little as they scroll past; reduced motion drops the flight and the turning and switches chapters discretely.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

COPY (2026-11-19, at the user's request): professional, benefit-first voice. Outcome-led hero, one idea per section, features stated as benefits, short sentences, no filler words. Step-by-step app instructions live on Support, not the home page. The page never mentions a demo, example or sample library, or that sizes are approximate; the screens simply show the product.
