import { motion } from "motion/react";
import { ChevronDown, Phone, MapPin, MessageCircle } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2670&auto=format&fit=crop"
          alt="Premium Dining Ambiance"
          className="w-full h-full object-cover grayscale opacity-40 scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-luxury-black/60 backdrop-blur-[2px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="border-l-4 border-gold pl-8 md:pl-12"
          >
            <div className="mb-4">
              <span className="text-xl md:text-2xl font-serif text-gold italic">
                ది గ్రాండ్ జాయికా
              </span>
            </div>
            
            <h1 className="text-6xl md:text-9xl font-sans font-extrabold text-white leading-none mb-6 tracking-tight">
              The Grand <br />
              <span className="text-white/90">Zaayeqa</span>
            </h1>

            <p className="text-xl md:text-2xl text-white/70 font-light mb-10 max-w-xl leading-relaxed">
              An authentic fusion of Chinese & Mughlai fine dining, nestled in the heart of Shamshabad.
            </p>

            <div className="flex gap-8 mb-12">
              <div className="flex flex-col">
                <span className="text-gold font-bold text-lg">4.0 ★</span>
                <span className="text-[10px] uppercase tracking-widest text-white/40">Rating</span>
              </div>
              <div className="flex flex-col">
                <span className="text-gold font-bold text-lg">1,863</span>
                <span className="text-[10px] uppercase tracking-widest text-white/40">Reviews</span>
              </div>
              <div className="flex flex-col">
                <span className="text-gold font-bold text-lg">Fine Dining</span>
                <span className="text-[10px] uppercase tracking-widest text-white/40">Cuisine</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <motion.a
                whileHover={{ y: -5 }}
                href="#menu"
                className="px-8 py-3 bg-gold text-luxury-black font-bold text-xs tracking-[0.2em] uppercase hover:bg-white transition-all duration-300"
              >
                View Full Menu
              </motion.a>
              <motion.a
                whileHover={{ y: -5 }}
                href="#contact"
                className="px-8 py-3 bg-white/5 border border-gold/30 text-gold font-bold text-xs tracking-[0.2em] uppercase hover:bg-gold/10 transition-all duration-300 backdrop-blur-sm"
              >
                Book a Table
              </motion.a>
              <motion.a
                whileHover={{ y: -5 }}
                href="#contact"
                className="px-8 py-3 bg-white/5 border border-gold/30 text-gold font-bold text-xs tracking-[0.2em] uppercase hover:bg-gold/10 transition-all duration-300 backdrop-blur-sm"
              >
                Get Directions
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Buttons for Quick Access (Mobile) */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-gold cursor-pointer"
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <ChevronDown size={32} />
        </motion.div>
      </div>
    </section>
  );
}
