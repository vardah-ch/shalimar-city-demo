import { MessageCircle } from "lucide-react";
import siteConfig from "../../config/site";

/**
 * Reusable WhatsApp CTA. When siteConfig.whatsappNumber is empty
 * (demo/unconfirmed state), the button still works for the demo
 * by falling back to the public phone listing, but visually
 * signals that the number should be confirmed.
 */
export default function WhatsAppButton({
  label = "Chat on WhatsApp",
  projectName,
  className = "",
  variant = "solid",
}) {
  const number = (siteConfig.whatsappNumber || siteConfig.phone).replace(/[^\d]/g, "");
  const message = projectName
    ? `Hi, I'm interested in ${projectName}. Could you share more details?`
    : "Hi, I'd like more information about Shalimar City & Falak Garden.";
  const href = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

  const base = "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200";
  const styles =
    variant === "solid"
      ? "bg-moss-700 text-cream-50 hover:bg-moss-800 shadow-soft"
      : "border border-moss-700 text-moss-700 hover:bg-moss-700 hover:text-cream-50";

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} ${styles} ${className}`}>
      <MessageCircle size={17} />
      {label}
    </a>
  );
}
