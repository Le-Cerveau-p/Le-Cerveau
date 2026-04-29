import { useEffect } from "react";
import { useLocation } from "react-router";

import Navigation from "../components/Navigation";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Contact from "../components/Contact";

export default function Homepage() {
  const location = useLocation();

  useEffect(() => {
    if (!location.state || typeof location.state !== "object" || !("scrollToProjects" in location.state)) {
      return;
    }

    const timer = window.setTimeout(() => {
      document.getElementById("projects")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 0);

    return () => window.clearTimeout(timer);
  }, [location.state]);

  return (
    <div className="min-h-screen bg-[#0B0B0F]">
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />

      <footer className="py-8 px-6 border-t border-[#8B5CF6]/20">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>&copy; 2026 Precious Aremu. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
