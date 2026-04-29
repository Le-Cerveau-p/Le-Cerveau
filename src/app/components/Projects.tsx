import { useState } from "react";
import { useNavigate } from "react-router";
import { ExternalLink } from "lucide-react";

import { projectCategories, projectStatusMeta, projects } from "../data/portfolio";

export default function Projects() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = activeFilter === "All"
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-4 text-center">Featured Projects</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] mx-auto mb-12" />

        <div className="mb-8 flex flex-wrap items-center justify-center gap-3 text-sm">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Finished
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-4 py-2 text-amber-300">
            <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
            Under development
          </span>
        </div>

        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {projectCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-5 py-2 rounded-lg transition-all ${
                activeFilter === category
                  ? "bg-[#8B5CF6] text-white shadow-lg shadow-[#8B5CF6]/30"
                  : "bg-[#1a1a1f] text-gray-400 border border-[#8B5CF6]/20 hover:border-[#8B5CF6]/50"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-[#1a1a1f] border border-[#8B5CF6]/20 rounded-xl overflow-hidden hover:border-[#8B5CF6]/50 transition-all hover:shadow-xl hover:shadow-[#8B5CF6]/10 group"
            >
              <div className="h-48 overflow-hidden bg-[#0B0B0F]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                <div className="mb-4 flex flex-wrap gap-2">
                  <div className="inline-flex rounded-full border border-[#8B5CF6]/20 bg-[#8B5CF6]/10 px-3 py-1 text-xs text-[#A78BFA]">
                    {project.category}
                  </div>
                  <div
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs ${
                      projectStatusMeta[project.status].badgeClass
                    }`}
                  >
                    <span className={`h-2 w-2 rounded-full ${projectStatusMeta[project.status].dotClass}`} />
                    {projectStatusMeta[project.status].label}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-[#8B5CF6]/10 text-[#A78BFA] text-xs rounded-full border border-[#8B5CF6]/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => navigate(`/project/${project.id}`)}
                    className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                      project.liveUrl
                        ? "flex-1 bg-[#8B5CF6] text-white hover:bg-[#7C3AED]"
                        : "w-full bg-[#8B5CF6] text-white hover:bg-[#7C3AED]"
                    }`}
                  >
                    <ExternalLink size={16} />
                    View Project
                  </button>
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-[#8B5CF6]/30 bg-[#0B0B0F] text-[#A78BFA] hover:border-[#8B5CF6]/60 hover:bg-[#8B5CF6]/10 transition-colors"
                      aria-label={`View live website for ${project.title}`}
                    >
                      <ExternalLink size={16} />
                      View Live Website
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
