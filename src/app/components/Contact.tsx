import { Mail, Linkedin, Github, MapPin } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const recipient = "aremupp@gmail.com";
    const subject = `Portfolio inquiry from ${formData.name}`;
    const body = [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      "",
      formData.message
    ].join("\n");

    const mailtoLink = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Open the user's mail app with the form data prefilled.
    window.location.href = mailtoLink;
  };

  return (
    <section id="contact" className="py-24 px-6 bg-[#0a0a0e]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-4 text-center">Get In Touch</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] mx-auto mb-12" />

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-[#1a1a1f] border border-[#8B5CF6]/20 rounded-xl p-8">
            <h3 className="text-xl font-semibold text-white mb-6">Contact Information</h3>
            <p className="text-gray-300 mb-8">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
            </p>

            <div className="space-y-4">
              <a
                href="mailto:aremupp@gmail.com"
                className="flex items-center gap-4 p-4 bg-[#0B0B0F] border border-[#8B5CF6]/20 rounded-lg hover:border-[#8B5CF6]/50 transition-all hover:shadow-lg hover:shadow-[#8B5CF6]/10"
              >
                <div className="p-3 bg-[#8B5CF6]/10 rounded-lg">
                  <Mail className="text-[#8B5CF6]" size={24} />
                </div>
                <div>
                  <div className="text-sm text-gray-400">Email</div>
                  <div className="text-white">aremupp@gmail.com</div>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/precious-aremu-199a0a2aa"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-[#0B0B0F] border border-[#8B5CF6]/20 rounded-lg hover:border-[#8B5CF6]/50 transition-all hover:shadow-lg hover:shadow-[#8B5CF6]/10"
              >
                <div className="p-3 bg-[#8B5CF6]/10 rounded-lg">
                  <Linkedin className="text-[#8B5CF6]" size={24} />
                </div>
                <div>
                  <div className="text-sm text-gray-400">LinkedIn</div>
                  <div className="text-white">precious-aremu-199a0a2aa</div>
                </div>
              </a>

              <a
                href="https://github.com/Le-Cerveau-p"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-[#0B0B0F] border border-[#8B5CF6]/20 rounded-lg hover:border-[#8B5CF6]/50 transition-all hover:shadow-lg hover:shadow-[#8B5CF6]/10"
              >
                <div className="p-3 bg-[#8B5CF6]/10 rounded-lg">
                  <Github className="text-[#8B5CF6]" size={24} />
                </div>
                <div>
                  <div className="text-sm text-gray-400">GitHub</div>
                  <div className="text-white">github.com/Le-Cerveau-p</div>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 bg-[#0B0B0F] border border-[#8B5CF6]/20 rounded-lg">
                <div className="p-3 bg-[#8B5CF6]/10 rounded-lg">
                  <MapPin className="text-[#8B5CF6]" size={24} />
                </div>
                <div>
                  <div className="text-sm text-gray-400">Location</div>
                  <div className="text-white">Ibadan, Nigeria</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#1a1a1f] border border-[#8B5CF6]/20 rounded-xl p-8">
            <h3 className="text-xl font-semibold text-white mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm text-gray-300 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-[#0B0B0F] border border-[#8B5CF6]/20 rounded-lg text-white focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/20 transition-all"
                  placeholder="Your name"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-[#0B0B0F] border border-[#8B5CF6]/20 rounded-lg text-white focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/20 transition-all"
                  placeholder="your.email@example.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-3 bg-[#0B0B0F] border border-[#8B5CF6]/20 rounded-lg text-white focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/20 transition-all resize-none"
                  placeholder="Your message..."
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-3 bg-[#8B5CF6] text-white rounded-lg hover:bg-[#7C3AED] transition-all hover:shadow-lg hover:shadow-[#8B5CF6]/50"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
