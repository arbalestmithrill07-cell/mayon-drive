# Mayon Drive Car Rental Services

Website for **Mayon Drive Car Rental Services** — Bicol Region, Philippines.
*"Your Journey, Our Pride."*

## Features
- Black & gold branding using the Mayon Drive logo and banner
- Services, fleet, Bicol tours, how-it-works and FAQ sections
- Customers can review their booking request, copy it, or select a recipient in WhatsApp. No business phone number is embedded in the website.
- Fully responsive (phone, tablet, desktop); no backend required

## Editing
Open `script.js` and change the `CONFIG` block at the top:
- `whatsappNumber` — leave `""` until the business number is ready. Then enter it in international format, digits only (e.g. `639XXXXXXXXX`): the booking button will open a WhatsApp chat straight to that number with the booking typed in, and "Chat on WhatsApp" buttons appear. While empty, customers copy their request or pick the recipient in WhatsApp themselves.
- `fleet` — vehicle types, example models and seats

Images live in `assets/` (`logo.jpg`, `banner.jpg`).

## Run locally
```
python -m http.server 5510
```
Then open http://localhost:5510

## Hosting
Hosted free on GitHub Pages (Settings → Pages → Deploy from branch `main`, folder `/root`).
