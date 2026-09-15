import { motion } from "framer-motion";
import { ArrowRight, MapPin, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import PlaceholderImage from "../common/PlaceholderImage";
import WhatsAppButton from "../common/WhatsAppButton";
import siteConfig from "../../config/site";

export default function Hero() {
  return (
    <section className="relative h-[92vh] min-h-[600px] flex items-end overflow-hidden">
      <div className="absolute inset-0">
        <PlaceholderImage label="Shalimar City — hero image placeholder" ratio="h-full" className="h-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/60 to-ink-950/20" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 pb-20 md:pb-24 w-full">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-1.5 text-cream-50/90 text-xs font-semibold uppercase tracking-[0.2em] bg-cream-50/10 border border-cream-50/20 rounded-full px-3 py-1.5 mb-6">
            <MapPin size={13} /> {siteConfig.city}, {siteConfig.province}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-cream-50 leading-[1.08]">
            Shalimar City
          </h1>
          <p className="font-display text-xl md:text-2xl text-gold-300 mt-3">
            {siteConfig.tagline}
          </p>
          <p className="text-cream-100/75 text-base md:text-lg mt-5 max-w-lg leading-relaxed">
            Discover a growing residential and investment destination in Mandi Bahauddin.
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-8">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 bg-gold-500 text-ink-950 font-semibold hover:bg-gold-600 transition-colors"
            >
              Explore Projects <ArrowRight size={16} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 border border-cream-50/40 text-cream-50 font-semibold hover:bg-cream-50/10 transition-colors"
            >
              Book a Visit
            </Link>
            <WhatsAppButton label="WhatsApp Us" />
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-cream-50/70"
      >
        <ChevronDown size={22} className="animate-bounce" />
      </motion.div>
    </section>
  );
}
