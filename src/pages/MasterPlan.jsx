import { useState } from "react";
import { ZoomIn, ZoomOut, Maximize2 } from "lucide-react";
import SectionHeading from "../components/common/SectionHeading";
import PlaceholderImage from "../components/common/PlaceholderImage";

export default function MasterPlan() {
  const [zoom, setZoom] = useState(1);
  const [fullscreen, setFullscreen] = useState(false);

  return (
    <div className="pt-28 md:pt-32 pb-20">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <SectionHeading
          eyebrow="Master Plan"
          title="Master Plan"
          subtitle="Official master plan will be added here once released by the developer."
        />

        <div className="mt-8 bg-ink-900 rounded-2xl p-4 md:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setZoom((z) => Math.max(1, z - 0.25))}
                className="p-2 rounded-lg bg-cream-50/10 text-cream-50 hover:bg-cream-50/20"
                aria-label="Zoom out"
              >
                <ZoomOut size={18} />
              </button>
              <button
                onClick={() => setZoom((z) => Math.min(2.5, z + 0.25))}
                className="p-2 rounded-lg bg-cream-50/10 text-cream-50 hover:bg-cream-50/20"
                aria-label="Zoom in"
              >
                <ZoomIn size={18} />
              </button>
            </div>
            <button
              onClick={() => setFullscreen(true)}
              className="flex items-center gap-2 p-2 rounded-lg bg-cream-50/10 text-cream-50 hover:bg-cream-50/20 text-sm"
            >
              <Maximize2 size={16} /> Fullscreen
            </button>
          </div>
          <div className="overflow-auto rounded-lg" style={{ maxHeight: "60vh" }}>
            <div style={{ transform: `scale(${zoom})`, transformOrigin: "top left", transition: "transform 0.2s" }}>
              <PlaceholderImage label="Official master plan — not yet available" ratio="aspect-[4/3]" className="min-w-[600px]" />
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mt-8">
          <div className="bg-white rounded-lg border border-ink-900/10 p-4">
            <h4 className="font-semibold text-ink-900 text-sm mb-1">Legend</h4>
            <p className="text-xs text-ink-700/60">Legend will be added with the official master plan.</p>
          </div>
          <div className="bg-white rounded-lg border border-ink-900/10 p-4">
            <h4 className="font-semibold text-ink-900 text-sm mb-1">Block Information</h4>
            <p className="text-xs text-ink-700/60">Block/phase breakdown will be added once confirmed.</p>
          </div>
          <div className="bg-white rounded-lg border border-ink-900/10 p-4">
            <h4 className="font-semibold text-ink-900 text-sm mb-1">Download</h4>
            <p className="text-xs text-ink-700/60">A downloadable PDF will be available here in future.</p>
          </div>
        </div>
      </div>

      {fullscreen && (
        <div
          className="fixed inset-0 z-[95] bg-ink-950/95 flex items-center justify-center p-4"
          onClick={() => setFullscreen(false)}
        >
          <div className="max-w-4xl w-full">
            <PlaceholderImage label="Official master plan — not yet available" ratio="aspect-[4/3]" className="rounded-lg" />
          </div>
        </div>
      )}
    </div>
  );
}
