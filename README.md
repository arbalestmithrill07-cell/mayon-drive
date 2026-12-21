# Mayon Drive Car Rental Services

Website for **Mayon Drive Car Rental Services** — Bicol Region, Philippines.
*"Your Journey, Our Pride."*

## Features
- Black & gold branding using the Mayon Drive logo and banner
- Services, fleet, Bicol tours, how-it-works and FAQ sections
- **WhatsApp booking system**: customers fill in the booking form and WhatsApp opens with the full booking (with a reference number) already typed to the business WhatsApp number — they just press send
- Floating WhatsApp chat button and quick-chat links
- Fully responsive (phone, tablet, desktop); no backend required

## Editing
Open `script.js` and change the `CONFIG` block at the top:
- `whatsappNumber` — the number bookings are sent to (digits only, country code first, e.g. `639XXXXXXXXX`)
- `fleet` — vehicle types, example models and seats

Images live in `assets/` (`logo.jpg`, `banner.jpg`).

## Run locally
```
python -m http.server 5510
```
Then open http://localhost:5510

## Hosting
Hosted free on GitHub Pages (Settings → Pages → Deploy from branch `main`, folder `/root`).
