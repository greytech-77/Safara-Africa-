import data from "./data/faqs.json";
export const faqs = data as { group: string; items: [string, string][] }[];
