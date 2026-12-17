# Homepage images needed

The homepage uses the best photos already in the project. These slots would be better with the photos described below.

| Section | Slot | Using now | Wanted |
|---|---|---|---|
| Our story | Large photo | Lone acacia on golden savanna | Sundowner terrace at a camp |
| Your tailor-made journey | Full-height photo | Safari vehicle among green trees | Guests at a bush breakfast |
| Find your inspiration | Honeymoon | Hot-air balloons over a river | Couple at a sundowner |
| Find your inspiration | Family | Safari vehicle among green trees (also used in the olive band) | Children tracking with a guide |
| Find your inspiration | Private luxury | Lodge lounge (black and white) | Plunge pool at dusk |
| Find your inspiration | Fly-in | Hot-air balloon above acacias | Light aircraft on a bush airstrip |
| Find your inspiration | Zanzibar | Turquoise beach | Dhow at sunset |
| Destinations | Ngorongoro | Three lionesses | The crater from the rim |
| Destinations | Zanzibar | Boats off a white beach | Nungwi water |
| Before you travel | Budget | Wildebeest on plains | Bush picnic |
| Before you travel | Families | Giraffes | Child with binoculars |
| Before you travel | Insurance | Acacias and Kilimanjaro | Airport arrivals |
| Before you travel | What is included | Vehicles among wildebeest | Safari vehicle at sunrise |
| Closing call to action | Background | Sunset over the savanna | Campfire under the stars |
| Our story | Founder portrait | Not shown until added in `src/content/site.ts` | Founder portrait, portrait shape, 1200px tall |

The slot definitions are in `src/app/page.tsx` (the `moods`, `tiles` and `faqCards` lists and the section markup).

# Destination pages

Every destination page uses the place's existing photo for the hero and the closing call to action. Photo slots that only the Serengeti has filled in so far:

| Destination | Slot | Using now | Wanted |
|---|---|---|---|
| Serengeti | Highlight: A balloon at sunrise | Balloons over a river (not confirmed as the Serengeti) | Balloon over the Serengeti at sunrise |
| Serengeti | Highlight: Big cats of Seronera | Lionesses in dry grass | Lioness on a kopje |
| Serengeti | Highlight: Calving season | Wildebeest on plains | Newborn wildebeest |
| Serengeti | When to go (5 seasons) | Stock plains and herd photos | One real photo per season |
| Serengeti | Closing call to action | Hero photo (acacia) | Sundowner on a kopje |
| All lodges | Where to stay | Placeholder photos for most lodges | Each lodge's own press photos (agent media kit) |

Every other place page now uses the Serengeti structure. Its highlight and month photos are set in `src/content/place-structure.ts` (one photo per highlight, in list order). Photos marked **stand-in** are real photos that suit the page but don't show that exact thing. Replace them with your own when you have them.

| Destination | Good matches now | Stand-ins to replace |
|---|---|---|
| Ngorongoro | Crater floor, black rhino | Maasai village visits (crater-rim viewpoint), Olduvai Gorge (view into the crater) |
| Maasai Mara | River crossing, leopard, balloon | Private conservancies (vehicle with lion) |
| Amboseli | Elephants, Kilimanjaro view | Observation Hill, Maasai community visits |
| Nairobi National Park | Rhino, zebras with the skyline, Giraffe Manor | Ivory Burning Site |
| Samburu | Oryx, elephant, leopard | Samburu community visits (giraffe) |
| Tarangire | Elephant, baobab tents | Walking and night drives, birdlife (sunset photos) |
| Bwindi | Gorillas | Forest birds (forest road), community walks (lodge) |
| Nyerere | Boat safari (hippos on the river), wild dog | Walking and fly camping, fly-in from Zanzibar |
| Mikumi | Plains, giraffe, hippo, park gate | None |
| Lake Manyara | Flamingos | Tree-climbing lions (lionesses on the ground), treetop walkway, Mto wa Mbu |
| Ruaha | Wild dog, elephants at the river | Few vehicles (cheetah), walking safaris (giraffes) |
| Saadani | Giraffes | Beach game drives (palms), Wami River boat, hop from Zanzibar |
| Arusha National Park | Giraffes, Kilimanjaro view | Momella Lakes canoeing, waterfall walk |
| Mkomazi | Black rhino, oryx | Birdlife, few vehicles |
| Mahale | Chimpanzee | Lake beaches, waterfalls, snorkelling |
| Lake Bunyonyi | Lake and terraced hills | Island visits, swimming, rest days |
| Queen Elizabeth | Kazinga Channel (hippos), chimpanzee | Tree-climbing lions, crater lakes |
| Kibale | Chimpanzees, red colobus | Crater lakes near Fort Portal |
| Murchison Falls | The falls, crocodile, giraffe | Shoebill trips |
| Lake Nakuru | Rhinos, Rothschild’s giraffe, flamingos | Baboon Cliff viewpoint |
| Volcanoes | Gorillas | Golden monkeys, Dian Fossey’s grave, volcano hikes |
| Tsavo | Red elephants | Mzima Springs, lava flows, Kenya coast |
| Akagera | Rhino, crocodile | Lake Ihema boat trip, night drives |
| Lake Kivu | Lake views | Coffee farms, Congo Nile Trail |
| Nyungwe | Chimpanzee, colobus | Canopy walkway, waterfall trail |
| Pemba, Mafia, Thanda | Islands, sea, whale shark (Mafia) | Diving, clove farms, forest walks, sailing, spa: most photos are from Zanzibar or elsewhere |
| Zanzibar | Stone Town, spices, Prison Island, beach | Dolphin trips, sunset dhow, Jozani Forest |
| Kilimanjaro | Camp photos for every route | Not route-specific (e.g. Rongai uses Karanga Camp) |
| Mount Meru, Ol Doinyo Lengai, Usambara | Meru slopes, Usambara peak | Most route photos are general views |

