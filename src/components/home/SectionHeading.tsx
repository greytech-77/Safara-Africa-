// Two-line section heading: the second line is in the handwritten script, on its own line.
// e.g. <SectionHeading title="Your tailor-made" italic="journey" />
// Both lines share one colour (ink, or linen on dark bands); the second line is in the handwritten script.
// italicClassName may add classes to the second line, but its text colours are ignored so the line always matches the first.
export default function SectionHeading({
  title,
  italic,
  light = false,
  center = false,
  id,
  className = "",
  color,
  italicClassName = "",
  as: Tag = "h2",
}: {
  title: string;
  italic: string;
  light?: boolean;
  center?: boolean;
  id?: string;
  className?: string;
  color?: string;
  italicClassName?: string;
  as?: "h1" | "h2";
}) {
  return (
    <Tag
      id={id}
      className={`font-serif text-[clamp(40px,4.2vw,58px)] font-medium leading-[1.05] ${color ?? (light ? "text-linen" : "text-ink")} ${center ? "text-center" : ""} ${className}`}
    >
      <span className="block">{title}</span>
      <span className={`script-line block ${italicClassName.split(" ").filter((c) => !c.startsWith("text-")).join(" ")}`}>{italic}</span>
    </Tag>
  );
}
