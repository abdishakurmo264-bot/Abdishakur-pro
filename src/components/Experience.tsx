import { motion } from "framer-motion";
import { experience } from "../data";
import { SectionHeading } from "./About";
import { Briefcase } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="relative py-32 px-5 md:px-8 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(59,130,246,0.06), transparent 60%)",
        }}
      />

      <div className="max-w-5xl mx-auto relative">
        <SectionHeading label="04 / Experience" title="Where I've built" />

        <div className="mt-20 relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#FF6B35] via-[#3B82F6] to-[#8B5CF6] md:-translate-x-1/2" />

          <div className="space-y-12">
            {experience.map((item, i) => {
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: left ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative md:grid md:grid-cols-2 md:gap-12 ${
                    left ? "" : "md:[&>*:first-child]:col-start-2"
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-0 md:left-1/2 top-4 h-4 w-4 rounded-full bg-black border-2 border-[#FF6B35] md:-translate-x-1/2">
                    <div className="absolute inset-0 rounded-full bg-[#FF6B35] animate-ping opacity-40" />
                  </div>

                  <div className={`pl-10 md:pl-0 ${left ? "md:text-right md:pr-12" : "md:pl-12"}`}>
                    <div
                      className={`inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full glass ${
                        left ? "md:ml-auto" : ""
                      }`}
                    >
                      <Briefcase size={12} className="text-[#FF6B35]" />
                      <span className="font-mono text-[10px] tracking-wider text-gray-300">
                        {item.year}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white mb-1">
                      {item.role}
                    </h3>
                    <p className="text-gradient-primary font-medium mb-3">{item.company}</p>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>

                  <div className="hidden md:block" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
