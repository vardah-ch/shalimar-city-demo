import { useState } from "react";
import SectionHeading from "../components/common/SectionHeading";
import PlaceholderImage from "../components/common/PlaceholderImage";
import Badge from "../components/common/Badge";
import { updates, updateCategories } from "../data/updates";

export default function Development() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? updates : updates.filter((u) => u.category === filter);

  return (
    <div className="pt-28 md:pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <SectionHeading
          eyebrow="Development"
          title="Development Progress"
          subtitle="Verified updates on roads, infrastructure, and community facilities as they happen."
        />

        <div className="flex flex-wrap gap-2 mt-8">
          {["All", ...updateCategories].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-full px-4 py-2 text-sm font-medium border transition-colors ${
                filter === cat ? "bg-ink-900 text-cream-50 border-ink-900" : "border-ink-900/15 text-ink-800 hover:border-ink-900/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {filtered.map((u) => (
            <div key={u.id} className="bg-white rounded-xl overflow-hidden border border-ink-900/10 shadow-soft">
              <PlaceholderImage label={u.title} ratio="aspect-[16/10]" />
              <div className="p-5 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <Badge tone="moss">{u.category}</Badge>
                  <span className="text-xs text-ink-700/50">{u.date}</span>
                </div>
                <h3 className="font-display text-lg text-ink-900">{u.title}</h3>
                <p className="text-sm text-ink-700/70">{u.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
