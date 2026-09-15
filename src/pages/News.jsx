import SectionHeading from "../components/common/SectionHeading";
import PlaceholderImage from "../components/common/PlaceholderImage";
import { newsItems } from "../data/news";

export default function News() {
  return (
    <div className="pt-28 md:pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <SectionHeading eyebrow="News" title="News & Updates" subtitle="Announcements and community news, added as they're confirmed." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {newsItems.map((n) => (
            <div key={n.id} className="bg-white rounded-xl overflow-hidden border border-ink-900/10 shadow-soft">
              <PlaceholderImage label={n.title} ratio="aspect-[16/10]" />
              <div className="p-5 flex flex-col gap-2">
                <span className="text-xs text-ink-700/50">{n.date}</span>
                <h3 className="font-display text-lg text-ink-900">{n.title}</h3>
                <p className="text-sm text-ink-700/70">{n.excerpt}</p>
                <button className="text-moss-700 text-sm font-semibold w-fit mt-1">Read More →</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
