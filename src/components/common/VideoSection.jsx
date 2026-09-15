import { PlayCircle } from "lucide-react";
import SectionHeading from "./SectionHeading";

const videoSlots = [
  { id: 1, title: "Project Tour", note: "Add a YouTube, Facebook, or MP4 link here." },
  { id: 2, title: "Development Update", note: "Add a YouTube, Facebook, or MP4 link here." },
  { id: 3, title: "Community", note: "Add a YouTube, Facebook, or MP4 link here." },
  { id: 4, title: "Latest Video", note: "Add a YouTube, Facebook, or MP4 link here." },
];

/**
 * "See the Development" video section. No real video has been
 * supplied yet, so each card is an honest placeholder rather
 * than an embedded player pointing at nothing. Once the owner
 * provides links, swap the placeholder block for a real
 * <iframe> (YouTube/Facebook) or <video> (local MP4) element.
 */
export default function VideoSection() {
  return (
    <section className="py-20 md:py-28 bg-ink-950">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <SectionHeading
          eyebrow="Video"
          title="See the Development"
          subtitle="Video tours and updates will appear here once available."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {videoSlots.map((v) => (
            <div key={v.id} className="rounded-xl overflow-hidden bg-ink-900 border border-cream-50/10">
              <div className="aspect-video flex items-center justify-center bg-gradient-to-br from-ink-800 to-moss-800 relative">
                <PlayCircle size={40} className="text-cream-50/50" strokeWidth={1.5} />
              </div>
              <div className="p-4">
                <h4 className="text-cream-50 font-medium text-sm">{v.title}</h4>
                <p className="text-cream-100/50 text-xs mt-1">{v.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
