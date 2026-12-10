// Gives every place page the Serengeti structure (photo highlights and a 12-month guide), built from the
// existing content in places.json. Hand-written extras in destination-extras.ts always win.
//
// TO CHECK before publishing: the month texts below are general wording built from each place's dry/green
// seasons, beach ratings or "Best months". Many photos are stand-ins (see IMAGES-NEEDED.md).
import { img } from "./site";
import type { Highlight, MonthGuide } from "./destination-extras";
import type { Place } from "./destinations";

type Photo = { image: string; imageAlt: string };
const U = (id: string, imageAlt: string): Photo => ({ image: img(id, 1200), imageAlt });
const L = (file: string, imageAlt: string): Photo => ({ image: `/images/${file}`, imageAlt });

// photos we know the content of
const KILI_ACACIA = U("1631646109248-a7264aae1790", "Acacia trees in front of Mount Kilimanjaro");
const LIONESSES = U("1507088164404-020d1e905959", "Three lionesses walking through dry grass");
const GIRAFFES = U("1538209647246-bb82d2e4b372", "A tower of giraffes standing on the savanna");
const ZEBRAS = U("1664793484534-497c51a08efb", "Zebras on green plains");
const BALLOON = U("1707410436217-9ac6188cd762", "A hot-air balloon above acacia trees on the plains");
const CROSSING = U("1564101160531-4838e8a5f4e7", "Wildebeest crossing a river");
const VEHICLE_LION = U("1709402606682-400133d92ab2", "A safari vehicle stopped beside a lion at sunset");
const VEHICLE_GREEN = U("1710077539513-6d0b9cf273e2", "An open safari vehicle in green bush");
const CHEETAH = U("1720449200587-af15f6c20cba", "A cheetah sitting in long grass");
const HIPPOS_RIVER = U("1673283961733-244a7879ac2d", "Hippos and a fish eagle on a river");
const HIPPO = U("1664760536094-d236cb75e506", "A hippo standing in green grass");
const FLAMINGOS = U("1710136678658-a12caee832a7", "Flamingos wading in a lake");
const FOREST_ROAD = U("1489640818597-89b1edc97db5", "A road through thick green rainforest");
const FOREST_TREKKERS = U("1653645800971-b46f2322da3c", "Walkers on a trail in the rainforest");
const LAKE_HILLS = U("1697947864867-3e1ec7c4f9f1", "A calm lake between green hills");
const LAKE_DUSK = U("1494500764479-0c8f2919a3d8", "A lone tree standing in still water at dusk");
const TERRACES = U("1551357141-f73a8402ceb3", "Terraced hills above a lake");
const GREEN_HILLS = U("1777310569880-e20082e2c8ea", "Green hills and a wide valley");
const HIGH_VIEW = U("1567082998395-94ec44aa5568", "A view over hills and plains from high ground");
const PALMS = U("1665449831038-ba84c387a711", "Palm trees on the coast");
const ZNZ_BEACH = U("1575999502951-4ab25b5ca889", "Turquoise water and a white-sand beach on Zanzibar");
const SANDBAR = U("1577702066866-6c8897d06443", "An island and sandbar in clear water, seen from the air");
const ISLET = U("1594629242947-2f81cf63803e", "A small island in deep blue water, seen from the air");
const WHALE_SHARK = U("1540202404-b2979d19ed37", "A whale shark seen from above");
const GORILLA_UG = U("1762358511314-ac38f03cffbd", "A mountain gorilla in the forest");
const GORILLA_LEAVES = U("1773975006646-04184f1eb137", "A mountain gorilla among forest leaves");
const ELEPHANTS_RIVER = U("1728238054897-05023133fe90", "Elephants at a dry river bed");
const BOAT = L("accomodations/prison-island2.jpg", "A boat heading out over clear turquoise water");
const ISLAND_AIR = L("accomodations/Zanzibar_Prison_Island.jpg", "A small island in turquoise water, seen from the air");
const SPICES = L("accomodations/zanzibarkarafuu.jpg", "Spices and pulses in baskets at a market");
const SEA_TERRACE = L("accomodations/nungwi.jpg", "A table on a terrace above the sea");
const WILD_DOG = L("wildlife/wild-dog-kalahari.jpg", "An African wild dog");
const CROC = L("wildlife/crocodile-lake-baringo.jpg", "A Nile crocodile on a riverbank");
const ROTHSCHILD = L("wildlife/rothschild-giraffe-uganda.jpg", "A Rothschild’s giraffe browsing");
const WHITE_RHINO = L("wildlife/white-rhino-calves.jpg", "White rhino with calves in grassland");
const BLACK_RHINO = L("wildlife/black-rhino-etosha.jpg", "A black rhino in dry bush");
const ORYX = L("wildlife/beisa-oryx.jpg", "A Beisa oryx in dry bush");
const CHIMP_WALK = L("wildlife/chimpanzee-walking-kibale.jpg", "A chimpanzee walking in the forest");
const CHIMP_FIG = L("wildlife/chimpanzee-fig-kibale.jpg", "A chimpanzee eating figs");

