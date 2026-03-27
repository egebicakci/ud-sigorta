export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
}) {
  const alignment = align === "center" ? "mx-auto text-center" : "";
  const isDark = theme === "dark";

  return (
    <div className={`max-w-2xl ${alignment}`}>
      <span
        className={`inline-flex max-w-full rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] backdrop-blur sm:text-xs sm:tracking-[0.24em] ${
          isDark
            ? "border border-white/15 bg-white/10 text-brand-soft"
            : "border border-white/15 bg-white/70 text-brand-secondary shadow-sm"
        }`}
      >
        {eyebrow}
      </span>
      <h2 className={`mt-5 text-2xl font-semibold tracking-tight sm:text-4xl ${isDark ? "text-white" : "text-slate-950"}`}>
        {title}
      </h2>
      <p className={`mt-4 text-sm leading-7 sm:text-base ${isDark ? "text-white/75" : "text-slate-600"}`}>{description}</p>
    </div>
  );
}
