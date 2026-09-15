import Badge from "../common/Badge";
import { useInquiry } from "../../context/InquiryContext";

export default function PropertyCard({ item, projectName }) {
  const inquiry = useInquiry();
  return (
    <div className="bg-white rounded-xl border border-ink-900/10 p-5 flex flex-col gap-3 shadow-soft">
      <div className="flex items-center justify-between">
        <Badge tone="moss">{item.category}</Badge>
      </div>
      <h4 className="font-display text-lg text-ink-900">{item.plotType}</h4>
      <dl className="text-sm text-ink-700/80 space-y-1">
        <div className="flex justify-between"><dt>Size</dt><dd className="font-medium text-ink-900">{item.size}</dd></div>
        <div className="flex justify-between"><dt>Availability</dt><dd className="font-medium text-ink-900">{item.availability}</dd></div>
      </dl>
      <p className="text-xs text-ink-700/60 italic">Current pricing available from sales team.</p>
      <button
        onClick={() => inquiry?.openInquiry({ project: projectName, propertyType: item.plotType, plotSize: item.size })}
        className="mt-1 rounded-full border border-moss-700 text-moss-700 text-sm font-semibold py-2.5 hover:bg-moss-700 hover:text-cream-50 transition-colors"
      >
        Request Current Pricing
      </button>
    </div>
  );
}
