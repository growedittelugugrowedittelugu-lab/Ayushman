import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const REVIEWS = [
  {
    name: "Rahul Sharma",
    rating: 5,
    text: "The Galouti Kebab is a must-try. Literally melted in my mouth. One of the best Mughlai experiences I've had in Hyderabad. Very clean and professional service.",
    date: "2 months ago"
  },
  {
    name: "Sneha Reddy",
    rating: 4,
    text: "Great place for Chinese food lovers! The Schezwan noodles had the perfect kick, and the ambiance was wonderful for my parent's anniversary dinner.",
    date: "1 month ago"
  },
  {
    name: "Mohammed Khan",
    rating: 5,
    text: "Authentic biryani at its best. The meat was tender and the rice was perfectly spiced. Plenty of parking and great for large groups.",
    date: "3 weeks ago"
  }
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-luxury-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-20">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            className="flex justify-center gap-1 mb-4"
          >
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={24} className={i < 4 ? "fill-gold text-gold" : "text-white/20"} />
            ))}
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">What Our Guests Say</h2>
          <p className="text-gold/60 uppercase tracking-[0.2em] text-xs font-semibold">4.0 Average Rating • 1,863 Google Reviews</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 p-8 border border-white/10 relative group hover:border-gold/30 transition-all duration-500"
            >
              <Quote className="absolute top-6 right-8 text-gold/10 group-hover:text-gold/20 transition-colors" size={48} />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className={i < review.rating ? "fill-gold text-gold" : "text-white/10"} />
                ))}
              </div>

              <p className="text-white/80 italic leading-relaxed mb-8 relative z-10 text-lg">
                "{review.text}"
              </p>

              <div className="flex items-center gap-4 border-t border-white/10 pt-6">
                <div className="w-12 h-12 bg-maroon flex items-center justify-center rounded-full text-gold font-serif font-bold text-xl">
                  {review.name[0]}
                </div>
                <div>
                  <h4 className="text-white font-bold">{review.name}</h4>
                  <p className="text-white/40 text-xs uppercase tracking-wider">{review.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
            <a 
              href="https://www.google.com/search?q=The+Grand+Zaayeqa+Shamshabad+reviews" 
              target="_blank"
              className="text-gold border-b border-gold/30 hover:border-gold font-medium transition-all pb-1 tracking-wide"
            >
              Read all 1,863 reviews on Google
            </a>
        </div>
      </div>
    </section>
  );
}
