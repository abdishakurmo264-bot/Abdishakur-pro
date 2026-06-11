import { motion } from "framer-motion";
import { skills } from "../data";
import { SectionHeading } from "./About";

export default function TechStack() {
  return (
    <section id="stack" className="relative py-32 px-5 md:px-8 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(circle at 50% 0%, rgba(255,107,53,0.1), transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative">
        <SectionHeading label="02 / Stack" title="Tools of the trade" />

        <div className="mt-12 relative overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex gap-6 animate-marquee whitespace-nowrap">
            {[...skills, ...skills].map((s, i) => (
              <div
                key={i}
                className="flex items-center gap-3 px-5 py-3 rounded-full glass text-sm font-medium text-gray-300"
              >
                <span className="text-lg">{s.icon}</span>
                <span>{s.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              data-cursor="hover"
              className="group relative"
            >
              <div
                className="absolute inset-0 rounded-2xl blur-2xl opacity-0 group-hover:opacity-60 transition-opacity duration-500"
                style={{ backgroundColor: skill.color }}
              />
              <div className="relative gradient-border rounded-2xl p-5 h-full flex flex-col items-center gap-3 text-center group-hover:bg-white/[0.04] transition-colors">
                <div
                  className="text-3xl md:text-4xl font-bold font-display transition-transform duration-300 group-hover:scale-110"
                  style={{ color: skill.color }}
                >
                  {skill.icon}
                </div>
                <div className="text-sm text-white font-medium">{skill.name}</div>
                <div
                  className="h-[2px] w-8 rounded-full transition-all duration-500 group-hover:w-14"
                  style={{ backgroundColor: skill.color }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
