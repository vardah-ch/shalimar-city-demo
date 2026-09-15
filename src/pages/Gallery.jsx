import { useState } from "react";
import SectionHeading from "../components/common/SectionHeading";
import GalleryGrid from "../components/gallery/GalleryGrid";
import { galleryItems, galleryCategories } from "../data/gallery";

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? galleryItems : galleryItems.filter((g) => g.category === filter);

  return (
    <div className="pt-28 md:pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <SectionHeading eyebrow="Gallery" title="Project Gallery" subtitle="Photos will be added here as development continues." />

        <div className="flex flex-wrap gap-2 mt-8">
          {galleryCategories.map((cat) => (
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

        <div className="mt-8">
          <GalleryGrid items={filtered} />
        </div>
      </div>
    </div>
  );
}
