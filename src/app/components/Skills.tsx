import { Code, Server, Brain, Wrench, Smartphone } from "lucide-react";

import { skillGroups } from "../data/portfolio";

const iconMap = {
  code: Code,
  server: Server,
  brain: Brain,
  wrench: Wrench,
  smartphone: Smartphone,
} as const;

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-[#0a0a0e]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-4 text-center">Skills & Tech Stack</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] mx-auto mb-16" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group) => {
            const Icon = iconMap[group.icon];

            return (
            <div
              key={group.title}
              className="bg-[#1a1a1f] border border-[#8B5CF6]/20 rounded-xl p-6 hover:border-[#8B5CF6]/50 transition-all hover:shadow-lg hover:shadow-[#8B5CF6]/10"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-[#8B5CF6]/10 rounded-lg">
                  <Icon className="text-[#8B5CF6]" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-white">{group.title}</h3>
              </div>

              <div className="space-y-2">
                {group.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="px-3 py-2 bg-[#0B0B0F] border border-[#8B5CF6]/10 rounded-lg text-gray-300 text-sm hover:bg-[#8B5CF6]/5 transition-colors"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
