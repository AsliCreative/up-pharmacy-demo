# Janta Medical Store — UP Retail Pharmacy Sample Website

Premium sample website for a retail pharmacy / medical store in Uttar Pradesh,
built by **AsliCreative** to demo to pharmacy owners.

## Why this exists

Per reports of the UP FSDA order dated 1 October 2026 (effective 1 November 2026),
every retail pharmacy in Uttar Pradesh is asked to run a public website showing:

- Pharmacy name as on the drug licence
- Drug licence number and licence holder name
- Licensed premises address
- Appointed pharmacist name, registration number and photo
- Medicine stock list, updated weekly
- Website URL / QR code displayed at the counter

Retail stores do **not** need to show medicine prices (12 December 2026
clarification; PTR/PTC pricing applies to hospital pharmacies). This sample
therefore shows stock availability only, with no prices.

> This is a sample/demo website, not a government website or compliance
> certification. Confirm current requirements with your district Drug Inspector.

## ⚠️ Sample data — replace before real use

All details are realistic **sample data**: Janta Medical Store, Hazratganj,
Lucknow; licence UP3220B001234 / UP3221B001235; pharmacist Amit Verma
(UPPC-2015-18472); 24 sample stock items; phone +91 94150 24680.
Replace everything with the real store's details before going live.

## Edit everything in one place

All store data lives in `PHARMACY_CONFIG` at the top of `script.js`:
store name, licence numbers, holder, pharmacist, address, phone/WhatsApp,
email, website URL, stock update date and the full stock list
(name, generic, pack, category, availability `in`/`low`).

To update weekly stock: edit the `stock` array and `stockUpdated` date.

## Features

- English default + full Hindi (Devanagari) toggle
- App-like mobile experience: logo reveal splash, bottom navigation
  (Home · Stock · Order · Pharmacist · Call) with scrollspy
- Licence & pharmacist card (photo, registration, holder, premises)
- Weekly stock list with live search + category filters, result count,
  empty state with WhatsApp fallback — no prices
- WhatsApp enquiry (prescription photo flow), no online medicine sale;
  Schedule H note included
- Counter QR code section (`assets/qr-code.svg`) pointing to the live URL
- Gallery with tap-to-preview lightbox (prev/next, swipe, Esc)
- AsliCreative promo card + footer credit
- SEO/Open Graph + Schema.org `Pharmacy` JSON-LD
- Accessibility: skip link, aria labels, reduced-motion support

## Files

```
pharmacy-website/
├── index.html
├── styles.css
├── script.js          ← PHARMACY_CONFIG at top
├── assets/
│   ├── logo.svg / favicon.svg
│   ├── qr-code.svg
│   ├── hero-pharmacy.webp
│   ├── pharmacist.webp
│   └── gallery-*.webp
└── README.md
```

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

No build step, no frameworks — plain HTML/CSS/JS. Fonts: Google Fonts
Inter + Noto Sans Devanagari. Photos: Unsplash (WebP optimised).

## Regenerate the QR code

If the live URL changes, regenerate `assets/qr-code.svg` for the new URL
(any QR generator; keep it pointing to the exact live website URL) and
update `websiteUrl` in `PHARMACY_CONFIG`.

---
Website designed & developed by [AsliCreative](https://aslicreative.in).


## Shopping experience
Medicine product grid with photos, quantity steppers, enquiry cart drawer with badge, toast, and WhatsApp enquiry message (name + phone optional). Product photos load from Unsplash; local copies are in `assets/products/` in the full project ZIP. Files are separate: `index.html`, `styles.css`, `script.js`, `assets/`.
