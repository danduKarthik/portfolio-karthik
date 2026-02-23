import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap } from "lucide-react";

const EducationSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-24 px-6 bg-secondary/30" ref={ref}>
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-2">
            <span className="text-gradient">Education</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full mb-10" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="card-gradient border border-border rounded-xl p-6 sm:p-8"
          >
            <div className="flex items-start gap-5">
              <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary shrink-0">
                <GraduationCap size={28} />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-1">
                  B.Tech – Computer Science Engineering
                </h3>
                <p className="text-primary font-display font-medium text-sm mb-2">
                  SR University, Warangal
                </p>
                <span className="inline-block text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
                  Currently in 2nd Year
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default EducationSection;
