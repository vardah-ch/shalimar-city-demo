import { useState } from "react";
import PlaceholderImage from "../common/PlaceholderImage";
import Lightbox from "./Lightbox";

export default function GalleryGrid({ items }) {
  const [index, setIndex] = useState(null);

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
        {items.map((item, i) => (
          <button
            key={item.id}
            onClick={() => setIndex(i)}
            className="focus:outline-none focus:ring-2 focus:ring-gold-500 rounded-lg overflow-hidden"
          >
            <PlaceholderImage label={item.title} ratio="aspect-square" className="rounded-lg hover:opacity-90 transition-opacity" />
          </button>
        ))}
      </div>
      <Lightbox
        items={items}
        index={index}
        onClose={() => setIndex(null)}
        onNext={() => setIndex((i) => (i + 1) % items.length)}
        onPrev={() => setIndex((i) => (i - 1 + items.length) % items.length)}
      />
    </>
  );
}
