import { motion } from "framer-motion";
import { MessageSquare } from "lucide-react";
import { personal } from "../data";

export default function WhatsAppFab() {
  return (
    <motion.a
      href={personal.socials.whatsapp}
      target="_blank"
      rel="noreferrer"
      data-cursor="hover"
      aria-label="Chat on WhatsApp"
      initial={{ opacity: 0, y: 20, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-6 right-6 z-40 group"
    >
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-[#25D366] blur-xl opacity-60 group-hover:opacity-100 transition-opacity" />
        <div className="relative h-14 w-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-2xl hover:scale-110 transition-transform">
          <MessageSquare size={22} className="text-white" fill="white" />
        </div>
        <span className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-[#FF6B35] border-2 border-black">
          <span className="absolute inset-0 rounded-full bg-[#FF6B35] animate-ping opacity-75" />
        </span>
      </div>
    </motion.a>
  );
}
