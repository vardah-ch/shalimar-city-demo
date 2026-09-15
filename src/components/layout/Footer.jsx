import { Link } from "react-router-dom";
import { Share2, Camera, Video, Phone, MessageCircle, Mail } from "lucide-react";
import siteConfig from "../../config/site";
import projects from "../../data/projects";

export default function Footer() {
  return (
    <footer className="bg-ink-950 text-cream-100 pt-16 pb-28 lg:pb-10">
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2 md:col-span-1">
          <span className="font-display text-2xl text-cream-50">Shalimar City</span>
          <p className="mt-3 text-sm text-cream-100/60 leading-relaxed">
            {siteConfig.city}, {siteConfig.province}
          </p>
          <div className="flex items-center gap-3 mt-4">
            {siteConfig.social.facebook && (
              <a href={siteConfig.social.facebook} aria-label="Facebook" className="text-cream-100/60 hover:text-gold-400">
                <Share2 size={18} />
              </a>
            )}
            {siteConfig.social.instagram && (
              <a href={siteConfig.social.instagram} aria-label="Instagram" className="text-cream-100/60 hover:text-gold-400">
                <Camera size={18} />
              </a>
            )}
            {siteConfig.social.youtube && (
              <a href={siteConfig.social.youtube} aria-label="YouTube" className="text-cream-100/60 hover:text-gold-400">
                <Video size={18} />
              </a>
            )}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-gold-400 mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-cream-100/70">
            <li><Link to="/projects" className="hover:text-cream-50">Projects</Link></li>
            <li><Link to="/about" className="hover:text-cream-50">About</Link></li>
            <li><Link to="/development" className="hover:text-cream-50">Development</Link></li>
            <li><Link to="/gallery" className="hover:text-cream-50">Gallery</Link></li>
            <li><Link to="/investment" className="hover:text-cream-50">Investment</Link></li>
            <li><Link to="/contact" className="hover:text-cream-50">Contact</Link></li>
            <li><Link to="/news" className="hover:text-cream-50">News & Updates</Link></li>
            <li><Link to="/faq" className="hover:text-cream-50">FAQ</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-gold-400 mb-4">Projects</h4>
          <ul className="space-y-2 text-sm text-cream-100/70">
            {projects.map((p) => (
              <li key={p.id}>
                <Link to={`/projects/${p.slug}`} className="hover:text-cream-50">{p.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-gold-400 mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-cream-100/70">
            <li className="flex items-center gap-2"><Phone size={14} /> {siteConfig.phoneDisplay}</li>
            <li className="flex items-center gap-2"><MessageCircle size={14} /> WhatsApp available</li>
            <li className="flex items-center gap-2"><Mail size={14} /> {siteConfig.email}</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 mt-12 pt-6 border-t border-cream-50/10 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-cream-100/50">
        <span>© {new Date().getFullYear()} Shalimar City & Falak Garden. All rights reserved.</span>
        <div className="flex gap-4">
          <Link to="/privacy-policy" className="hover:text-cream-100">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-cream-100">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
