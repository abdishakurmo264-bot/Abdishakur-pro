import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { projects } from "../data";
import { SectionHeading } from "./About";
import { ArrowUpRight, Code2 } from "lucide-react";
import { useRef, useState } from "react";

// Decorative gradient images for each project
function ProjectVisual({ image, accent }: { image: string; accent: string }) {
  const patterns: Record<string, React.ReactElement> = {
    commerce: (
      <div className="absolute inset-0 grid grid-cols-4 gap-3 p-6">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="rounded-lg backdrop-blur-sm border border-white/10"
            style={{
              background: `linear-gradient(135deg, ${accent}22, transparent)`,
              animationDelay: `${i * 0.1}s`,
            }}
          />
        ))}
      </div>
    ),
    analytics: (
      <div className="absolute inset-0 flex items-end justify-center gap-2 p-8">
        {[40, 70, 50, 85, 60, 90, 75, 65].map((h, i) => (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            animate={{ height: `${h}%` }}
            transition={{ duration: 1, delay: i * 0.05 }}
            className="w-4 rounded-t-md"
            style={{ background: `linear-gradient(to top, ${accent}, transparent)` }}
          />
        ))}
      </div>
    ),
    chat: (
      <div className="absolute inset-0 flex flex-col gap-2 p-6 justify-end">
        {[
          { left: true, w: "60%" },
          { left: false, w: "45%" },
          { left: true, w: "70%" },
          { left: false, w: "55%" },
        ].map((msg, i) => (
          <div
            key={i}
            className={`h-8 rounded-2xl ${msg.left ? "self-start" : "self-end"}`}
            style={{
              width: msg.w,
              background: msg.left ? `${accent}33` : "rgba(255,255,255,0.1)",
            }}
          />
        ))}
      </div>
    ),
    cms: (
      <div className="absolute inset-0 grid grid-cols-3 grid-rows-2 gap-3 p-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="rounded-xl border border-white/10 backdrop-blur-sm flex items-center justify-center"
            style={{ background: `linear-gradient(${45 + i * 30}deg, ${accent}22, transparent)` }}
          >
            <div className="h-2 w-8 rounded-full" style={{ background: accent }} />
          </div>
        ))}
      </div>
    ),
    mobile: (
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-24 h-48 rounded-[28px] border-2 border-white/20 bg-black/60 flex items-center justify-center overflow-hidden">
          <div
            className="absolute inset-2 rounded-[20px]"
            style={{ background: `linear-gradient(135deg, ${accent}55, transparent)` }}
          />
          <div className="absolute top-2 h-1 w-10 rounded-full bg-white/30" />
        </div>
      </div>
    ),
    portfolio: (
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="font-display font-bold text-white/20 text-7xl">{"</>"}</div>
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at center, ${accent}44, transparent 70%)`,
          }}
        />
      </div>
    ),
  };

  return patterns[image] || patterns.portfolio;
}

function ProjectCard({ project, i }: { project: typeof projects[0]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-8, 8]), { stiffness: 200, damping: 20 });

  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMove}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      data-cursor="hover"
      style={{
        rotateX: rx,
        rotateY: ry,
        transformStyle: "preserve-3d",
      }}
      className="group relative"
    >
      {/* Glow */}
      <div
        className="absolute -inset-4 rounded-3xl blur-3xl opacity-0 group-hover:opacity-50 transition-opacity duration-700 -z-10"
        style={{ background: project.accent }}
      />

      <div className="relative gradient-border rounded-3xl overflow-hidden h-full">
        {/* Visual */}
        <div
          className="relative h-56 overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${project.accent}22, #0b0f1a 70%)`,
          }}
        >
          <ProjectVisual image={project.image} accent={project.accent} />

          {/* Category */}
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full glass text-[10px] uppercase tracking-wider text-gray-300">
            {project.category}
          </div>

          {/* Hover overlay */}
          <motion.div
            animate={{ opacity: hover ? 1 : 0 }}
            className="absolute inset-0 flex items-end justify-end p-4 bg-gradient-to-t from-black/80 to-transparent"
          >
            <div className="flex gap-2">
              <a
                href={project.github}
                className="h-10 w-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform"
              >
                <Code2 size={16} />
              </a>
              <a
                href={project.demo}
                className="h-10 w-10 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                style={{ background: project.accent }}
              >
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="font-display text-xl font-bold text-white mb-2 group-hover:text-gradient-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-gray-400 leading-relaxed mb-4">{project.description}</p>

          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-full text-[10px] font-medium bg-white/5 border border-white/10 text-gray-300"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-32 px-5 md:px-8 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 80% 20%, rgba(139,92,246,0.08), transparent 50%), radial-gradient(circle at 20% 80%, rgba(255,107,53,0.06), transparent 50%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative" style={{ perspective: 1500 }}>
        <SectionHeading label="03 / Work" title="Selected projects" />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="mt-6 text-gray-400 max-w-xl"
        >
          A glimpse at recent work — from headless commerce to AI chat platforms and open-source kits.
        </motion.p>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} i={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 text-center"
        >
          <a
            href="#"
            data-cursor="hover"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass hover:bg-white/10 text-white transition-colors"
          >
            See more on GitHub
            <ArrowUpRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
