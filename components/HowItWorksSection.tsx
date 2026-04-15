"use client";

import { steps } from "@/lib/utils";
import { motion } from "framer-motion";

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-18 lg:py-28 bg-muted/50">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">How It Works</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            Get started in 3 simple steps
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Set up your clinic in minutes, not hours.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {
            steps.map((s, i) => (
                <motion.div
                    key={s.step}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    className="text-center"
                >
                    <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center mx-auto mb-5 shadow-soft">
                        <s.icon size={28} className="text-primary-foreground" />
                    </div>
                    <span className="text-xs font-bold text-primary uppercase tracking-widest">Step {s.step}</span>
                    <h3 className="text-xl font-semibold text-foreground mt-2 mb-3">{s.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{s.description}</p>
                </motion.div>
            ))
          }
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
