import { Mail, Instagram, Download } from "lucide-react";
import { useState, useEffect } from "react";

export default function About() {
  const [hoveredIcon, setHoveredIcon] = useState<string | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);

  // Auto flip animation every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIsFlipped(prev => !prev);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="about" className="relative min-h-screen w-full py-20 px-4 sm:px-8 lg:px-12 stripe-sm bg-background">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-10 text-2xl text-foreground/15">- - - - - -</div>
        <div className="absolute top-1/4 right-20 text-2xl text-foreground/15">- - - - - -</div>
        <div className="absolute bottom-1/4 right-10 text-2xl text-foreground/15">- - - - - -</div>
        <div className="absolute bottom-1/4 right-20 text-2xl text-foreground/15">- - - - - -</div>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 animate-slide-in-up">
          <h2 className="text-5xl sm:text-6xl font-black font-orbitron tracking-tight mb-2">
            ABOUT ME
          </h2>
          <div className="h-1 w-32 bg-gradient-to-r from-neon-cyan to-neon-magenta rounded-full" />
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Flip Card */}
          <div className="animate-slide-in-up flex justify-center" style={{ animationDelay: "0.1s" }}>
            <div
              className="w-full max-w-sm h-80 cursor-pointer"
              onClick={() => setIsFlipped(!isFlipped)}
            >
              <div className={`flip-card-container h-full`}>
                <div className={`flip-card ${isFlipped ? 'flipped' : ''}`}>
                  {/* Front: Profile Photo */}
                  <div className="flip-card-front">
                    <div className="glass p-1 hover:glow-cyan smooth-transition-lg group h-full flex flex-col">
                      {/* Browser header */}
                      <div className="bg-card/50 backdrop-blur-sm px-4 py-2 flex items-center gap-2 border-b border-white/10">
                        <div className="flex gap-2">
                          <div className="w-2.5 h-2.5 rounded-full bg-neon-cyan/50 group-hover:bg-neon-cyan smooth-transition" />
                          <div className="w-2.5 h-2.5 rounded-full bg-neon-magenta/50 group-hover:bg-neon-magenta smooth-transition" />
                          <div className="w-2.5 h-2.5 rounded-full bg-neon-cyan/50 group-hover:bg-neon-cyan smooth-transition" />
                        </div>
                        <span className="text-xs text-foreground/50 ml-2 font-rajdhani">about-me</span>
                      </div>

                      {/* Image */}
                      <div className="relative flex-1 overflow-hidden bg-gradient-to-br from-neon-cyan/20 to-neon-magenta/20">
                        <img
                          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
                          alt="Profile"
                          className="w-full h-full object-cover group-hover:scale-110 smooth-transition-lg"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                      </div>
                    </div>
                  </div>

                  {/* Back: Codelio Card */}
                  <div className="flip-card-back">
                    <div className="glass p-6 h-full flex flex-col items-center justify-center text-center border-2 border-foreground/30">
                      <div className="text-4xl mb-3 font-orbitron font-black text-foreground">
                        SR
                      </div>
                      <h3 className="text-xl font-bold font-poppins mb-2 text-foreground">
                        Samprit Roy
                      </h3>
                      <p className="text-sm text-foreground/70 font-rajdhani mb-4">
                        Game Developer & Designer
                      </p>
                      <div className="flex gap-3 justify-center mb-4">
                        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-neon-cyan smooth-transition">
                          GitHub
                        </a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-neon-cyan smooth-transition">
                          LinkedIn
                        </a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-neon-cyan smooth-transition">
                          Twitter
                        </a>
                      </div>
                      <p className="text-xs text-foreground/50 font-rajdhani">
                        Click to flip back
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Text Content */}
          <div className="animate-slide-in-up" style={{ animationDelay: "0.2s" }}>
            <div className="space-y-6">
              <h3 className="text-3xl sm:text-4xl font-bold font-poppins mb-4">
                <span className="text-neon-cyan">Game Developer</span>
              </h3>

              <p className="text-base sm:text-lg text-foreground/80 leading-relaxed font-poppins">
                Hey there! I'm a passionate game developer and creative technologist with a focus on
                building immersive digital experiences. Specializing in game mechanics, interactive
                design, and cutting-edge visual effects.
              </p>

              <p className="text-base sm:text-lg text-foreground/80 leading-relaxed font-poppins">
                With expertise in game engines, real-time graphics, and player engagement systems,
                I create experiences that push the boundaries of interactive entertainment.
              </p>

              {/* Contact Info */}
              <div className="pt-4 border-t border-white/10">
                <h4 className="text-sm font-rajdhani font-semibold text-foreground/70 mb-4 uppercase tracking-widest">
                  Contact me
                </h4>
                <div className="flex items-center gap-6">
                  <a
                    href="tel:+1234567890"
                    className="group/contact flex items-center gap-2 text-foreground/70 hover:text-neon-cyan smooth-transition"
                    onMouseEnter={() => setHoveredIcon("phone")}
                    onMouseLeave={() => setHoveredIcon(null)}
                  >
                    <Mail
                      className={`w-5 h-5 smooth-transition ${
                        hoveredIcon === "phone" ? "animate-pulse" : ""
                      }`}
                    />
                    <span className="text-sm font-rajdhani">+1 (234) 567-890</span>
                  </a>

                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/contact flex items-center gap-2 text-foreground/70 hover:text-neon-magenta smooth-transition"
                    onMouseEnter={() => setHoveredIcon("instagram")}
                    onMouseLeave={() => setHoveredIcon(null)}
                  >
                    <Instagram
                      className={`w-5 h-5 smooth-transition ${
                        hoveredIcon === "instagram" ? "animate-pulse" : ""
                      }`}
                    />
                    <span className="text-sm font-rajdhani">@gamedev</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
