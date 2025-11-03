import {
  Gamepad2,
  Code,
  Zap,
  Box,
  Palette,
  Settings,
} from "lucide-react";
import { useState } from "react";

interface TechItem {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  color: string;
}

const techStack: TechItem[] = [
  {
    id: "unity",
    name: "Unity",
    icon: <Gamepad2 className="w-8 h-8" />,
    description: "Game engine",
    color: "cyan",
  },
  {
    id: "unreal",
    name: "Unreal Engine",
    icon: <Zap className="w-8 h-8" />,
    description: "High-fidelity engine",
    color: "magenta",
  },
  {
    id: "react",
    name: "React",
    icon: <Code className="w-8 h-8" />,
    description: "Web framework",
    color: "cyan",
  },
  {
    id: "threejs",
    name: "Three.js",
    icon: <Box className="w-8 h-8" />,
    description: "3D graphics",
    color: "magenta",
  },
  {
    id: "blender",
    name: "Blender",
    icon: <Palette className="w-8 h-8" />,
    description: "3D modeling",
    color: "cyan",
  },
  {
    id: "optimization",
    name: "Optimization",
    icon: <Settings className="w-8 h-8" />,
    description: "Performance",
    color: "magenta",
  },
];

export default function TechStack() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      id="skills"
      className="relative min-h-screen w-full py-20 px-4 sm:px-8 lg:px-12 bg-gradient-to-b from-background to-background/50 stripe-sm"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 text-2xl text-foreground/15">- - - - - -</div>
        <div className="absolute top-20 left-20 text-2xl text-foreground/15">- - - - - -</div>
        <div className="absolute bottom-20 right-10 text-2xl text-foreground/15">- - - - - -</div>
        <div className="absolute bottom-20 right-20 text-2xl text-foreground/15">- - - - - -</div>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 animate-slide-in-up">
          <h2 className="text-5xl sm:text-6xl font-black font-orbitron tracking-tight mb-2">
            MY TECH STACK
          </h2>
          <div className="h-1 w-40 bg-gradient-to-r from-neon-cyan to-neon-magenta rounded-full" />
        </div>

        {/* Tech Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {techStack.map((tech, index) => (
            <div
              key={tech.id}
              className="animate-slide-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setHoveredId(tech.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div
                className={`glass p-8 h-full flex flex-col items-center justify-center text-center hover:border-${
                  tech.color === "cyan" ? "neon-cyan" : "neon-magenta"
                }/80 smooth-transition-lg cursor-pointer relative overflow-hidden group ${
                  hoveredId === tech.id
                    ? tech.color === "cyan"
                      ? "border-neon-cyan/80 shadow-[0_0_30px_rgba(0,255,255,0.3)]"
                      : "border-neon-magenta/80 shadow-[0_0_30px_rgba(255,0,255,0.3)]"
                    : "border-white/20"
                }`}
              >
                {/* Glow background on hover */}
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-10 smooth-transition ${
                    tech.color === "cyan" ? "bg-neon-cyan" : "bg-neon-magenta"
                  }`}
                />

                <div className="relative z-10 space-y-4">
                  {/* Icon */}
                  <div
                    className={`flex justify-center ${
                      hoveredId === tech.id
                        ? tech.color === "cyan"
                          ? "text-neon-cyan animate-pulse"
                          : "text-neon-magenta animate-pulse"
                        : "text-foreground/60"
                    } smooth-transition-lg`}
                  >
                    {tech.icon}
                  </div>

                  {/* Name */}
                  <h3 className="text-lg sm:text-xl font-bold font-poppins text-foreground">
                    {tech.name}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-foreground/60 font-rajdhani">
                    {tech.description}
                  </p>

                  {/* Decorative glow line */}
                  {hoveredId === tech.id && (
                    <div
                      className={`h-0.5 w-12 mx-auto rounded-full ${
                        tech.color === "cyan"
                          ? "bg-neon-cyan animate-pulse"
                          : "bg-neon-magenta animate-pulse"
                      }`}
                    />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
