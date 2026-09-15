import { motion } from "framer-motion";
import SectionHeading from "../components/common/SectionHeading";
import PlaceholderImage from "../components/common/PlaceholderImage";
import { Link } from "react-router-dom";
import { Home as HomeIcon, TrendingUp, MapPin, Users } from "lucide-react";

const pillars = [
  { icon: HomeIcon, title: "Residential Living", desc: "Homes designed around everyday convenience." },
  { icon: TrendingUp, title: "Investment Opportunity", desc: "Long-term potential in a growing local market." },
  { icon: MapPin, title: "Accessibility", desc: "Connected road networks within Mandi Bahauddin." },
  { icon: Users, title: "Community", desc: "Shared spaces built for daily life, not just transactions." },
];

export default function About() {
  return (
    <div className="pt-28 md:pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <SectionHeading
          eyebrow="About Us"
          title="More Than a Property Address"
          subtitle="Shalimar City and Falak Garden are residential and commercial developments taking shape in Mandi Bahauddin, Punjab."
        />

        <div className="grid md:grid-cols-2 gap-12 mt-12 items-center">
          <p className="text-ink-700/80 leading-relaxed text-base md:text-lg">
            Our focus is on building places people actually want to live in — homes connected by
            real road networks, close to the parts of Mandi Bahauddin that matter, with room for
            the community to grow around them. Development is ongoing, and we keep this website
            updated with verified progress rather than promises. [DEMO] Replace this paragraph
            with an approved company history and mission statement once available.
          </p>
          <PlaceholderImage label="About Shalimar City placeholder" ratio="aspect-[4/3]" className="rounded-2xl" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-white rounded-xl p-6 shadow-soft border border-ink-900/5 flex flex-col gap-3"
            >
              <p.icon className="text-gold-600" size={24} />
              <h3 className="font-display text-lg text-ink-900">{p.title}</h3>
              <p className="text-sm text-ink-700/70">{p.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 bg-ink-900 text-cream-50 font-semibold hover:bg-ink-800 transition-colors"
          >
            Discover Shalimar City
          </Link>
        </div>
      </div>
    </div>
  );
}
