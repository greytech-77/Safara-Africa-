// Handwritten accent (.hand) on a name's distinctive word: the last word that isn't generic.
// Places: Arusha National Park -> "Arusha", Lake Manyara -> "Manyara".
// Lodges: Tortilis Camp -> "Tortilis", Four Seasons Safari Lodge Serengeti -> "Serengeti", Gibb's Farm -> "Gibb's".
const GENERIC =
  /^(national|park|parks|lake|mount|mountain|mountains|crater|reserve|game|island|islands|forest|conservation|area|falls|marine|sanctuary|the|and|&|lodge|lodges|camp|camps|manor|farm|house|nest|gorge|safari|hotel|resort|tented|retreat)$/i;

export function accentName(name: string) {
  const words = name.split(" ");
  let i = words.length - 1;
  while (i > 0 && GENERIC.test(words[i])) i--;
  return (
    <>
      {words.slice(0, i).join(" ")}{i > 0 ? " " : ""}<span className="hand">{words[i]}</span>{i < words.length - 1 ? " " + words.slice(i + 1).join(" ") : ""}
    </>
  );
}