The month guide reuses these photos (one for the dry/best months, one for the rainy months, one for in-between months).

# Country pages

| Country | Slot | Using now | Wanted |
|---|---|---|---|
| Tanzania | Hero | Kilimanjaro above the plains | Kilimanjaro with elephants |
| Tanzania | Region: Northern circuit | Ngorongoro from the rim (done) | — |
| Tanzania | Region: Southern circuit | Nyerere river photo | Boat safari on the Rufiji |
| Tanzania | Region: Coast & islands | Zanzibar beach | Dhow off Nungwi |
| Tanzania | Region: Mountains | Acacias and Kilimanjaro | Kilimanjaro above the clouds |
| Tanzania | Region: Western Tanzania | Chimpanzee (Uganda tour photo) | Chimpanzee at Mahale |
| Tanzania | Reasons: Climb Kilimanjaro | Uhuru Peak sign (done) | — |
| Tanzania | Reasons: Ngorongoro | Lionesses | Crater floor |
| Tanzania | People and culture | [PLACEHOLDER] block | Maasai elders at a boma, with the community's consent |
| Tanzania | Closing call to action | Country photo (migration) | Dhow at sunset |
| Rwanda | Hero | Gorilla mother and baby, Volcanoes NP (was an aerial of Kigali) | Volcanoes in mist |
| Rwanda | Card, tile and closing photo | Lake Kivu hills (also the Lake Kivu card) | Volcanoes in mist |
| All countries | Hero sharpness | Stock photos are 2000px wide, soft on large and retina screens | Originals at least 3000px wide |
| Kenya, Uganda, Rwanda | Continue tiles | Each country's photo | Maasai Mara sunset; gorilla in Bwindi; volcanoes in mist |

# Travel-style pages (/travel-styles/…)

Each page lives in its own file under `src/app/travel-styles/<slug>/page.tsx`. Photos marked **stand-in** are real photos that suit the page but don't show that exact thing.

| Page | Slot | Using now | Wanted |
|---|---|---|---|
| Honeymoon | Hero | Candlelit table by a pool at sunset (Four Seasons) | A couple at a candlelit sundowner |
| Honeymoon | Moment: Sunset sail on a dhow | **Stand-in:** jetty with thatched shelters | A dhow under sail at sunset |
| Honeymoon | Camps: &Beyond Crater Lodge, Gibb's Farm | Placeholder lodge photos | Each lodge's press photos |
| Honeymoon | Camps: Zanzibar hotel | **Stand-in:** canopy bed (Meliá Zanzibar photo) | The chosen Zanzibar hotel |
| Family | Ages: little ones, teens, grandparents | Warthogs, balloon, fire pit | Families with children on safari (with consent) |
| Family | Adventure: Maasai skills | **Stand-in:** a guide showing visitors how to make fire (Hadzabe, not Maasai) | A Maasai cultural visit with children |
| Family | Hero collage | Vehicle, pool, giraffes | A family in a safari vehicle |
| Private luxury | Lodges list (6) | Placeholder photos, except Four Seasons and Giraffe Manor | Each lodge's press photos |
| Great Migration | Hero | Herds running in dust (journal photo, 2000px wide) | A high-resolution action shot |
| Fly-in | Hero | Aerial island and sandbar | A light aircraft over the plains or an airstrip |
| Fly-in | Route stop: Arusha | Kilimanjaro International Airport | The Arusha airstrip, or a light aircraft boarding |
| Group | Hero | Three safari vehicles among wildebeest | Your own group in the vehicles |
| Group | Who travels together | Fire pit, safari vehicle, lionesses, candlelit table, Kilimanjaro | Real groups of guests (with consent) |
| Group | Homepage tile | **Stand-in:** a pride of lionesses | A group at a sundowner |

