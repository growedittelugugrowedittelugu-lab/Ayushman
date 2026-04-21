import { motion } from "motion/react";

export default function About() {
  return (
    <section id="about" className="py-32 bg-luxury-black/30 backdrop-blur-sm overflow-hidden border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold font-semibold tracking-[0.3em] uppercase text-xs mb-6 block">
              The Heritage
            </span>
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-white mb-10 leading-[1.1]">
              A Symphony of <br />
              <span className="text-gold italic">Taste & Tradition</span>
            </h2>
            <div className="space-y-8 text-white/70 leading-relaxed text-lg font-light">
              <p>
                The Grand Zaayeqa isn't just a restaurant; it's a celebration of culinary heritage. Located strategically in Shamshabad, we bring together the royal richness of Mughlai cuisine and the bold, contemporary notes of authentic Chinese cooking.
              </p>
              <p>
                Our master chefs use traditional clay ovens and artisanal woks to ensure every dish tells a story of perfection. Whether it's the aromatic Dum Biryani or the sizzle of our signature Manchurian, every bite is crafted to evoke a sense of "Zaayeqa" (taste).
              </p>
            </div>
            
            <div className="mt-12 grid grid-cols-2 gap-12 py-10 border-t border-white/10">
              <div className="immersive-card p-6 border-l-2 border-l-gold">
                <p className="text-xs uppercase tracking-[0.2em] text-gold/60 mb-2 font-bold">Location</p>
                <p className="text-base text-white font-medium">Bus Stop, Shamshabad, <br/>Hyderabad, 501218</p>
              </div>
              <div className="immersive-card p-6 border-l-2 border-l-gold">
                <p className="text-xs uppercase tracking-[0.2em] text-gold/60 mb-2 font-bold">Timings</p>
                <p className="text-base text-white font-medium">Open Daily <br/>Until 12:00 AM</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] relative z-10 overflow-hidden rounded-sm shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2670&auto=format&fit=crop"
                alt="Chef preparing signature dish"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-64 h-64 border-[12px] border-gold/20 -z-0"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-maroon/5 -z-0"></div>
            
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-12 -right-12 w-32 h-32 md:w-48 md:h-48 z-20 pointer-events-none"
            >
              <svg viewBox="0 0 100 100" className="w-full h-full fill-maroon/10">
                <path d="M50,10 A40,40 0 1,1 49.9,10 Z" id="circlePath" fill="none" />
                <text className="text-[8px] uppercase tracking-[2px] font-bold fill-maroon">
                   <textPath href="#circlePath">
                    Authentic Flavors • Premium Ambiance • Family Experience •
                  </textPath>
                </text>
              </svg>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
