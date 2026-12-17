// Choices on the /contact booking form; the API route only accepts these values.
import { publish } from "./site";
export const DESTINATIONS = ["Tanzania safari", "Safari & Zanzibar", "Kilimanjaro climb", "Zanzibar only", ...publish.countries.filter((c) => c !== "Tanzania"), "Not sure yet"];
export const STYLES = ["Mid-range", "Private luxury", "Honeymoon", "Family"];
export const BUDGETS = ["Under $3k", "$3k-5k", "$5k-8k", "$8k+"];
