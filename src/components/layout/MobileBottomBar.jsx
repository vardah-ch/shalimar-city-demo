import { Phone, MessageCircle, ClipboardList } from "lucide-react";
import siteConfig from "../../config/site";
import { useInquiry } from "../../context/InquiryContext";

export default function MobileBottomBar() {
  const inquiry = useInquiry();
  const waNumber = (siteConfig.whatsappNumber || siteConfig.phone).replace(/[^\d]/g, "");

  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-ink-950 border-t border-cream-50/10 grid grid-cols-3 pb-[env(safe-area-inset-bottom)]">
      <a href={`tel:${siteConfig.phone}`} className="flex flex-col items-center gap-1 py-2.5 text-cream-50">
        <Phone size={18} />
        <span className="text-[11px] font-medium">Call</span>
      </a>
      <a
        href={`https://wa.me/${waNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-1 py-2.5 text-cream-50 border-x border-cream-50/10"
      >
        <MessageCircle size={18} />
        <span className="text-[11px] font-medium">WhatsApp</span>
      </a>
      <button onClick={() => inquiry?.openInquiry({})} className="flex flex-col items-center gap-1 py-2.5 text-gold-400">
        <ClipboardList size={18} />
        <span className="text-[11px] font-medium">Enquire</span>
      </button>
    </div>
  );
}
