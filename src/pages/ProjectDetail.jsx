import { useParams, Link, Navigate } from "react-router-dom";
import { MapPin, CheckCircle2 } from "lucide-react";
import { getProjectBySlug } from "../data/projects";
import { facilities } from "../data/facilities";
import { propertyTypes } from "../data/properties";
import { galleryItems } from "../data/gallery";
import PlaceholderImage from "../components/common/PlaceholderImage";
import SectionHeading from "../components/common/SectionHeading";
import Badge from "../components/common/Badge";
import PropertyCard from "../components/property/PropertyCard";
import GalleryGrid from "../components/gallery/GalleryGrid";
import FAQAccordion from "../components/faq/FAQAccordion";
import WhatsAppButton from "../components/common/WhatsAppButton";
import { useInquiry } from "../context/InquiryContext";
import siteConfig from "../config/site";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const inquiry = useInquiry();

  if (!project) return <Navigate to="/projects" replace />;

  const projectFacilities = facilities[project.facilitiesRef] || [];
  const projectProperties = propertyTypes[project.id] || [];
  const projectGallery = galleryItems.filter((_, i) => i % 2 === 0).slice(0, 8);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[420px] flex items-end">
        <PlaceholderImage label={project.heroPlaceholderLabel} ratio="h-full" className="absolute inset-0 h-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/50 to-ink-950/10" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 pb-12 w-full">
          <Badge tone="gold">{project.category}</Badge>
          <h1 className="font-display text-4xl md:text-5xl text-cream-50 mt-4">{project.name}</h1>
          <p className="text-gold-300 font-display text-lg mt-2">{project.heroTagline}</p>
          <div className="flex items-center gap-1.5 text-cream-100/80 text-sm mt-3">
            <MapPin size={14} /> {project.location}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-16 flex flex-col gap-20">
        {/* Overview */}
        <div className="grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2 flex flex-col gap-4">
            <SectionHeading eyebrow="Overview" title="Project Overview" />
            <p className="text-ink-700/80 leading-relaxed">{project.overview}</p>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="font-display text-lg text-ink-900">Key Highlights</h4>
            <ul className="flex flex-col gap-2.5">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-sm text-ink-700/80">
                  <CheckCircle2 size={16} className="text-moss-700 mt-0.5 shrink-0" /> {h}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Property Opportunities */}
        <div>
          <SectionHeading eyebrow="Properties" title="Property Opportunities" subtitle={siteConfig.disclaimers.pricing} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
            {projectProperties.map((item) => (
              <PropertyCard key={item.id} item={item} projectName={project.name} />
            ))}
          </div>
        </div>

        {/* Facilities */}
        <div>
          <SectionHeading eyebrow="Facilities" title="Facilities" subtitle={siteConfig.disclaimers.facilities} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
            {projectFacilities.map((f, i) => (
              <div key={i} className="flex items-center gap-3 bg-white border border-ink-900/10 rounded-lg px-4 py-3">
                <CheckCircle2 size={16} className="text-gold-600 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-ink-900">{f.label}</p>
                  <p className="text-xs text-ink-700/50">{f.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Development Progress teaser */}
        <div className="bg-ink-900 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <SectionHeading eyebrow="Development" title="Development Progress" subtitle="Track the latest verified progress on this project." />
          </div>
          <Link
            to="/development"
            className="shrink-0 rounded-full px-6 py-3.5 bg-gold-500 text-ink-950 font-semibold hover:bg-gold-600 transition-colors"
          >
            View Development Updates
          </Link>
        </div>

        {/* Gallery */}
        <div>
          <SectionHeading eyebrow="Gallery" title="Project Gallery" />
          <div className="mt-8">
            <GalleryGrid items={projectGallery} />
          </div>
        </div>

        {/* Master Plan teaser */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <PlaceholderImage label={`${project.name} — master plan placeholder`} ratio="aspect-[4/3]" className="rounded-2xl" />
          <div className="flex flex-col gap-4">
            <SectionHeading eyebrow="Master Plan" title="See the Layout" subtitle="The official master plan will be added here once released by the developer." />
            <Link to="/master-plan" className="text-moss-700 font-semibold w-fit">View Master Plan Page →</Link>
          </div>
        </div>

        {/* Location */}
        <div>
          <SectionHeading eyebrow="Location" title="Location" subtitle={project.location} />
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(project.location)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full px-6 py-3 bg-ink-900 text-cream-50 text-sm font-semibold"
            >
              View on Google Maps
            </a>
          </div>
        </div>

        {/* Payment info */}
        <div className="bg-cream-100 rounded-2xl p-8 md:p-10 text-center flex flex-col items-center gap-3">
          <SectionHeading align="center" eyebrow="Payment Information" title="Current Payment Details" subtitle={project.contactNote} />
          <button
            onClick={() => inquiry?.openInquiry({ project: project.name })}
            className="mt-2 rounded-full px-6 py-3 bg-gold-500 text-ink-950 font-semibold"
          >
            Request Details
          </button>
        </div>

        {/* FAQ */}
        <div>
          <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
          <div className="mt-6">
            <FAQAccordion items={project.faqs} />
          </div>
        </div>

        {/* Inquiry CTA */}
        <div className="text-center flex flex-col items-center gap-4 py-6">
          <h3 className="font-display text-2xl md:text-3xl text-ink-900">Interested in {project.name}?</h3>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => inquiry?.openInquiry({ project: project.name })}
              className="rounded-full px-6 py-3.5 bg-gold-500 text-ink-950 font-semibold"
            >
              Request Details
            </button>
            <WhatsAppButton label="Ask About This Project" projectName={project.name} />
          </div>
        </div>
      </div>
    </div>
  );
}
