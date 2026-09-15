import { motion } from "framer-motion";

export default function SectionHeading({ eyebrow, title, subtitle, align = "left" }) {
  const alignCls = align === "center" ? "text-center items-center mx-auto" : "text-left items-start";
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className={`flex flex-col gap-3 max-w-2xl ${alignCls}`}
    >
      {eyebrow && (
        <span className="text-gold-600 text-xs font-semibold tracking-[0.2em] uppercase">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl md:text-4xl text-ink-900 leading-tight">{title}</h2>
      {subtitle && <p className="text-ink-700/80 text-base md:text-lg leading-relaxed">{subtitle}</p>}
    </motion.div>
  );
}
