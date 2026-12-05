# Shed: App Store listing (English, U.S.)

Copy each block into App Store Connect. Character counts were checked against Apple's limits.

## Name (30 max)
```text
Shed: Gallery Optimiser
```
Check that this name is free in App Store Connect before submitting. A fallback if it's taken: `Shed – Clean Up Photos`.

## Subtitle (30 max)
```text
Delete duplicates, free space
```

## Keywords (100 max)
```text
photo,similar,screenshot,video,cleaner,cleanup,storage,remove,declutter,swipe,memory,camera,roll
```
These don't repeat any words from the name or subtitle, because Apple already indexes those.

## Promotional text (170 max)
```text
Find exact copies, look-alike shots, screenshots and large videos, then clear them in a few taps. Everything is analyzed on your iPhone, and nothing is uploaded.
```

## Description (4,000 max)
```text
Shed finds the photos and videos taking up space on your iPhone and helps you clear them out. Your library is analyzed on your device and is never uploaded.

Shed sorts your library into six collections:
• Duplicate Photos: exact copies of the same image
• Similar Photos: look-alike shots, like bursts and retakes
• Duplicate Videos: identical video files
• Large Videos: videos of 100 MB or more, biggest first
• Screenshots: every screen capture in one place
• Videos: your whole video library

CLEAR EXTRAS IN ONE GO
In each group of copies or look-alikes, Shed keeps the best one and selects the rest. Tap Select extras to clear them all, or choose a different copy to keep.

REVIEW ONE AT A TIME
Prefer to decide photo by photo? Swipe right to keep and left to delete, and undo if you change your mind. Drag across thumbnails to select many at once, and open any item full screen to check its details.

SEE WHERE YOUR SPACE GOES
The home screen shows how much space your photos, videos and screenshots use, and how much you could free by removing extra copies.

YOU STAY IN CONTROL
Nothing is deleted until you confirm in the iOS dialog. Deleted items move to Recently Deleted in Photos, where you can recover them for 30 days.

PRIVATE BY DESIGN
There's no account, no ads, no analytics and no tracking. Shed doesn't collect any data. It also works with Limited Access, so you can choose exactly which photos it can see.
```

## Category
- Primary: **Utilities**
- Secondary: **Photo & Video**

## Copyright
```text
2026 Priyanshu Namdev
```

## URLs
If you host the `docs` folder with GitHub Pages (Settings › Pages › Deploy from a branch › `/docs`), the links will be:

| Field | URL |
|---|---|
| Support URL (required) | https://priyanshunamdev.github.io/Shed/support.html |
| Privacy Policy URL (required) | https://priyanshunamdev.github.io/Shed/privacy.html |
| Marketing URL (optional) | https://priyanshunamdev.github.io/Shed/ |

Use the same privacy and support links in `Shed/AppLinks.swift`.

## App Review notes (4,000 max)
```text
Shed is a photo library cleaner. It needs Photos access (read and write) to scan the library and to delete items the user selects. There's no account or sign-in.

How to test:
1. Launch the app, tap Continue, then choose Allow Full Access in the iOS prompt.
2. To fill the categories on a test device: duplicate a photo in Photos (open a photo, tap the More button, then Duplicate), take a few screenshots, and take several photos of the same scene. Pull down on Shed's home screen to rescan.
3. Open Duplicate Photos. Shed keeps the best copy in each group and selects the rest. Tap Delete. iOS shows its own confirmation, and deleted items go to Recently Deleted in Photos.
4. Open Screenshots and tap Clean-Up. Swipe right to keep an item and left to delete it.
5. The gear on the home screen opens Settings, which links to the privacy policy and support page.

All analysis happens on the device. The app makes no network requests of its own and doesn't collect any data.
```
Sign-in required: **No**

## App Privacy
- Data collection: **No, we do not collect data from this app**

## Age rating
Answer **None** or **No** to every question. The result should be **4+**.

## Export compliance
Already answered in the build (`ITSAppUsesNonExemptEncryption = NO`), so App Store Connect won't ask.
