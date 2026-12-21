# Mayon Drive Car Rental Services

[Open the website](https://arbalestmithrill07-cell.github.io/mayon-drive/)

The site runs as static HTML, CSS and JavaScript on GitHub Pages. Open `index.html` locally to preview it. Updates pushed to the `main` branch are published from the repository root.

## Booking requests

Customers choose a service, fill out the trip form and open a WhatsApp chat with +63 9XX XXX XXXX. They must press Send in WhatsApp. Mayon Drive handles quotes, availability and confirmation in the chat.

The website runs the form in the browser and passes the request to WhatsApp through a prefilled link. It has no reservation database, payment processing, automatic replies or calendar synchronization. Pick-up times use the Asia/Manila time zone.

## Updating the site

- Edit `index.html` for the services, contact links, and FAQs.
- Edit `app.js` for trip validation and the WhatsApp message template. When changing the contact number, update both files.
- Edit `styles.css` for typography, layout, and colors.
- The business supplied the Mayon Drive banner and logo. The scenic and service images are generated illustrations of the services. Confirm specific vehicles directly with Mayon Drive.
- DM Sans and Montserrat are hosted locally. The font licenses are included in `assets`.

Keep customer information and private business records out of this public repository.
