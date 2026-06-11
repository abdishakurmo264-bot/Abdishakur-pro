import { personal } from "../data";
import { Code2, Briefcase, Send } from "lucide-react";


export default function Footer() {
  return (
    <footer className="relative pt-20 pb-10 px-5 md:px-8 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto relative">
        {/* Big CTA */}
        <div className="relative mb-20 text-center">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="h-64 w-64 rounded-full bg-[#FF6B35] blur-[120px] opacity-20" />
          </div>
          <div className="relative">
            <div className="font-mono text-xs tracking-[0.3em] text-[#FF6B35] uppercase mb-6">
              Ready when you are
            </div>
            <a
              href={`mailto:${personal.email}`}
              data-cursor="hover"
              className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white hover:text-gradient-primary transition-colors inline-block"
            >
              Let's Talk →
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-10 pb-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#FF6B35] to-[#8B5CF6] flex items-center justify-center font-display font-bold text-white text-sm">
                A
              </div>
              <span className="font-display font-semibold text-white">
                {personal.firstName}.
              </span>
            </div>
            <p className="text-gray-400 text-sm max-w-sm leading-relaxed">
              Full Stack Engineer building premium digital experiences with modern
              technologies. Available for freelance and full-time roles.
            </p>
          </div>

          <div>
            <div className="text-[10px] uppercase tracking-widest text-gray-500 mb-4">
              Sitemap
            </div>
            <ul className="space-y-2 text-sm">
              {["About", "Work", "Experience", "Services", "Contact"].map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase()}`}
                    className="text-gray-400 hover:text-white transition-colors"
                    data-cursor="hover"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-[10px] uppercase tracking-widest text-gray-500 mb-4">
              Connect
            </div>
            <ul className="space-y-2 text-sm">
              {[
                { Icon: Code2, label: "GitHub", href: personal.socials.github },
                { Icon: Briefcase, label: "LinkedIn", href: personal.socials.linkedin },
                { Icon: Send, label: "Email", href: `mailto:${personal.email}` },
              ].map(({ Icon, label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                    data-cursor="hover"
                  >
                    <Icon size={14} />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div>© 2026 Abdishakur Mohamed. All rights reserved.</div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-400" />
            </span>
            Crafted with React, TypeScript, Tailwind & Framer Motion
          </div>
        </div>
      </div>
    </footer>
  );
}
