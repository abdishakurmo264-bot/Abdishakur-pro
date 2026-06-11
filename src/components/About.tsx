import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { bio } from "../data";
import { Sparkles, Rocket, Target } from "lucide-react";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="about" ref={ref} className="relative py-32 px-5 md:px-8 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 20% 30%, rgba(59,130,246,0.08), transparent 50%), radial-gradient(circle at 80% 70%, rgba(139,92,246,0.08), transparent 50%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative">
        <SectionHeading label="01 / About" title="The engineer behind the pixels" />

        <div className="mt-20 grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative group"
          >
            <div className="relative gradient-border rounded-3xl p-8 md:p-10 h-full">
              <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-[#FF6B35] blur-3xl opacity-30 group-hover:opacity-60 transition-opacity duration-700" />
              <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-[#8B5CF6] blur-3xl opacity-30" />

              <div className="relative mb-6">
                <div className="h-28 w-28 rounded-2xl bg-gradient-to-br from-[#FF6B35] via-[#3B82F6] to-[#8B5CF6] p-[2px] animate-float">
                  <div className="h-full w-full rounded-2xl bg-[#0b0f1a] flex items-center justify-center font-display text-4xl font-bold text-gradient-primary">
                    AM
                  </div>
                </div>
                <div className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-[#FF6B35] flex items-center justify-center animate-pulse-glow">
                  <Sparkles size={14} className="text-white" />
                </div>
              </div>

              <div className="relative">
                <h3 className="font-display text-3xl font-bold text-white mb-2">
                  Abdishakur Mohamed
                </h3>
                <p className="text-[#FF6B35] font-medium mb-6">Full Stack Engineer</p>
                <p className="text-gray-400 leading-relaxed">{bio.intro}</p>

                <div className="mt-8 grid grid-cols-3 gap-3">
                  {[
                    { Icon: Rocket, label: "Fast", sub: "Performance" },
                    { Icon: Target, label: "Precise", sub: "Engineering" },
                    { Icon: Sparkles, label: "Premium", sub: "Design" },
                  ].map(({ Icon, label, sub }) => (
                    <div
                      key={label}
                      className="glass rounded-xl p-3 text-center hover:border-[#FF6B35]/40 transition-colors"
                    >
                      <Icon size={18} className="mx-auto text-[#FF6B35] mb-2" />
                      <div className="text-xs text-white font-medium">{label}</div>
                      <div className="text-[10px] text-gray-500">{sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-8">
              <h3 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
                My <span className="text-gradient-primary">Journey</span>
              </h3>
              <p className="text-gray-400">
                From first curiosity about how the web works to shipping production systems at scale.
              </p>
            </div>

            <div className="relative">
              <div className="absolute left-4 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#FF6B35] via-[#8B5CF6] to-transparent" />

              <div className="space-y-6">
                {bio.journey.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                    className="relative pl-14 group"
                    data-cursor="hover"
                  >
                    <div className="absolute left-0 top-1 h-9 w-9 rounded-full glass flex items-center justify-center border-[#FF6B35]/40 group-hover:border-[#FF6B35] transition-colors">
                      <div className="h-2.5 w-2.5 rounded-full bg-[#FF6B35] group-hover:animate-pulse-glow" />
                    </div>
                    <div className="glass rounded-2xl p-5 hover:bg-white/[0.06] transition-all duration-300">
                      <div className="flex items-baseline gap-3 mb-1">
                        <span className="font-display text-sm font-bold text-[#FF6B35]">
                          {item.year}
                        </span>
                        <h4 className="font-display text-lg font-semibold text-white">
                          {item.title}
                        </h4>
                      </div>
                      <p className="text-gray-400 text-sm">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({ label, title }: { label: string; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7 }}
      className="flex flex-col md:flex-row md:items-end md:justify-between gap-4"
    >
      <div>
        <span className="inline-block font-mono text-xs tracking-[0.3em] text-[#FF6B35] uppercase mb-3">
          {label}
        </span>
        <h2 className="font-display text-4xl md:text-6xl font-bold text-white tracking-tight">
          {title}
        </h2>
      </div>
      <div className="hidden md:block h-[1px] flex-1 max-w-[200px] bg-gradient-to-r from-[#FF6B35] to-transparent mb-4 ml-8" />
    </motion.div>
  );
}
