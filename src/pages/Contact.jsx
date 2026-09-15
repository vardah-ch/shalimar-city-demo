import { Phone, MessageCircle, Mail, MapPin, Clock } from "lucide-react";
import SectionHeading from "../components/common/SectionHeading";
import siteConfig from "../config/site";
import { useState } from "react";
import { useInquiry } from "../context/InquiryContext";
import projects from "../data/projects";

export default function Contact() {
  const inquiry = useInquiry();
  const [form, setForm] = useState({ name: "", phone: "", email: "", project: "", message: "" });
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    inquiry?.submitInquiry(form);
    setSent(true);
    setForm({ name: "", phone: "", email: "", project: "", message: "" });
  };

  return (
    <div className="pt-28 md:pt-32 pb-20">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <SectionHeading eyebrow="Contact" title="Contact Us" subtitle="Reach our sales office directly, or send an enquiry below." />

        <div className="grid md:grid-cols-2 gap-12 mt-10">
          <div className="flex flex-col gap-5">
            <ContactRow icon={Phone} label="Phone" value={siteConfig.phoneDisplay} href={`tel:${siteConfig.phone}`} />
            <ContactRow icon={MessageCircle} label="WhatsApp" value="Message us directly" href={`https://wa.me/${(siteConfig.whatsappNumber || siteConfig.phone).replace(/[^\d]/g, "")}`} />
            <ContactRow icon={Mail} label="Email" value={siteConfig.email} href={`mailto:${siteConfig.email}`} />
            <ContactRow icon={MapPin} label="Sales Office" value={siteConfig.address} />
            <ContactRow icon={Clock} label="Opening Hours" value={siteConfig.openingHours} />

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.googleMapsQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-full px-6 py-3 bg-ink-900 text-cream-50 text-sm font-semibold w-fit"
            >
              View on Google Maps
            </a>
          </div>

          <div className="bg-white rounded-2xl border border-ink-900/10 shadow-soft p-6 md:p-8">
            {sent ? (
              <div className="flex flex-col items-center text-center gap-3 py-10">
                <p className="text-ink-800">Thanks — your enquiry has been received. Our sales team will contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="flex flex-col gap-4">
                <input required placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-lg border border-ink-900/15 px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-gold-500" />
                <input required placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="rounded-lg border border-ink-900/15 px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-gold-500" />
                <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="rounded-lg border border-ink-900/15 px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-gold-500" />
                <select value={form.project} onChange={(e) => setForm({ ...form, project: e.target.value })} className="rounded-lg border border-ink-900/15 px-3 py-2.5 bg-white">
                  <option value="">Interested Project (optional)</option>
                  {projects.map((p) => <option key={p.id} value={p.name}>{p.name}</option>)}
                </select>
                <textarea placeholder="Message" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="rounded-lg border border-ink-900/15 px-3 py-2.5 resize-none focus:outline-none focus:ring-2 focus:ring-gold-500" />
                <button type="submit" className="rounded-full px-6 py-3 bg-gold-500 text-ink-950 font-semibold hover:bg-gold-600 transition-colors">Send Enquiry</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactRow({ icon: Icon, label, value, href }) {
  const content = (
    <div className="flex items-start gap-3">
      <div className="p-2.5 rounded-lg bg-gold-100 text-gold-700"><Icon size={18} /></div>
      <div>
        <p className="text-xs uppercase tracking-wide text-ink-700/50 font-medium">{label}</p>
        <p className="text-ink-900 font-medium">{value}</p>
      </div>
    </div>
  );
  return href ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{content}</a> : content;
}
