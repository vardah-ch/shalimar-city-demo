import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import siteConfig from "../../config/site";
import WhatsAppButton from "../common/WhatsAppButton";
import { useInquiry } from "../../context/InquiryContext";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Projects" },
  { to: "/about", label: "About" },
  { to: "/development", label: "Development" },
  { to: "/master-plan", label: "Master Plan" },
  { to: "/gallery", label: "Gallery" },
  { to: "/investment", label: "Investment" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const inquiry = useInquiry();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-cream-50/95 backdrop-blur shadow-soft py-2" : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group" onClick={() => setMenuOpen(false)}>
          <span className={`font-display text-xl md:text-2xl font-semibold transition-colors ${scrolled ? "text-ink-900" : "text-cream-50"}`}>
            Shalimar City
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium tracking-wide transition-colors ${
                  scrolled ? (isActive ? "text-gold-600" : "text-ink-800 hover:text-gold-600") : (isActive ? "text-gold-300" : "text-cream-50/90 hover:text-gold-300")
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:${siteConfig.phone}`}
            className={`flex items-center gap-1.5 text-sm font-medium ${scrolled ? "text-ink-800" : "text-cream-50"}`}
          >
            <Phone size={15} /> {siteConfig.phoneDisplay}
          </a>
          <WhatsAppButton label="WhatsApp" />
          <button
            onClick={() => inquiry?.openInquiry({})}
            className="rounded-full px-5 py-3 text-sm font-semibold bg-gold-500 text-ink-950 hover:bg-gold-600 transition-colors shadow-soft"
          >
            Book a Visit
          </button>
        </div>

        <button
          className={`lg:hidden p-2 rounded-md ${scrolled ? "text-ink-900" : "text-cream-50"}`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden absolute top-full inset-x-0 bg-cream-50 shadow-card border-t border-ink-900/5 max-h-[calc(100vh-64px)] overflow-y-auto">
          <nav className="flex flex-col px-6 py-4">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `py-3 border-b border-ink-900/5 text-base font-medium ${isActive ? "text-gold-600" : "text-ink-800"}`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <button
              onClick={() => {
                setMenuOpen(false);
                inquiry?.openInquiry({});
              }}
              className="mt-4 rounded-full px-5 py-3 text-sm font-semibold bg-gold-500 text-ink-950"
            >
              Book a Visit
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
