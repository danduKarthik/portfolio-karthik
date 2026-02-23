import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, BookOpen, Train, CalendarDays } from "lucide-react";

const projects = [
  {
    title: "Online Library Portal",
    description:
      "A digital library management system featuring book cataloging, user access controls, search functionality, and lending management for streamlined library operations.",
    tech: ["Python", "HTML", "CSS", "JavaScript"],
    icon: BookOpen,
  },
  {
    title: "Transportation Application",
    description:
      "A multi-mode transport booking platform supporting bus, train, and flight reservations with fare comparison, seat selection, and booking history.",
    tech: ["JavaScript", "HTML", "CSS"],
    icon: Train,
  },
  {
    title: "Events & Sports Application",
    description:
      "An event management system for browsing upcoming events, sport registrations, schedule management, and real-time updates for campus activities.",
    tech: ["Python", "HTML", "CSS", "JavaScript"],
    icon: CalendarDays,
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 px-6" ref={ref}>
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-2">
            My <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full mb-10" />

          <div className="grid gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.15 }}
                className="group card-gradient border border-border rounded-xl p-6 hover:border-primary/40 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary shrink-0 group-hover:bg-primary/20 transition-colors">
                    <project.icon size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-display text-lg font-semibold text-foreground">
                        {project.title}
                      </h3>
                      <ExternalLink
                        size={16}
                        className="text-muted-foreground group-hover:text-primary transition-colors"
                      />
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground font-medium"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
