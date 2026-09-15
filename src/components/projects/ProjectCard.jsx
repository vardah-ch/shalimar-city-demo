import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import PlaceholderImage from "../common/PlaceholderImage";
import Badge from "../common/Badge";
import { motion } from "framer-motion";

export default function ProjectCard({ project }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-card border border-ink-900/5"
    >
      <div className="relative overflow-hidden">
        <PlaceholderImage label={project.thumbPlaceholderLabel} ratio="aspect-[16/10]" className="transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute top-4 left-4">
          <Badge tone="gold">{project.statusBadge}</Badge>
        </div>
      </div>
      <div className="p-6 flex flex-col gap-3">
        <div className="flex items-center gap-1.5 text-ink-700/60 text-xs font-medium uppercase tracking-wide">
          <MapPin size={13} /> {project.location}
        </div>
        <h3 className="font-display text-2xl text-ink-900">{project.name}</h3>
        <p className="text-sm text-ink-700/75 leading-relaxed">{project.shortDescription}</p>
        <Link
          to={`/projects/${project.slug}`}
          className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-moss-700 group-hover:gap-2.5 transition-all"
        >
          View Details <ArrowRight size={15} />
        </Link>
      </div>
    </motion.div>
  );
}
