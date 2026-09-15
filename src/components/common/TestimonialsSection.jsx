import { Quote } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { testimonials } from "../../data/testimonials";

/**
 * Renders real testimonials once the developer supplies verified
 * ones (see src/data/testimonials.js). Until then, shows an
 * honest empty state instead of fabricated reviews.
 */
export default function TestimonialsSection() {
  return (
    <section className="py-20 md:py-28 bg-cream-100">
      <div className="max-w-5xl mx-auto px-4 md:px-6 text-center">
        <SectionHeading align="center" eyebrow="Testimonials" title="What Residents Say" />
        {testimonials.length === 0 ? (
          <div className="mt-10 border border-dashed border-ink-900/20 rounded-2xl py-14 px-6 flex flex-col items-center gap-3">
            <Quote className="text-gold-500" size={28} />
            <p className="text-ink-700/60 text-sm max-w-sm">
              Customer testimonials can be added here once available.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6 mt-10 text-left">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-soft border border-ink-900/5">
                <Quote className="text-gold-500 mb-3" size={20} />
                <p className="text-sm text-ink-700/80 leading-relaxed">{t.quote}</p>
                <p className="text-sm font-semibold text-ink-900 mt-4">{t.name}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
