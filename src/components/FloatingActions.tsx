import { motion } from "motion/react";
import { Phone, MessageSquare } from "lucide-react";

export default function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4 pointer-events-none">
      <motion.a
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        href="https://wa.me/919133878613"
        className="pointer-events-auto w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-green-600 transition-colors"
        title="WhatsApp Us"
      >
        <MessageSquare size={28} />
      </motion.a>
      
      <motion.a
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        href="tel:09133878613"
        className="pointer-events-auto w-14 h-14 bg-atmos-red text-gold border border-gold/30 rounded-full flex items-center justify-center shadow-2xl hover:bg-gold hover:text-luxury-black transition-all"
        title="Call Now"
      >
        <Phone size={28} />
      </motion.a>
    </div>
  );
}