// One photo per highlight, in the order of the place's list (special, things to do, or routes).
const PHOTOS: Record<string, Photo[]> = {
  ngorongoro: [
    L("accomodations/NGOROZEBRAA.jpg", "Zebra and wildebeest grazing on the crater floor below the crater wall"),
    L("accomodations/Ngorongoro-rhinos.jpg", "Black rhino grazing on the crater floor"),
    L("accomodations/best-ngorongoro-crater-in-tanzania.jpg", "Travellers at a viewpoint on the crater rim"),
    L("accomodations/Ngorongoro-1001.jpg", "The green crater floor and lake seen from the rim"),
  ],
  "maasai-mara": [CROSSING, L("wildlife/leopard-maasai-mara.jpg", "A leopard walking through the grass in the Maasai Mara"), BALLOON, VEHICLE_LION],
  amboseli: [L("wildlife/elephants-tsavo-running.jpg", "A family of elephants on the move"), L("accomodations/kiliHD.jpeg", "Mount Kilimanjaro above an acacia tree"), VEHICLE_LION, GIRAFFES],
  "nairobi-national-park": [L("wildlife/black-rhino-lake-nakuru.jpg", "A black rhino grazing in green grass"), U("1635595358293-03620e36be48", "Zebras grazing with the Nairobi skyline behind"), L("lodges/giraffe-manor.jpg", "A giraffe looking in through a window at Giraffe Manor"), VEHICLE_LION],
  samburu: [ORYX, L("wildlife/elephant-tsavo-red.jpg", "An elephant dusted with red earth"), L("wildlife/leopard-cub-maasai-mara.jpg", "A young leopard lying in the grass"), U("1702498257321-6b5907efcda5", "A giraffe in golden evening light")],
  tarangire: [
    L("lodges/tarangire-treetops-dusk-elephant.jpg", "An elephant feeding in the bush at dusk"),
    L("accomodations/tarangire_kuro_treetops.jpg", "Raised tents beside a giant baobab tree"),
    L("lodges/tarangire-treetops-twilight.jpg", "Twilight over the bush"),
    L("lodges/tarangire-treetops-sunset.jpg", "The sun setting over the Tarangire bush"),
  ],
  bwindi: [L("wildlife/gorilla-bwindi.jpg", "A mountain gorilla feeding in the forest"), L("wildlife/gorilla-bwindi-root.jpg", "A mountain gorilla chewing on a root"), FOREST_ROAD, L("lodges/bwindi-lodge.jpg", "Forested hills around a lodge in Bwindi")],
  nyerere: [HIPPOS_RIVER, WILD_DOG, VEHICLE_GREEN, ZNZ_BEACH],
  mikumi: [ZEBRAS, GIRAFFES, HIPPO, U("1783531800856-8d3e3f819fac", "A safari vehicle at the Mikumi National Park gate")],
  "lake-manyara": [LIONESSES, FLAMINGOS, FOREST_TREKKERS, GIRAFFES],
  ruaha: [WILD_DOG, CHEETAH, GIRAFFES, ELEPHANTS_RIVER],
  saadani: [PALMS, HIPPOS_RIVER, GIRAFFES, ISLAND_AIR],
  "arusha-national-park": [GIRAFFES, LAKE_HILLS, FOREST_ROAD, KILI_ACACIA],
  mkomazi: [BLACK_RHINO, ORYX, HIGH_VIEW, VEHICLE_GREEN],
  mahale: [CHIMP_FIG, LAKE_HILLS, FOREST_ROAD, SANDBAR],
  "lake-bunyonyi": [LAKE_HILLS, TERRACES, LAKE_DUSK, GORILLA_UG],
  "queen-elizabeth": [HIPPOS_RIVER, LIONESSES, CHIMP_WALK, L("lodges/kyambura-gorge-lodge.jpg", "Sunrise over forested hills")],
  kibale: [L("wildlife/chimpanzee-kibale.jpg", "A chimpanzee sitting in the forest"), CHIMP_FIG, L("wildlife/red-colobus-kibale.jpg", "A red colobus monkey in the trees"), TERRACES],
  "murchison-falls": [U("1671360788724-100050645e10", "The Nile forcing through the gorge at Murchison Falls"), CROC, ROTHSCHILD, HIPPOS_RIVER],
  "lake-nakuru": [L("wildlife/black-rhino-lake-nakuru.jpg", "A black rhino in the grass at Lake Nakuru"), ROTHSCHILD, FLAMINGOS, WHITE_RHINO],
  volcanoes: [L("wildlife/gorilla-mother-baby.jpg", "A mountain gorilla mother holding her baby"), GORILLA_LEAVES, FOREST_TREKKERS, GREEN_HILLS],
  tsavo: [L("wildlife/elephant-tsavo-red.jpg", "An elephant dusted red by Tsavo’s soil"), HIPPOS_RIVER, L("wildlife/elephants-tsavo-running.jpg", "Red-dusted elephants on the move"), PALMS],
  akagera: [WHITE_RHINO, LAKE_HILLS, VEHICLE_LION, CROC],
  "lake-kivu": [LAKE_HILLS, TERRACES, GREEN_HILLS, LAKE_DUSK],
  nyungwe: [CHIMP_WALK, FOREST_ROAD, L("wildlife/colobus-face.jpg", "A black-and-white colobus monkey"), FOREST_TREKKERS],
  pemba: [ISLET, BOAT, SPICES, PALMS, SANDBAR, LAKE_DUSK],
  mafia: [WHALE_SHARK, BOAT, SANDBAR, ISLET, L("accomodations/znz1.jpg", "Paintings for sale in a narrow old-town street"), ZNZ_BEACH],
  thanda: [SANDBAR, BOAT, ISLET, ISLAND_AIR, SEA_TERRACE, ZNZ_BEACH],
  zanzibar: [L("accomodations/znz1.jpg", "Paintings for sale in a narrow Stone Town street"), SPICES, BOAT, SANDBAR, ISLAND_AIR, SEA_TERRACE, ZNZ_BEACH, FOREST_ROAD],
  kilimanjaro: [
    L("accomodations/machame-camp.jpg", "Tents at Machame Camp with the summit behind"),
    L("accomodations/Shira-Camp.jpg", "Tents on the Shira Plateau at sunset"),
    L("accomodations/uhurupeak.jpg", "Climbers at the Uhuru Peak sign"),
    L("accomodations/Karanga-Camp.jpg", "Tents at Karanga Camp below the summit"),
    L("accomodations/barranco.jpg", "Tents at Barranco Camp below the snow-capped summit"),
  ],
  "mount-meru": [U("1673667618122-359046273a77", "The slopes of Mount Meru"), GIRAFFES, KILI_ACACIA],
  "ol-doinyo-lengai": [HIGH_VIEW, LAKE_DUSK, LIONESSES],
  usambara: [HIGH_VIEW, FOREST_ROAD, U("1642670022167-3df5e498cd8d", "A green mountain peak in the Usambara")],
};

