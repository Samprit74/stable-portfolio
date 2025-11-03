import { ArrowRight } from "lucide-react";
import { useState } from "react";

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
}

const projects: Project[] = [
  {
    id: "project1",
    title: "Cosmic Adventure",
    description: "A space exploration game with stunning visuals",
    image: "https://images.unsplash.com/photo-1538481143235-5d73d414be1d?w=500&h=300&fit=crop",
    tags: ["Unity", "Gameplay", "Adventure"],
  },
  {
    id: "project2",
    title: "Neural Network Sim",
    description: "Interactive 3D neural network visualization",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b3f7?w=500&h=300&fit=crop",
    tags: ["Three.js", "React", "AI"],
  },
  {
    id: "project3",
    title: "Neon City Runner",
    description: "Fast-paced arcade game with cyberpunk aesthetics",
    image: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=500&h=300&fit=crop",
    tags: ["Unreal", "Arcade", "Action"],
  },
];

interface TiltProps {
  children: React.ReactNode;
  hoveredId: string | null;
  id: string;
  rotateX: number;
  rotateY: number;
}

function TiltCard({ children, hoveredId, id, rotateX, rotateY }: TiltProps) {
  return (
    <div
      style={{
        transform:
          hoveredId === id
            ? `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`
            : "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)",
        transition: "transform 0.3s ease-out",
      }}
      className="h-full"
    >
      {children}
    </div>
  );
}

export default function Projects() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement>,
    projectId: string
  ) => {
    if (hoveredId !== projectId) return;

    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const rotationY = ((e.clientX - centerX) / rect.width) * 10;
    const rotationX = ((centerY - e.clientY) / rect.height) * 10;

    setRotation({ x: rotationX, y: rotationY });
  };

  return (
    <section
      id="projects"
      className="relative min-h-screen w-full py-20 px-4 sm:px-8 lg:px-12 stripe-sm"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 to-background pointer-events-none" />

      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-20 text-2xl text-foreground/15">- - - - - -</div>
        <div className="absolute top-1/3 right-32 text-2xl text-foreground/15">- - - - - -</div>
        <div className="absolute bottom-1/3 left-20 text-2xl text-foreground/15">- - - - - -</div>
        <div className="absolute bottom-1/3 left-32 text-2xl text-foreground/15">- - - - - -</div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-16 animate-slide-in-up">
          <h2 className="text-5xl sm:text-6xl font-black font-orbitron tracking-tight mb-2">
            PROJECTS & GAME DEV WORK
          </h2>
          <div className="h-1 w-48 bg-gradient-to-r from-neon-cyan to-neon-magenta rounded-full" />
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="animate-slide-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              onMouseMove={(e) => handleMouseMove(e, project.id)}
            >
              <TiltCard
                hoveredId={hoveredId}
                id={project.id}
                rotateX={rotation.x}
                rotateY={rotation.y}
              >
                <div
                  className={`glass h-full overflow-hidden flex flex-col group cursor-pointer ${
                    hoveredId === project.id
                      ? "border-neon-cyan/80 shadow-[0_0_40px_rgba(0,255,255,0.3)]"
                      : "border-white/20"
                  } smooth-transition`}
                >
                  {/* Image Container */}
                  <div className="relative w-full h-48 overflow-hidden bg-gradient-to-br from-neon-cyan/10 to-neon-magenta/10">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 smooth-transition-lg"
                    />
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 smooth-transition-lg" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-6 flex flex-col justify-between">
                    <div className="space-y-3">
                      <h3 className="text-lg sm:text-xl font-bold font-poppins text-foreground group-hover:text-neon-cyan smooth-transition">
                        {project.title}
                      </h3>
                      <p className="text-sm text-foreground/70 font-poppins leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 text-xs font-rajdhani rounded-full bg-white/10 border border-white/20 text-foreground/70 group-hover:border-neon-cyan/50 group-hover:text-neon-cyan smooth-transition"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <button className="mt-6 w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-neon-cyan/20 border border-white/20 hover:border-neon-cyan/50 text-foreground hover:text-neon-cyan rounded-lg py-2 font-rajdhani text-sm font-semibold smooth-transition group/btn">
                      View Demo
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 smooth-transition" />
                    </button>
                  </div>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
