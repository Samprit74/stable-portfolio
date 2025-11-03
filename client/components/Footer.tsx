import { Github, Linkedin, Mail, ExternalLink } from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  const socialLinks = [
    {
      id: "github",
      name: "GitHub",
      icon: Github,
      url: "https://github.com",
    },
    {
      id: "linkedin",
      name: "LinkedIn",
      icon: Linkedin,
      url: "https://linkedin.com",
    },
    {
      id: "email",
      name: "Email",
      icon: Mail,
      url: "mailto:hello@example.com",
    },
  ];

  return (
    <footer className="relative w-full min-h-screen flex items-center justify-center py-20 px-4 sm:px-8 lg:px-12 bg-gradient-to-b from-background to-background/80 stripe-lg border-t border-foreground/10">
      {/* Decorations matching Hero */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-8 right-8 text-4xl text-foreground/30">
          <div className="space-y-2">
            <div>× ×</div>
            <div>× ×</div>
          </div>
        </div>
        <div className="absolute bottom-8 left-8 text-4xl text-foreground/30">
          <div className="space-y-2">
            <div>× ×</div>
            <div>× ×</div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Main Content */}
        <div className="flex flex-col items-center text-center mb-16 animate-fade-in">
          {/* Decorative line above */}
          <div className="h-1 w-40 bg-foreground/30 mb-8 rounded-full" />

          {/* Thank you heading - matching hero style */}
          <h2 className="text-7xl sm:text-8xl md:text-9xl font-black font-orbitron tracking-tighter mb-6 text-foreground">
            THANK YOU
          </h2>

          {/* Decorative line below */}
          <div className="h-1 w-40 bg-foreground/30 mb-8 rounded-full" />

          {/* Description */}
          <p className="text-foreground/70 font-poppins text-base sm:text-lg max-w-2xl mb-8">
            Thanks for taking the time to explore my portfolio. I'm always excited to discuss new
            projects, collaborations, and opportunities. Feel free to reach out!
          </p>
        </div>

        {/* Social Links */}
        <div className="flex flex-wrap justify-center gap-8 sm:gap-12 mb-16">
          {socialLinks.map((link) => {
            const Icon = link.icon;
            const isHovered = hoveredLink === link.id;

            return (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative"
                onMouseEnter={() => setHoveredLink(link.id)}
                onMouseLeave={() => setHoveredLink(null)}
              >
                <div
                  className={`flex flex-col items-center gap-3 smooth-transition ${
                    isHovered ? "translate-y-[-8px]" : ""
                  }`}
                >
                  {/* Icon container */}
                  <div
                    className={`w-12 h-12 flex items-center justify-center rounded-lg border-2 smooth-transition ${
                      isHovered
                        ? "border-neon-cyan/80 bg-neon-cyan/10 shadow-[0_0_20px_rgba(0,255,255,0.3)]"
                        : "border-white/20 bg-white/5"
                    }`}
                  >
                    <Icon
                      className={`w-6 h-6 smooth-transition ${
                        isHovered ? "text-neon-cyan" : "text-foreground/60"
                      }`}
                    />
                  </div>

                  {/* Label */}
                  <span
                    className={`text-xs font-rajdhani font-semibold uppercase tracking-wider smooth-transition ${
                      isHovered ? "text-neon-cyan" : "text-foreground/50"
                    }`}
                  >
                    {link.name}
                  </span>
                </div>
              </a>
            );
          })}
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

        {/* Copyright and Credits */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-6 text-xs sm:text-sm text-foreground/50 font-rajdhani">
          <div>
            <p>© 2023-2024. All rights reserved.</p>
          </div>

          <div className="flex items-center gap-2">
            <span>Crafted with</span>
            <span className="text-neon-cyan animate-pulse">✦</span>
            <span>by Game Developer</span>
          </div>

          <div>
            <a
              href="#hero"
              className="inline-flex items-center gap-1 text-foreground/70 hover:text-neon-cyan smooth-transition group"
            >
              Back to top
              <ExternalLink className="w-3 h-3 group-hover:translate-y-[-2px] smooth-transition" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
