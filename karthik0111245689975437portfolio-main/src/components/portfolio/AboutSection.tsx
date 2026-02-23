import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Lightbulb, Rocket } from "lucide-react";

const highlights = [
  { icon: Code2, label: "Problem Solver" },
  { icon: Lightbulb, label: "Quick Learner" },
  { icon: Rocket, label: "Builder" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 px-6" ref={ref}>
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-2">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full mb-8" />

          <p className="text-muted-foreground leading-relaxed text-base sm:text-lg mb-6">
            I'm a motivated 2nd-year Computer Science Engineering student at SR University, Warangal, 
            with a strong passion for software development, system design, and emerging technologies. 
            I enjoy solving real-world problems through code and continuously strive to expand my 
            technical knowledge.
          </p>
          <p className="text-muted-foreground leading-relaxed text-base sm:text-lg mb-10">
            My journey in tech is driven by curiosity and hands-on project work. From building web 
            applications to exploring AI prompt engineering and UI/UX design, I'm always eager to 
            learn and create impactful solutions.
          </p>

          <div className="grid grid-cols-3 gap-4">
            {highlights.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.15 }}
                className="card-gradient border border-border rounded-xl p-5 text-center"
              >
                <item.icon className="mx-auto mb-3 text-primary" size={28} />
                <span className="font-display text-sm font-medium text-foreground">
                  {item.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
