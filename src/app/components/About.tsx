import { Code2, Database, Brain, Cpu } from "lucide-react";

export default function About() {
  const strengths = [
    { icon: Code2, label: "Python" },
    { icon: Brain, label: "AI Systems" },
    { icon: Database, label: "REST APIs" },
    { icon: Cpu, label: "Machine Learning" },
  ];

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-4 text-center">About Me</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] mx-auto mb-16" />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <div className="w-80 h-80 rounded-2xl bg-gradient-to-br from-[#8B5CF6]/20 to-[#A78BFA]/20 border border-[#8B5CF6]/30 flex items-center justify-center">
              <img
                src="/Profile-G.png"
                alt="Profile"
                className="w-64 h-64 rounded-full object-cover border-4 border-[#8B5CF6]/30 shadow-2xl shadow-[#8B5CF6]/20"
              />
            </div>
          </div>

          <div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              I'm a passionate AI engineer and fullstack developer specializing in building intelligent,
              scalable systems. With expertise across AI engineering, frontend development, backend
              development, machine learning, and data engineering, I create solutions that solve real-world problems.
            </p>

            <p className="text-gray-300 mb-8 leading-relaxed">
              My work focuses on developing polished interfaces, robust APIs, implementing machine learning models,
              and architecting data pipelines that handle complex workflows efficiently.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {strengths.map((strength, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 bg-[#1a1a1f] border border-[#8B5CF6]/20 rounded-lg hover:border-[#8B5CF6]/50 transition-colors"
                >
                  <strength.icon className="text-[#8B5CF6]" size={24} />
                  <span className="text-white">{strength.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
