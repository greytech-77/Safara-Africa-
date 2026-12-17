# Owner checklist

Only you can supply these. Until you do, the site leaves them out.

## 1. Before launch
- [ ] **Forms.** Set up Resend and verify the domain, or set up the enquiry sheet (`docs/enquiry-sheet.gs`). Then send a test from /contact, from a trip page and from the newsletter box.
- [ ] **Phone and WhatsApp** in `src/content/site.ts`. The WhatsApp buttons appear once the number is in.
- [ ] **Office address** and full social profile links, same file.
- [ ] **TALA licence number**, same file. The site does not say "licensed" until it is there.
- [ ] **Memberships.** Add only those you hold a current certificate for.
- [ ] **Payment methods** you can accept today.
- [ ] **Booking terms.** Decide the deposit, balance date and cancellation scale. Have a lawyer read /terms and /privacy, then set `legalApproved: true`.

## 2. Prices
- [ ] **Kenya, Uganda and Rwanda** are on sale, all "Price on request". Cost them first: gorilla permits alone are about $800 in Uganda and $1,500 in Rwanda, and Uganda may raise its price in January 2027. Confirm with UWA and RDB.
- [ ] Cost every trip from current park fees, lodge contract rates, vehicle, guide, fuel and your margin. Do this for trips that show a price too.
- [ ] For each trip in `priceOnRequest`, put the checked price in `tours.json` and remove its line from the list.

## 3. Trust
- [ ] Real photos from the nine Kenya, Uganda and Rwanda lodges whose old photos showed other lodges. Their pages show the area until then. Replace `image` and remove `imageAlt` in `lodges.json`.
- [ ] Founder name, portrait and a short letter.
- [ ] Guide and team names with real photos, then `team: true`.
- [ ] First real reviews: ask each guest within three days of their return. Add the score with a link to the live profile.
- [ ] Your own photos, starting with the homepage (`IMAGES-NEEDED.md`).
- [ ] Have a guide read the Kilimanjaro, month-by-month and family age text once.
- [ ] Re-check visa, insurance and health text every three months against the official pages.

## 4. Hidden for now
| Hidden | Turn it on when | Setting in `publish` |
|---|---|---|
| Two one-day trips | You decide they fit the brand | `heldTours` |
| Arabic page | Arabic-speaking guides and halal kitchens are confirmed in writing | `habibi` |

# Enquiry follow-up

| When | What to do | Status in the sheet |
|---|---|---|
| At once | The site emails a confirmation with a reference (needs Resend) | New |
| Within one working day | Reply personally. Ask at most three questions: dates, who is travelling, budget | Contacted |
| Within 48 hours of their answers | Send one clear proposal with a price, what is included and an expiry date | Quoted |
| Day 3 after the quote | Ask if it arrived, offer a short call | Follow-up |
| Day 7 | Send one useful thing, such as a lodge photo or a cheaper month | Follow-up |
| Day 14 | Ask whether to keep the dates or close the file | Won or Lost |
| After booking | Invoice, insurance and visa reminders, packing list, guide's name two weeks before | Won |

Write the reason for every lost enquiry. After twenty of them you will know whether to change price, product or speed.
