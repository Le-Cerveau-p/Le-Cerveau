import { Github, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const githubUrl = "https://github.com/Le-Cerveau-p";

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0B0B0F]/80 backdrop-blur-md border-b border-[#8B5CF6]/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="text-xl font-semibold text-white">
          <span className="text-[#8B5CF6]">&lt;</span>Portfolio<span className="text-[#8B5CF6]">/&gt;</span>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollToSection("home")} className="text-gray-300 hover:text-white transition-colors">
            Home
          </button>
          <button onClick={() => scrollToSection("about")} className="text-gray-300 hover:text-white transition-colors">
            About
          </button>
          <button onClick={() => scrollToSection("skills")} className="text-gray-300 hover:text-white transition-colors">
            Skills
          </button>
          <button onClick={() => scrollToSection("projects")} className="text-gray-300 hover:text-white transition-colors">
            Projects
          </button>
          <button onClick={() => scrollToSection("contact")} className="text-gray-300 hover:text-white transition-colors">
            Contact
          </button>

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 border border-[#8B5CF6] text-[#8B5CF6] rounded-lg hover:bg-[#8B5CF6]/10 transition-colors"
          >
            <Github size={18} />
            GitHub
          </a>
        </div>

        {mobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 md:hidden bg-[#0B0B0F]/95 backdrop-blur-md border-b border-[#8B5CF6]/20">
            <div className="flex flex-col gap-4 px-6 py-6">
              <button onClick={() => scrollToSection("home")} className="text-gray-300 hover:text-white transition-colors text-left">
                Home
              </button>
              <button onClick={() => scrollToSection("about")} className="text-gray-300 hover:text-white transition-colors text-left">
                About
              </button>
              <button onClick={() => scrollToSection("skills")} className="text-gray-300 hover:text-white transition-colors text-left">
                Skills
              </button>
              <button onClick={() => scrollToSection("projects")} className="text-gray-300 hover:text-white transition-colors text-left">
                Projects
              </button>
              <button onClick={() => scrollToSection("contact")} className="text-gray-300 hover:text-white transition-colors text-left">
                Contact
              </button>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 border border-[#8B5CF6] text-[#8B5CF6] rounded-lg hover:bg-[#8B5CF6]/10 transition-colors"
              >
                <Github size={18} />
                GitHub
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
