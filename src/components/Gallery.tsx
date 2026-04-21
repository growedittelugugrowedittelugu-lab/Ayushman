import { motion } from "motion/react";

const IMAGES = [
  "https://images.unsplash.com/photo-1599487488170-d11ec9c175f0?q=80&w=2400&auto=format&fit=crop", // Kebabs
  "https://images.unsplash.com/photo-1512058560366-cd2429ff5c0c?q=80&w=2670&auto=format&fit=crop", // Noodles
  "https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=2574&auto=format&fit=crop", // Biryani
  "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2670&auto=format&fit=crop", // Interior
  "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=2670&auto=format&fit=crop", // Dumplings/Dimsum
  "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=2670&auto=format&fit=crop"  // Table Setting
];

export default function Gallery() {
  return (
    <section className="py-24 bg-luxury-black/50 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4 tracking-tight">Glimpses of Grandeur</h2>
          <div className="h-1 w-20 bg-gold mx-auto"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {IMAGES.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`relative overflow-hidden group cursor-pointer ${
                idx === 0 ? "row-span-2" : ""
              } ${idx === 3 ? "col-span-2" : ""}`}
            >
              <img
                src={img}
                alt={`The Grand Zaayeqa Gallery ${idx + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-maroon/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <div className="p-4 border border-gold/50 text-gold font-bold text-sm tracking-widest uppercase">
                    View
                  </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
