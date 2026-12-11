# Safara Africa Expeditions website (Next.js)

## Run it
    npm install
    npm run dev        # http://localhost:3000
    npm run build && npm start

## Your own photos
Copy the `public/images` folder from your old project into this project's `public/` folder.
The site then uses your hero photo and lodge photos automatically; until then it shows stock photos.

## Enquiry form email
1. Create a free account at https://resend.com and verify your domain.
2. Copy `.env.example` to `.env.local` and fill in RESEND_API_KEY, ENQUIRY_TO and ENQUIRY_FROM.
3. Restart the site. Without a key, enquiries are only logged in the server console.

## Where to edit content
- `src/content/site.ts`            phone, email, address, WhatsApp, licence numbers, review figures
- `src/content/data/tours.json`    journeys, prices, itineraries, inclusions
- `src/content/data/places.json`   parks, mountains, islands, countries
- `src/content/data/lodges.json`, `journal.json`, `faqs.json`, `styles.json`, `team.json`
- `src/app/terms/page.tsx`         fill in the [__] deposit and balance figures
- Logos: `public/brand/`

## Before launch
- Replace placeholder phone (+255 000 000 000), address, WhatsApp and licence numbers in `site.ts`.
- Review figures are samples: replace them and set `reviewsAreSamples: false` (or remove the section).
- Have the privacy policy and booking terms checked, then remove the draft notes on those pages.
- Old site URLs (/parks/..., /beaches/..., /trekking/..., /accommodations/...) redirect to the new pages.
