import SectionHeading from "../components/common/SectionHeading";
import WhatsAppButton from "../components/common/WhatsAppButton";
import { useInquiry } from "../context/InquiryContext";
import siteConfig from "../config/site";
import { TrendingUp, MapPin, ShieldCheck } from "lucide-react";

const points = [
  { icon: MapPin, title: "A Growing Local Market", desc: "Mandi Bahauddin continues to develop, with new residential and commercial activity nearby." },
  { icon: TrendingUp, title: "Multiple Property Types", desc: "Residential and commercial options across two projects, at different stages of development." },
  { icon: ShieldCheck, title: "Direct Access to Sales", desc: "Speak directly with our team — no middlemen, no guesswork on current availability." },
];

export default function Investment() {
  const inquiry = useInquiry();
  return (
    <div className="pt-28 md:pt-32 pb-20">
      <div className="max-w-6xl mx-auto px-4 md:px-6 text-center flex flex-col items-center gap-5">
        <SectionHeading
          align="center"
          eyebrow="Investment"
          title="Looking for an Opportunity in Mandi Bahauddin?"
          subtitle="Explore available properties and speak directly with the sales team for current options, pricing and payment information."
        />

        <div className="grid sm:grid-cols-3 gap-6 mt-10 text-left w-full">
          {points.map((p) => (
            <div key={p.title} className="bg-white rounded-xl border border-ink-900/10 p-6 shadow-soft">
              <p.icon className="text-gold-600 mb-3" size={24} />
              <h3 className="font-display text-lg text-ink-900 mb-1">{p.title}</h3>
              <p className="text-sm text-ink-700/70">{p.desc}</p>
            </div>
          ))}
        </div>

        <p className="text-xs text-ink-700/50 max-w-lg mt-4">{siteConfig.disclaimers.returns}</p>

        <div className="flex flex-wrap justify-center gap-3 mt-4">
          <button
            onClick={() => inquiry?.openInquiry({})}
            className="rounded-full px-6 py-3.5 bg-gold-500 text-ink-950 font-semibold hover:bg-gold-600 transition-colors"
          >
            Request Details
          </button>
          <WhatsAppButton label="WhatsApp Sales" />
          <button
            onClick={() => inquiry?.openInquiry({})}
            className="rounded-full px-6 py-3.5 border border-ink-900/20 text-ink-900 font-semibold hover:bg-ink-900 hover:text-cream-50 transition-colors"
          >
            Book a Visit
          </button>
        </div>
      </div>
    </div>
  );
}