// ---------- highlights ----------
// Parks use "special", beaches "things to do", treks their routes (name, length and description).
export function highlightsFor(d: Place): { heading: [string, string]; items: Highlight[] } {
  const photos = PHOTOS[d.slug] ?? [];
  const at = (i: number): Photo => photos[i % Math.max(photos.length, 1)] ?? { image: img(d.image, 1200), imageAlt: d.name };
  if (d.highlights?.length) return { heading: ["What makes it", "special"], items: d.highlights };
  if (d.special?.length) return { heading: ["What makes it", "special"], items: d.special.map((title, i) => ({ title, ...at(i) })) };
  if (d.experiences?.length) return { heading: ["What makes it", "special"], items: d.experiences.map(([title, line], i) => ({ title, line, ...at(i) })) };
  if (d.doThings?.length) return { heading: ["Things to", "do"], items: d.doThings.map((title, i) => ({ title, ...at(i) })) };
  if (d.options?.length) return { heading: ["Routes", "to choose from"], items: d.options.map(([len, title, line], i) => ({ title, line: `${len} · ${line}`, ...at(i) })) };
  return { heading: ["What makes it", "special"], items: [] };
}

// ---------- month guide ----------
const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const monthIndex = (w: string) => MONTH_NAMES.findIndex((m) => m.toLowerCase() === w.toLowerCase());

