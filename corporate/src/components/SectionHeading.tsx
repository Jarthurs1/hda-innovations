type SectionHeadingProps = {
  title: string;
  lede: string;
  tone?: "default" | "navy";
};

export function SectionHeading({ title, lede, tone = "default" }: SectionHeadingProps) {
  const titleColor = tone === "navy" ? "text-white" : "text-navy-900";
  const ledeColor = tone === "navy" ? "text-mist" : "text-muted";

  return (
    <div className="max-w-2xl">
      <h2 className={`font-serif text-3xl tracking-tight md:text-4xl ${titleColor}`}>{title}</h2>
      <p className={`mt-4 text-base leading-7 ${ledeColor}`}>{lede}</p>
    </div>
  );
}
