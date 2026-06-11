import { motion } from "framer-motion";
import { services } from "../data";
import { SectionHeading } from "./About";
import { Globe, Smartphone, Server, Palette, Code2, Wand2, ArrowUpRight } from "lucide-react";

const IconMap: Record<string, any> = { Globe, Smartphone, Server, Palette, Code2, Wand2 };

export default function Services() {
  return (
    <section id="services" className="relative py-32 px-5 md:px-8 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 100%, rgba(255,107,53,0.08), transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative">
        <SectionHeading label="05 / Services" title="What I build" />

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => {
            const Icon = IconMap[s.icon];
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -8 }}
                data-cursor="hover"
                className="group relative"
              >
                <div className="relative gradient-border rounded-3xl p-7 h-full overflow-hidden">
                  {/* Glow */}
                  <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-[#FF6B35] blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-700" />

                  <div className="relative">
                    <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-[#FF6B35]/20 to-[#8B5CF6]/20 border border-white/10 flex items-center justify-center mb-5 group-hover:border-[#FF6B35]/50 transition-colors">
                      <Icon size={22} className="text-[#FF6B35]" />
                    </div>

                    <h3 className="font-display text-xl font-bold text-white mb-2">
                      {s.title}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed mb-5">{s.desc}</p>

                    <ul className="space-y-2 mb-5">
                      {s.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-center gap-2 text-xs text-gray-300"
                        >
                          <span className="h-1 w-1 rounded-full bg-[#FF6B35]" />
                          {f}
                        </li>
                      ))}
                    </ul>

                    <div className="flex items-center gap-2 text-sm font-medium text-[#FF6B35] opacity-0 group-hover:opacity-100 transition-opacity">
                      Learn more <ArrowUpRight size={14} />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
