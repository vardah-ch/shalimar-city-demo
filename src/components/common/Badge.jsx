export default function Badge({ children, tone = "gold" }) {
  const tones = {
    gold: "bg-gold-100 text-gold-700 border-gold-300",
    moss: "bg-moss-700/10 text-moss-700 border-moss-700/30",
    neutral: "bg-cream-200 text-ink-700 border-ink-700/10",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide px-3 py-1 rounded-full border ${tones[tone]}`}>
      {children}
    </span>
  );
}
