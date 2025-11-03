import { useState, useEffect } from "react";

export default function Hero() {
  const [mouseY, setMouseY] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouseY(e.clientY / window.innerHeight);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-gradient-to-b from-background via-background to-background/80 stripe-lg"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute top-20 left-20 w-96 h-96 bg-neon-cyan rounded-full mix-blend-multiply opacity-5 blur-3xl"
          style={{ transform: `translateY(${mouseY * 30}px)` }}
        />
        <div
          className="absolute bottom-20 right-20 w-96 h-96 bg-neon-magenta rounded-full mix-blend-multiply opacity-5 blur-3xl"
          style={{ transform: `translateY(${-mouseY * 30}px)` }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-8">
        {/* Top decorative dashes */}
        <div className="flex justify-center mb-12 animate-fade-in">
          <div className="text-2xl text-foreground/40 tracking-widest">× × × × × ×</div>
          <div className="ml-4 text-2xl text-foreground/40 tracking-widest">× × × × × ×</div>
        </div>

        {/* Main Title */}
        <div className="mb-8 animate-slide-in-up">
          <h1 className="text-7xl sm:text-8xl md:text-9xl font-black font-orbitron tracking-tighter mb-8 text-foreground">
            PORTFOLIO
          </h1>

          {/* Year divider - no container div */}
          <div className="flex items-center justify-center gap-20 sm:gap-32 md:gap-48">
            <span className="text-xl sm:text-2xl font-rajdhani text-foreground/80 font-semibold">
              2022
            </span>
            <div className="border-b-2 border-foreground/50" style={{ width: "150px" }} />
            <span className="text-xl sm:text-2xl font-rajdhani text-foreground/80 font-semibold">
              2026
            </span>
          </div>
        </div>

        {/* Bottom decorative dashes */}
        <div className="flex justify-center mt-12 animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <div className="text-2xl text-foreground/40 tracking-widest">× × × × × ×</div>
          <div className="ml-4 text-2xl text-foreground/40 tracking-widest">× × × × × ×</div>
        </div>
      </div>

      {/* Corner decorations */}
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

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-neon-cyan rounded-full flex justify-center">
          <div className="w-1 h-2 bg-neon-cyan rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
