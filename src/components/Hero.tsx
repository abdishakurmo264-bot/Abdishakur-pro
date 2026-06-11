import { motion } from "framer-motion";
import { useEffect, useState, Suspense, lazy } from "react";
import { ArrowRight, Download, Code2, Briefcase, Mail } from "lucide-react";
import { typingRoles } from "../data";

const HeroScene = lazy(() => import("./HeroScene"));

function TypeWriter() {
  const [idx, setIdx] = useState(0);
  const [subIdx, setSubIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = typingRoles[idx];
    const speed = deleting ? 40 : 90;
    const t = setTimeout(() => {
      if (!deleting && subIdx === word.length) {
        setTimeout(() => setDeleting(true), 1600);
      } else if (deleting && subIdx === 0) {
        setDeleting(false);
        setIdx((i) => (i + 1) % typingRoles.length);
      } else {
        setSubIdx((s) => s + (deleting ? -1 : 1));
      }
    }, speed);
    return () => clearTimeout(t);
  }, [subIdx, deleting, idx]);

  return (
    <span className="text-gradient-primary">
      {typingRoles[idx].slice(0, subIdx)}
      <span className="inline-block w-[2px] h-[0.9em] bg-[#FF6B35] ml-1 align-middle animate-pulse" />
    </span>
  );
}

export default function Hero() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouse({ x, y });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden">
      {/* 3D Scene */}
      <Suspense fallback={null}>
        <HeroScene />
      </Suspense>

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid bg-radial-fade opacity-40 pointer-events-none" />

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255,107,53,0.15), transparent 50%)",
        }}
      />

      {/* Parallax content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-5 md:px-8">
        <div
          className="max-w-5xl w-full text-center"
          style={{
            transform: `translate(${mouse.x * -10}px, ${mouse.y * -10}px)`,
            transition: "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {/* Status pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6B35] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF6B35]" />
            </span>
            <span className="text-xs text-gray-300 tracking-wide">
              Available for new projects · 2026
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-bold text-white leading-[0.95] tracking-tighter"
          >
            <span className="block text-[16vw] md:text-[11vw] lg:text-[10rem]">
              ABDISHAKUR
            </span>
            <span className="block text-[7vw] md:text-[4.5vw] lg:text-[4rem] mt-2 text-gradient-primary">
              FULL STACK ENGINEER
            </span>
          </motion.h1>

          {/* Subtitle + typer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-8 flex flex-col items-center gap-3"
          >
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl">
              Building modern digital experiences.
            </p>
            <div className="font-display text-xl md:text-2xl font-medium text-white min-h-[2rem]">
              <TypeWriter />
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="#projects"
              data-cursor="hover"
              className="group relative inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#FF6B35] to-[#FF8F5E] text-white font-medium overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-[#FF8F5E] to-[#FF6B35] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="relative flex items-center gap-2">
                View Projects
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <span className="absolute -inset-1 rounded-full bg-[#FF6B35]/40 blur-xl -z-10 group-hover:bg-[#FF6B35]/60 transition" />
            </a>
            <a
              href="#contact"
              data-cursor="hover"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full glass hover:bg-white/10 text-white font-medium transition-colors"
            >
              <Mail size={16} />
              Contact Me
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-10 flex items-center justify-center gap-3"
          >
            {[
              { Icon: Code2, href: "#", label: "GitHub" },
              { Icon: Briefcase, href: "#", label: "LinkedIn" },
              { Icon: Download, href: "#", label: "Resume" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                data-cursor="hover"
                aria-label={label}
                className="h-11 w-11 rounded-full glass flex items-center justify-center text-gray-400 hover:text-white hover:border-[#FF6B35]/50 transition-all duration-300"
              >
                <Icon size={18} />
              </a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-gray-500">Scroll</span>
        <div className="h-10 w-[1px] bg-gradient-to-b from-[#FF6B35] to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}
