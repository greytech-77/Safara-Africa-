// Two-line section heading, e.g. <SectionHeading title="Your tailor-made" italic="journey" />
// The second line is in Cormorant italic. `script` switches it to the handwritten font: use that for one heading per page
// at most, so it stays an accent and the headings stay easy to read.
// Both lines share one colour; text colours in italicClassName are ignored so the line always matches the first.
export default function SectionHeading({
  title,
  italic,
  light = false,
  center = false,
  id,
  className = "",
  color,
  italicClassName = "",
  script = false,
  oneLine = false,
  as: Tag = "h2",
}: {
  title: string;
  italic?: string; // leave out for a one-line heading
  light?: boolean;
  center?: boolean;
  id?: string;
  className?: string;
  color?: string;
  italicClassName?: string;
  script?: boolean;
  oneLine?: boolean; // both parts on one line on desktop and smaller on phones, to save height
  as?: "h1" | "h2";
}) {
  return (
    <Tag
      id={id}
      className={`font-serif ${oneLine ? "text-[34px] sm:text-[clamp(40px,4.2vw,58px)]" : "text-[clamp(40px,4.2vw,58px)]"} font-medium leading-[1.05] ${color ?? (light ? "text-linen" : "text-ink")} ${center ? "text-center" : ""} ${className}`}
    >
      <span className={oneLine ? "block lg:inline" : "block"}>{title}</span>{oneLine && " "}
      {italic && <span className={`${script ? "script-line" : "font-normal italic"} ${oneLine ? "block lg:inline" : "block"} ${italicClassName.split(" ").filter((c) => !c.startsWith("text-")).join(" ")}`}>{italic}</span>}
    </Tag>
  );
}
