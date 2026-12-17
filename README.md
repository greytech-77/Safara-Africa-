# Safara Africa Expeditions website (Next.js)

## Run it
    npm install
    npm run dev        # http://localhost:3000
    npm run build && npm start

## What to edit
| You want to change | File |
|---|---|
| Phone, WhatsApp, address, licence, memberships, payments, reviews, founder | `src/content/site.ts` |
| Which countries, trips and pages are public | `publish` in `src/content/site.ts` |
| Trips and prices | `src/content/data/tours.json` |
| Parks, mountains, islands | `src/content/data/places.json` |
| Lodges | `src/content/data/lodges.json`, `src/content/lodge-details.ts` |
| Journal | `src/content/data/journal.json`, `src/content/posts/` |
| FAQs, team | `src/content/data/faqs.json`, `src/content/team.ts` |

A value that is `null` or empty is not shown anywhere on the site. Fill it in and it appears everywhere it belongs.
Keep it that way: do not put sample phone numbers, scores or licence numbers in the files.

Before launch, work through [docs/owner-checklist.md](docs/owner-checklist.md).

## How enquiries reach you
Every form uses `src/lib/deliver.ts`. Copy `.env.example` to `.env.local` and set one or both:

1. **Email**: `RESEND_API_KEY`. The team gets the enquiry and the visitor gets a confirmation with a reference.
2. **Enquiry sheet**: `LEADS_WEBHOOK_URL`. Follow the steps at the top of `docs/enquiry-sheet.gs`.

With neither set, forms tell the visitor to email you instead. They never pretend an enquiry was sent.

## Photos
Stock photos are in `public/images/stock`. `IMAGES-NEEDED.md` lists the ones to replace with your own.