// "January to early March, June to October (dry season)" -> {0,1,2,5,6,7,8,9}
export function parseMonths(s?: string): Set<number> {
  const out = new Set<number>();
  if (!s) return out;
  for (const part of s.replace(/\(.*?\)/g, "").split(/&|,| and /)) {
    const found = (part.match(/[A-Za-z]+/g) ?? []).map(monthIndex).filter((i) => i >= 0);
    if (found.length === 1) out.add(found[0]);
    if (found.length >= 2) for (let i = found[0]; ; i = (i + 1) % 12) { out.add(i); if (i === found[1]) break; }
  }
  return out;
}

const sentence = (s: string) => (/[.!?]$/.test(s) ? s : `${s}.`);

export function monthGuideFor(d: Place, photos: Photo[]): MonthGuide[] | undefined {
  if (d.monthGuide?.length === 12) return d.monthGuide;
  const pic = (i: number): Photo => photos[i % Math.max(photos.length, 1)] ?? { image: img(d.image, 1200), imageAlt: d.name };

  // parks: dry and green seasons
  if (d.dry || d.green) {
    const dry = parseMonths(d.dry);
    const green = parseMonths(d.green);
    return MONTH_NAMES.map((month, i) => {
      if (dry.has(i)) return {
        month, season: "Dry season", where: "One of the best months to go",
        text: d.dryBest ? `${sentence(d.dryBest)} The driest time of year, and usually the easiest for getting around.` : "The driest time of year, and usually the easiest for getting around.",
        ...pic(0),
      };
      if (green.has(i)) return {
        month, season: "Green season", where: "Green, quiet and fresh",
        text: d.greenBest ? `${sentence(d.greenBest)} Expect rain, and fewer visitors.` : "The rains turn the land green. Expect showers, and fewer visitors.",
        ...pic(1),
      };
      return { month, season: "Between seasons", where: "A good month, with some rain", text: "Between the main dry and rainy seasons. Showers are possible; ask us what to expect in this month.", ...pic(2) };
    });
  }

  // beaches: Best / Good / Mixed ratings
  if (d.months?.length === 12) {
    const words: Record<string, [string, string, string, number]> = {
      Best: ["Best time", "One of the best months to go", "Settled, sunny weather. Ideal for the beach and time on the water.", 0],
      Good: ["Good time", "A good month to go", "Mostly good weather, with the chance of a shower.", 2],
      Mixed: ["Mixed weather", "The rainy months", "Expect showers. Ask us which lodges are open this month.", 1],
    };
    return d.months.map((r, i) => {
      const [season, where, text, p] = words[r] ?? words.Good;
      // the best months show the place's own photo (its beach), the others highlight photos
      const photo = p === 0 ? { image: img(d.image, 1200), imageAlt: `${d.name}: ${d.teaser}` } : pic(p);
      return { month: MONTH_NAMES[i], season, where, text, ...photo };
    });
  }

  // treks: the "Best months" fact
  const best = d.facts?.find(([k]) => /best (months|season)/i.test(k))?.[1];
  if (best) {
    const good = parseMonths(best);
    return MONTH_NAMES.map((month, i) => good.has(i)
      ? { month, season: "Best months", where: "One of the best months to go", text: "Drier, clearer weather, and the most popular time on the trails.", ...pic(0) }
      : { month, season: "Rainy months", where: "Wetter and quieter", text: "More rain and quieter trails. Ask us whether this month suits your plans.", ...pic(1) });
  }
  return undefined;
}
