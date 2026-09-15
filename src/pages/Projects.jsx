import SectionHeading from "../components/common/SectionHeading";
import ProjectCard from "../components/projects/ProjectCard";
import projects from "../data/projects";

export default function Projects() {
  return (
    <div className="pt-28 md:pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <SectionHeading
          eyebrow="Our Projects"
          title="Explore Our Developments"
          subtitle="Two projects, both located in Mandi Bahauddin, each at a different stage of development."
        />
        <div className="grid md:grid-cols-2 gap-8 mt-10">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
