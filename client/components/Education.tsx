import { BookOpen, GraduationCap } from "lucide-react";

interface EducationItem {
  id: string;
  title: string;
  duration: string;
  description: string;
  icon: React.ReactNode;
}

const education: EducationItem[] = [
  {
    id: "secondary",
    title: "Secondary",
    duration: "2019 - 2020",
    description: "High School Education",
    icon: <BookOpen className="w-6 h-6" />,
  },
  {
    id: "higher",
    title: "Higher Secondary",
    duration: "2020 - 2022",
    description: "Intermediate Studies",
    icon: <BookOpen className="w-6 h-6" />,
  },
  {
    id: "btech",
    title: "B.Tech in Computer Science",
    duration: "2022 - 2026",
    description: "Bachelor of Technology",
    icon: <GraduationCap className="w-6 h-6" />,
  },
];

export default function Education() {
  return (
    <section id="education" className="relative min-h-screen w-full py-20 px-4 sm:px-8 lg:px-12 stripe-sm">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 animate-slide-in-up">
          <h2 className="text-5xl sm:text-6xl font-black font-orbitron tracking-tight mb-2">
            EDUCATION
          </h2>
          <div className="h-1 w-32 bg-foreground rounded-full" />
        </div>

        {/* Education Timeline */}
        <div className="space-y-8">
          {education.map((item, index) => (
            <div
              key={item.id}
              className="animate-slide-in-up relative"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Timeline line connector */}
              {index !== education.length - 1 && (
                <div className="absolute left-6 top-16 w-0.5 h-12 bg-foreground/20" />
              )}

              <div className="glass p-6 sm:p-8 border-2 border-foreground/20 hover:border-foreground/40 smooth-transition-lg">
                <div className="flex gap-6">
                  {/* Timeline circle icon */}
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-white/40 flex items-center justify-center text-foreground border-2 border-foreground/40">
                      {item.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                      <h3 className="text-2xl sm:text-3xl font-bold font-poppins text-foreground">
                        {item.title}
                      </h3>
                      <span className="text-sm sm:text-base font-rajdhani text-foreground/70 font-semibold uppercase">
                        {item.duration}
                      </span>
                    </div>
                    <p className="text-foreground/60 font-poppins">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
