# Product

<!-- impeccable:product-schema 1 -->

## Platform

ios

## Stack

- App: SwiftUI, iPhone only, portrait, iOS 27+. No third-party dependencies.
- Website (`docs/`): static HTML/CSS/JS with no build step, served as-is. GitHub Pages is planned but not confirmed.

## Users

Three audiences, all equally important:

- **Everyday iPhone users low on storage.** Their library is full of copies, screenshots and big videos, and they want space back without sorting through thousands of photos by hand.
- **Heavy shooters.** They take bursts and retakes and want to keep only the best shot of each moment.
- **Privacy-minded people.** They want a cleaner that never uploads their photos anywhere.

## Product Purpose

Shed finds the photos and videos taking up space on an iPhone and helps people clear them safely. Success means the person frees real space in minutes and trusts that nothing they care about was lost.

## Positioning

- Everything is analyzed on the device. No account, no analytics, no ads, no tracking, and the developer never receives any data.
- In every group of copies or look-alikes, Shed picks the best one to keep and selects the rest, so clearing extras takes one tap. The person can choose a different copy to keep.
- Free, with no purchases or subscriptions.

## Operating Context

- The person grants Photos access (full or limited) on first launch, and Shed scans the library in the background. It rescans when the library changes.
- Deleting always goes through the iOS confirmation dialog. Deleted items go to Recently Deleted in Photos for 30 days, so space only returns once that album is emptied.
- iCloud Photos libraries may download originals to compare possible duplicates.

## Capabilities and Constraints

- Six collections:
  - Screenshots
  - Videos
  - Duplicate Photos (identical files)
  - Similar Photos (look-alike shots from the same day, matched with Vision feature prints)
  - Duplicate Videos (identical files)
  - Large Videos (100 MB or more)
- Home screen: library size compared with device storage, a photos/videos/screenshots composition bar, a "You could free" total, and one card per collection.
- Collection screens:
  - grouped results with an automatic "Best" pick
  - Select extras
  - drag-to-select
  - Keep This Copy
- Clean-Up: swipe right to keep and left to delete, with undo, for Screenshots, Videos and Large Videos.
- Photos-style viewer with an info panel (camera, file details, location map).
- Animated clearing-space screen that shows the space freed.
- File sizes are approximate.
- App terms to use as-is: Clean-Up, Select extras, Keep This Copy, Recently Deleted, Best.

## Brand Commitments

- Name: Shed. App Store name: "Shed: Gallery Optimiser" (planned).
- The app is dark-only. Its palette is defined in `Shed/Theme/Color+Theme.swift`:
  - near-black #080401
  - deep brown-black #100703
  - coral #F24E4E to burnt orange #DC7623 gradient
  - soft white #F7F7FB
  - light gray #A8AAAE
- App icon: `Shed/AppIcon.icon` (Icon Composer, the source of truth; layers in its `Assets` folder). It shows three copies of the same sunset photo fanned across the icon: the best copy solid and upright in front, the two duplicates as see-through glass tilted behind it, each with a colourless remove badge (a glass disc with the minus cut out), faded like the cards, on full-bleed frosted Liquid Glass in soft grey at the top with a coral gradient tint rising from the bottom (dark glass with a warm glow at the bottom in dark mode). iOS keeps the normal-look background opaque; the icon turns truly see-through only when someone picks the Clear icon style. `AppIcon.appiconset` holds flat light and dark PNGs of the same design as a fallback, and `docs/icon.png` is the 256px light version for the website.
- Developer: Priyanshu Namdev. Contact: priyanshunamdev844@gmail.com.

## Evidence on Hand

- Real app screenshots captured from the simulator, using a demo library of Unsplash-licensed photos rather than anyone's personal photos.
- Privacy policy and support pages: `docs/privacy.html` and `docs/support.html`.
- There are no reviews, ratings, download counts, press coverage or testimonials yet. Don't invent any.
- The app isn't on the App Store yet, so there's no store link. The website shows Apple's App Store badge (the user's choice) with a "Coming soon" note, which disappears once `APP_STORE_URL` in `docs/assets/site.js` is a real App Store link.

## Product Principles

1. Never lose something the person cares about. Deleting is always confirmed, recoverable and explained.
2. Private by default. Every claim about privacy must stay literally true.
3. Do the sorting for them. Suggest the best keeper and pre-select extras, and leave the final call to the person.
4. Be honest about space. Say plainly when space returns (after Recently Deleted is emptied) and that sizes are approximate.
