import { SunArc } from "@/components/motifs/SunArc";
import type { Project } from "@/lib/content";

const categoryStyles: Record<Project["category"], string> = {
  Residential: "bg-sun-100 text-sun-700",
  Commercial: "bg-navy-100 text-navy-700",
  Industrial: "bg-navy-800 text-sun-300",
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-navy-900/8 bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/10">
      <div className="relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br from-navy-800 to-navy-600">
        <SunArc className="h-24 w-64 text-sun-400/70 transition-transform duration-500 group-hover:scale-110" />
        <span className="absolute top-3 right-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-navy-900">
          {project.capacity}
        </span>
      </div>
      <div className="p-6">
        <span
          className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${categoryStyles[project.category]}`}
        >
          {project.category}
        </span>
        <h3 className="mt-3 font-bold text-navy-900">{project.name}</h3>
        <p className="text-sm text-navy-500">{project.location}</p>
        <p className="mt-2 text-sm leading-relaxed text-navy-600">
          {project.description}
        </p>
      </div>
    </div>
  );
}
