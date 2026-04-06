type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl";
  const titleColor = tone === "light" ? "text-white" : "text-[var(--navy-950)]";
  const bodyColor = tone === "light" ? "text-white/70" : "text-[var(--slate-700)]";
  const eyebrowColor =
    tone === "light"
      ? "bg-[rgba(201,166,107,0.12)] text-[var(--gold-400)]"
      : "bg-[rgba(201,166,107,0.12)] text-[var(--gold-500)]";

  return (
    <div className={alignment}>
      <span
        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] ${eyebrowColor}`}
      >
        {eyebrow}
      </span>
      <h2 className={`mt-4 text-3xl font-semibold tracking-tight sm:text-4xl ${titleColor}`}>{title}</h2>
      <p className={`mt-4 text-base leading-7 sm:text-lg ${bodyColor}`}>{description}</p>
    </div>
  );
}
