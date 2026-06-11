import { motion } from "framer-motion";
import { SectionHeading } from "./About";
import { personal } from "../data";
import { useState } from "react";
import { Mail, MessageSquare, Briefcase, Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production: EmailJS or API call
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: "", email: "", message: "" });
    }, 3000);
  };

  return (
    <section id="contact" className="relative py-32 px-5 md:px-8 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 30% 50%, rgba(255,107,53,0.1), transparent 50%), radial-gradient(circle at 70% 50%, rgba(59,130,246,0.08), transparent 50%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative">
        <SectionHeading label="07 / Contact" title="Let's build something together" />

        <div className="mt-20 grid lg:grid-cols-5 gap-10">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 space-y-6"
          >
            <p className="text-gray-400 leading-relaxed text-lg">
              Have a project in mind, a role to fill, or just want to say hi? I'd love to hear from
              you. Expect a reply within 24 hours.
            </p>

            <div className="space-y-3">
              {[
                { Icon: Mail, label: "Email", value: personal.email, href: `mailto:${personal.email}` },
                { Icon: MessageSquare, label: "WhatsApp", value: personal.whatsappDisplay, href: personal.socials.whatsapp },
                { Icon: Briefcase, label: "LinkedIn", value: "Connect on LinkedIn", href: personal.socials.linkedin },
              ].map(({ Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  data-cursor="hover"
                  className="group flex items-center gap-4 p-4 rounded-2xl glass hover:bg-white/[0.06] transition-all"
                >
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#FF6B35]/20 to-[#8B5CF6]/20 border border-white/10 flex items-center justify-center group-hover:border-[#FF6B35]/50 transition-colors">
                    <Icon size={20} className="text-[#FF6B35]" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-gray-500">
                      {label}
                    </div>
                    <div className="text-white font-medium text-sm">{value}</div>
                  </div>
                </a>
              ))}
            </div>

            <div className="pt-4">
              <div className="text-[10px] uppercase tracking-widest text-gray-500 mb-2">
                Response Time
              </div>
              <div className="flex items-center gap-2 text-white font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
                </span>
                Online · Replies within 24h
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={onSubmit}
              className="relative gradient-border rounded-3xl p-8 md:p-10 space-y-5"
            >
              <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-[#FF6B35] blur-3xl opacity-20" />

              <div className="relative grid md:grid-cols-2 gap-5">
                <Field
                  label="Your Name"
                  value={form.name}
                  onChange={(v) => setForm({ ...form, name: v })}
                  placeholder="John Doe"
                  required
                />
                <Field
                  label="Your Email"
                  type="email"
                  value={form.email}
                  onChange={(v) => setForm({ ...form, email: v })}
                  placeholder="john@company.com"
                  required
                />
              </div>

              <div className="relative">
                <label className="text-[10px] uppercase tracking-widest text-gray-500 mb-2 block">
                  Message
                </label>
                <textarea
                  required
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:border-[#FF6B35]/50 focus:bg-white/[0.05] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={sent}
                data-cursor="hover"
                className="group relative w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-[#FF6B35] to-[#FF8F5E] text-white font-medium overflow-hidden disabled:opacity-70"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-[#FF8F5E] to-[#FF6B35] opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative flex items-center gap-2">
                  {sent ? (
                    <>
                      <CheckCircle size={18} />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </span>
              </button>

              <p className="text-center text-[11px] text-gray-500 pt-2">
                Your message is delivered directly. No spam, ever.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-[10px] uppercase tracking-widest text-gray-500 mb-2 block">
        {label}
      </label>
      <input
        required={required}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:border-[#FF6B35]/50 focus:bg-white/[0.05] transition-colors"
      />
    </div>
  );
}
