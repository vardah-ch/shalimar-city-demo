import { useEffect, useState } from "react";
import { Building2, Images, TrendingUp, MessageSquare } from "lucide-react";
import storage from "../../services/storage";
import projects from "../../data/projects";
import { galleryItems } from "../../data/gallery";
import { updates } from "../../data/updates";

export default function Dashboard() {
  const [inquiries, setInquiries] = useState([]);

  useEffect(() => {
    setInquiries(storage.getInquiries());
  }, []);

  const cards = [
    { icon: Building2, label: "Total Projects", value: projects.length },
    { icon: Images, label: "Gallery Items", value: galleryItems.length },
    { icon: TrendingUp, label: "Development Updates", value: updates.length },
    { icon: MessageSquare, label: "New Inquiries", value: inquiries.filter((i) => i.status === "New").length },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl text-ink-900 mb-6">Dashboard</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((c) => (
          <div key={c.label} className="bg-white rounded-xl border border-ink-900/10 p-5 shadow-soft flex flex-col gap-2">
            <c.icon className="text-gold-600" size={22} />
            <span className="text-2xl font-display text-ink-900">{c.value}</span>
            <span className="text-sm text-ink-700/60">{c.label}</span>
          </div>
        ))}
      </div>

      <div className="mt-10 bg-white rounded-xl border border-ink-900/10 p-6 shadow-soft">
        <h2 className="font-display text-lg text-ink-900 mb-4">Recent Inquiries</h2>
        {inquiries.length === 0 ? (
          <p className="text-sm text-ink-700/60">No inquiries yet — they'll appear here as visitors submit the enquiry form.</p>
        ) : (
          <div className="flex flex-col divide-y divide-ink-900/5">
            {inquiries.slice(0, 5).map((i) => (
              <div key={i.id} className="py-3 flex items-center justify-between text-sm">
                <span className="font-medium text-ink-900">{i.name}</span>
                <span className="text-ink-700/60">{i.project || "—"}</span>
                <span className="text-xs text-ink-700/40">{new Date(i.date).toLocaleDateString()}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
