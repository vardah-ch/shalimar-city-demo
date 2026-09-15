import { ImageIcon } from "lucide-react";

/**
 * A clearly labeled visual placeholder used until real project
 * photography is available. Never presented as a real photo —
 * the label and icon make the placeholder status obvious.
 */
export default function PlaceholderImage({ label, className = "", ratio = "aspect-[4/3]" }) {
  return (
    <div
      className={`relative overflow-hidden ${ratio} ${className} bg-gradient-to-br from-ink-800 via-ink-700 to-moss-800 flex items-center justify-center`}
    >
      <div className="absolute inset-0 opacity-[0.15]" style={{
        backgroundImage: "radial-gradient(circle at 20% 20%, #C4993D 0, transparent 45%), radial-gradient(circle at 80% 80%, #C4993D 0, transparent 45%)"
      }} />
      <div className="relative flex flex-col items-center gap-2 text-cream-100/70 px-4 text-center">
        <ImageIcon size={28} strokeWidth={1.5} />
        <span className="text-xs uppercase tracking-wider font-medium">{label || "Image placeholder"}</span>
      </div>
    </div>
  );
}
