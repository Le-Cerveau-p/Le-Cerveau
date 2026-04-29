export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 px-4">
      <div className="absolute inset-0 bg-gradient-radial from-[#8B5CF6]/20 via-transparent to-transparent opacity-50" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="mb-6 inline-block">
          <span className="px-4 py-2 bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 rounded-full text-[#A78BFA] text-sm">
            Available for opportunities
          </span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA]">Precious Aremu</span>
        </h1>

        <h2 className="text-2xl md:text-3xl text-gray-300 mb-6">
          AI Engineer and Fullstack Developer
        </h2>

        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          Building intelligent products and end-to-end web experiences that feel fast, useful, and polished.
          Passionate about AI engineering, fullstack development, and creating practical solutions for real users.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => scrollToSection("projects")}
            className="px-8 py-3 bg-[#8B5CF6] text-white rounded-lg hover:bg-[#7C3AED] transition-all hover:shadow-lg hover:shadow-[#8B5CF6]/50"
          >
            View Projects
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="px-8 py-3 border border-[#8B5CF6] text-[#8B5CF6] rounded-lg hover:bg-[#8B5CF6]/10 transition-colors"
          >
            Contact Me
          </button>
        </div>
      </div>
    </section>
  );
}
