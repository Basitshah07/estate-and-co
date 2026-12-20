export function SectionHeading({
  eyebrow,
  title,
  intro,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  dark?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-brass-dark">
        <span aria-hidden className="h-px w-10 bg-brass" />
        {eyebrow}
      </p>
      <h2
        className={`mt-4 font-display text-4xl leading-tight font-medium text-balance sm:text-5xl ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p className={`mt-4 text-base leading-relaxed ${dark ? "text-white/70" : "text-muted"}`}>
          {intro}
        </p>
      ) : null}
    </div>
  );
}
