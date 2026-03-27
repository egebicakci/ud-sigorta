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
        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] backdrop-blur ${
          isDark
            ? "border border-white/15 bg-white/10 text-brand-soft"
            : "border border-white/15 bg-white/70 text-brand-secondary shadow-sm"
        }`}
      >
        {eyebrow}
      </span>
      <h2 className={`mt-5 text-3xl font-semibold tracking-tight sm:text-4xl ${isDark ? "text-white" : "text-slate-950"}`}>
        {title}
      </h2>
      <p className={`mt-4 text-base leading-7 ${isDark ? "text-white/75" : "text-slate-600"}`}>{description}</p>
    </div>
  );
}
