import { Link } from "react-router-dom";
import { MapPin, Building2, TrendingUp, Images, MessageSquare, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Hero from "../components/hero/Hero";
import SectionHeading from "../components/common/SectionHeading";
import ProjectCard from "../components/projects/ProjectCard";
import PlaceholderImage from "../components/common/PlaceholderImage";
import WhatsAppButton from "../components/common/WhatsAppButton";
import VideoSection from "../components/common/VideoSection";
import TestimonialsSection from "../components/common/TestimonialsSection";
import projects from "../data/projects";
import { useInquiry } from "../context/InquiryContext";

const quickInfo = [
  { icon: MapPin, title: "Location", desc: "Mandi Bahauddin, Punjab" },
  { icon: Building2, title: "Residential Opportunities", desc: "Explore available options" },
  { icon: TrendingUp, title: "Development Updates", desc: "Track ongoing progress" },
  { icon: Images, title: "Project Gallery", desc: "Browse photos & renders" },
  { icon: MessageSquare, title: "Direct Enquiry", desc: "Talk to our sales team" },
];

export default function Home() {
  const inquiry = useInquiry();

  return (
    <>
      <Hero />

      {/* Trust strip */}
      <section className="bg-ink-900 py-8">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-2 md:grid-cols-5 gap-4">
          {quickInfo.map((item) => (
            <div key={item.title} className="flex flex-col items-center text-center gap-2 text-cream-50">
              <item.icon size={22} className="text-gold-400" />
              <span className="text-sm font-semibold">{item.title}</span>
              <span className="text-xs text-cream-100/60 hidden md:block">{item.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <PlaceholderImage label="Community lifestyle placeholder" ratio="aspect-[4/3]" className="rounded-2xl" />
          </motion.div>
          <div className="flex flex-col gap-5">
            <SectionHeading
              eyebrow="About Us"
              title="More Than a Property Address"
              subtitle="Shalimar City and Falak Garden are being built around residential living, investment opportunity, and long-term community development in Mandi Bahauddin."
            />
            <p className="text-ink-700/80 leading-relaxed">
              Every project is developed with accessibility and everyday convenience in mind, from road networks to community spaces. As development continues, we're focused on building a local identity that residents and investors can rely on for years to come.
            </p>
            <Link to="/about" className="inline-flex items-center gap-1.5 text-moss-700 font-semibold w-fit">
              Discover Shalimar City <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-20 md:py-28 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionHeading
            eyebrow="Our Projects"
            title="Two Developments, One Vision"
            subtitle="Explore Shalimar City and Falak Garden — each designed to bring modern living within reach in Mandi Bahauddin."
          />
          <div className="grid md:grid-cols-2 gap-8 mt-10">
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </section>

      <VideoSection />

      <TestimonialsSection />

      {/* Investment CTA */}
      <section className="py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-4 md:px-6 text-center flex flex-col items-center gap-5">
          <SectionHeading
            align="center"
            eyebrow="Investment"
            title="Looking for an Opportunity in Mandi Bahauddin?"
            subtitle="Explore available properties and speak directly with the sales team for current options, pricing and payment information."
          />
          <div className="flex flex-wrap justify-center gap-3 mt-2">
            <button
              onClick={() => inquiry?.openInquiry({})}
              className="rounded-full px-6 py-3.5 bg-gold-500 text-ink-950 font-semibold hover:bg-gold-600 transition-colors"
            >
              Request Details
            </button>
            <WhatsAppButton label="WhatsApp Sales" variant="outline" />
            <Link
              to="/contact"
              className="rounded-full px-6 py-3.5 border border-ink-900/20 text-ink-900 font-semibold hover:bg-ink-900 hover:text-cream-50 transition-colors"
            >
              Book a Visit
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
