import { motion } from "motion/react";
import { Star, Utensils, Users, Award, ShieldCheck, Clock } from "lucide-react";

const FEATURES = [
  {
    icon: <Utensils className="text-gold" />,
    title: "Master Chefs",
    desc: "Renowned experts specializing in the fusion of Mughlai and Chinese culinary arts."
  },
  {
    icon: <Star className="text-gold" />,
    title: "Premium Ambiance",
    desc: "A luxurious fine-dining setting designed for royalty and comfort."
  },
  {
    icon: <ShieldCheck className="text-gold" />,
    title: "Highest Standards",
    desc: "Strict hygiene protocols to ensure a safe and delightful dining experience."
  },
  {
    icon: <Users className="text-gold" />,
    title: "Family First",
    desc: "Spacious seating ideal for family gatherings, celebrations, and groups."
  },
  {
    icon: <Award className="text-gold" />,
    title: "Top Rated",
    desc: "Highly recommended with 4.0 ★ rating and 1,800+ authentic reviews."
  },
  {
    icon: <Clock className="text-gold" />,
    title: "Late Dining",
    desc: "Serving your favorite dishes daily until 12:00 AM."
  }
];

export default function Features() {
  return (
    <section className="py-24 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-3 gap-12 relative z-10">
          <div className="md:col-span-1">
            <span className="text-gold font-semibold tracking-[0.3em] uppercase text-xs mb-4 block">
              The Experience
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-8 leading-tight">
              Why Diners <br />
              <span className="text-gold">Choose Us</span>
            </h2>
            <p className="text-white/60 leading-relaxed mb-10">
              We focus on delivering an unparalleled dining experience where tradition meets sophistication. Every detail, from the aroma of spices to the plush seating, is curated for your pleasure.
            </p>
            <div className="immersive-card p-8 border-l-4 border-gold">
                <p className="italic font-serif text-lg text-white/80">
                  "The flavors were regal, and the service was impeccable. A true gem in Shamshabad for family dinners."
                </p>
                <p className="mt-4 font-bold text-sm text-gold tracking-widest uppercase">— A Local Food Connoisseur</p>
            </div>
          </div>

          <div className="md:col-span-2 grid sm:grid-cols-2 gap-8">
            {FEATURES.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="immersive-card p-8 hover:border-gold/30 transition-all duration-500 group"
              >
                <div className="mb-6 bg-white/5 w-14 h-14 flex items-center justify-center border border-white/10 group-hover:bg-gold group-hover:text-luxury-black transition-all duration-500">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-serif font-bold text-white mb-3 tracking-wide">{feature.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-maroon/[0.02] -z-0 pointer-events-none"></div>
    </section>
  );
}