## Travel-style placeholders (do not publish while these show)
- Honeymoon: the "honeymoon touch" for each camp; the Zanzibar hotel; the chapter text (an example 12-day shape, TO CHECK).
- Family: children's health advice; the age-by-age text (TO CHECK). Lodge tags appear only where the lodge data mentions a pool, a kids' programme or family rooms.
- Private luxury: row IV "One person, always" (TO CHECK).
- Great Migration: seasonal camp names; month text (shared with the Serengeti page, to be checked by the guides).
- Fly-in: luggage weight limit; the example route text.
- Group: largest group size and number of vehicles; group rates; group deposit and payment terms.
- All pages: reviews stay hidden until real ones are added in `src/content/style-pages.ts` (STYLE_REVIEWS).

# Camps & lodges (/lodges and /lodges/…)

Lodge page details live in `src/content/lodge-details.ts` (all optional; empty sections are hidden). Ask each lodge for its **agent media kit**.

| Lodge | Slot | Using now | Wanted |
|---|---|---|---|
| Gibb’s Farm | Hero | The lodge’s own garden photo (the only real one) | Veranda at golden hour |
| Gibb’s Farm | A day here (5 moments) | Reuses the photos above | One photo per moment |
| Tarangire Treetops, Four Seasons Serengeti | Photo row and lightbox | Real photos already in the project | More from the media kits |
| All other lodges | Hero only | One photo each (most from `public/images/lodges/placeholders/`) | Media kits: rooms, gallery, day moments |
| Overview | “Can’t decide?” photo | Campfire at Tarangire Treetops | — |

## Lodge facts to collect
- Gibb’s Farm: the page shows only its garden photo and confirmed text. Ask the lodge for rooms, gallery photos, driving times, children, Wi-Fi and accessibility, then add them to `lodge-details.ts`.
- &Beyond Ngorongoro Crater Lodge: the old photo was of another lodge, so the page shows crater wildlife until you have the lodge’s own photo.
- Overview: check every lodge’s one-line description (the existing summaries are used), and the three “How we choose” texts, especially “Good for the land”.

## Habibi in Serengeti (/habibi-in-serengeti and /ar/habibi-in-serengeti)

| Section | Slot | Using now | Wanted |
|---|---|---|---|
| Hero | Full-bleed photo | Safari vehicles among wildebeest herds | A Gulf family on a private game drive, elephants close by, golden light |
| A day built around the five prayers | Photo | Sunrise over a lodge garden (Legendary Lodge) | A prayer mat on a lodge deck at sunrise |
| Zanzibar, a familiar welcome | Photo | Boats off a white beach | A carved Stone Town door and a minaret |
| Meet your guides | Portraits 200×260 + greeting videos with Arabic and English captions | Section hidden (no confirmed guides yet) | One portrait and one short video per Arabic-speaking guide |
| Lodges we have checked for you | 3 lodge photos | Section hidden (no lodge has confirmed in writing yet) | Set `habibi: { confirmed: true, features }` in src/content/lodge-details.ts |
| Share images | 1200×630, one per language | Generated: photo + "Habibi in Serengeti" in English only (the generator cannot join Arabic letters) | Designed images with the Arabic mark «حبيبي في سيرينغيتي» |
| Packages | 72×56 thumbnails | Tour photos; honeymoon uses the candlelit pool table | Optional: one photo chosen per package |

# Team page

People and words are set in `src/content/team.ts`. A person without a portrait file is not shown on the live site.

| Slot | Using now | Wanted |
|---|---|---|
| Top photo | **Stand-in:** sunrise over a lodge garden in Arusha | The whole team in the garden, landscape, at least 2400px wide |
| Portraits | None yet, so the departments are hidden on the live site | One portrait per person, 4:5, about 1000×1250px, same light and background, saved as `public/images/team/<slug>.jpg` |

Roles expected: Senior Safari Guide, Safari Guides, Mountain Guide; Travel Consultant, Sales Manager, Reservations Manager, Reservations Executive; Operations (Arusha), Marketing Manager, Brand and Content Lead.

Words still needed from the business: the year Safara began, who founded it and why, and for each person their name, role, languages, year joined and a short quote.
