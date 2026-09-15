import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import PlaceholderImage from "../common/PlaceholderImage";

export default function Lightbox({ items, index, onClose, onNext, onPrev }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onNext, onPrev]);

  if (index === null) return null;
  const item = items[index];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[95] bg-ink-950/90 flex items-center justify-center px-4"
        onClick={onClose}
      >
        <button aria-label="Close" onClick={onClose} className="absolute top-5 right-5 text-cream-50">
          <X size={28} />
        </button>
        <button
          aria-label="Previous image"
          onClick={(e) => { e.stopPropagation(); onPrev(); }}
          className="absolute left-3 md:left-8 text-cream-50 p-2"
        >
          <ChevronLeft size={32} />
        </button>
        <div className="max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
          <PlaceholderImage label={item.title} ratio="aspect-[4/3]" className="rounded-lg" />
          <p className="text-cream-50/80 text-center mt-3 text-sm">{item.title}</p>
        </div>
        <button
          aria-label="Next image"
          onClick={(e) => { e.stopPropagation(); onNext(); }}
          className="absolute right-3 md:right-8 text-cream-50 p-2"
        >
          <ChevronRight size={32} />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
