import { habibiOgImage, ogSize } from "@/components/habibi/habibiOgImage";

export const alt = "Habibi in Serengeti: Tanzania safaris with Arabic-speaking guides and halal meals";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return habibiOgImage("en");
}
