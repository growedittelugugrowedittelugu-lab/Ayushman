import { motion } from "motion/react";
import { useState } from "react";

const MENU_DATA = [
  {
    category: "Mughlai Starters",
    items: [
      { name: "Galouti Kebab", price: "₹450", desc: "Melt-in-your-mouth minced mutton kebabs infused with secret spices." },
      { name: "Murgh Rozali Kebab", price: "₹380", desc: "Duo of chicken breast and mince stuffed with cheese and nuts." },
      { name: "Paneer Tikka Angara", price: "₹320", desc: "Char-grilled spicy cottage cheese cubes with a smoky finish." },
      { name: "Seekh Kebab", price: "₹420", desc: "Traditional spiced minced meat skewers grilled to perfection." }
    ]
  },
  {
    category: "Chinese Starters",
    items: [
      { name: "Drums of Heaven", price: "₹360", desc: "Crispy chicken wings tossed in a spicy and tangy schezwan sauce." },
      { name: "Chilli Plum Prawns", price: "₹550", desc: "Succulent prawns glazed with a unique sweet and spicy plum reduction." },
      { name: "Crispy Lotus Stem", price: "₹280", desc: "Thinly sliced lotus stem fried and tossed in honey chilli sauce." },
      { name: "Vegetable Spring Rolls", price: "₹240", desc: "Crisp golden scrolls filled with farmhouse fresh veggies." }
    ]
  },
  {
    category: "Biryani Specials",
    items: [
      { name: "Grand Zaayeqa Mutton Biryani", price: "₹480", desc: "Long grain basmati rice slow-cooked with tender mutton and saffron." },
      { name: "Hyderabadi Chicken Biryani", price: "₹350", desc: "The legendary spicy chicken biryani from our master kitchens." },
      { name: "Sufiyani Biryani", price: "₹420", desc: "A creamy, white-colored delicate biryani cooked with nuts and milk." },
      { name: "Vegetable Dum Biryani", price: "₹290", desc: "Fragrant rice layered with seasonal vegetables and aromatic spices." }
    ]
  },
  {
    category: "Main Course",
    items: [
      { name: "Butter Chicken Masala", price: "₹410", desc: "Classic tandoori chicken chunks in a rich, creamy tomato gravy." },
      { name: "Kung Pao Chicken", price: "₹390", desc: "Wok-tossed chicken with peanuts, scallions, and dried chillies." },
      { name: "Dal-e-Khas", price: "₹260", desc: "Black lentils slow-cooked overnight with cream and artisanal butter." },
      { name: "Thai Green Curry Veg", price: "₹340", desc: "Zesty green coconut curry with exotic vegetables and basil." }
    ]
  }
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState(MENU_DATA[0].category);

  return (
    <section id="menu" className="py-24 bg-luxury-black text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold font-semibold tracking-[0.3em] uppercase text-xs mb-4 block"
          >
            Culinary Masterpieces
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-4">Our Signature Menu</h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-10"></div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16 px-4">
          {MENU_DATA.map((cat) => (
            <button
              key={cat.category}
              onClick={() => setActiveCategory(cat.category)}
              className={`px-8 py-3 rounded-none border transition-all duration-300 text-sm font-bold tracking-widest uppercase ${
                activeCategory === cat.category
                  ? "bg-gold text-maroon border-gold"
                  : "bg-transparent text-white/60 border-white/10 hover:border-gold/50 hover:text-gold"
              }`}
            >
              {cat.category}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <motion.div
           key={activeCategory}
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5 }}
           className="grid md:grid-cols-2 gap-8"
        >
          {MENU_DATA.find(c => c.category === activeCategory)?.items.map((item, idx) => (
            <div key={idx} className="immersive-card p-8 group relative hover:border-gold/30 transition-all duration-500">
              <div className="flex justify-between items-baseline mb-3">
                <h3 className="text-xl font-serif font-semibold text-white group-hover:text-gold transition-colors">
                  {item.name}
                </h3>
                <span className="text-gold font-mono font-bold ml-4 whitespace-nowrap">{item.price}</span>
              </div>
              <div className="w-full h-[1px] bg-white/5 mb-3 group-hover:bg-gold/20 transition-colors"></div>
              <p className="text-white/40 text-sm italic font-light leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </motion.div>

        <div className="mt-20 text-center">
             <p className="text-white/40 text-sm italic mb-8">
               * Taxes extra as applicable. We use pure ghee and artisanal cold-pressed oils.
               <br />Please inform your server about any allergies.
             </p>
             <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://hotelhyderabadgrand.com/menu"
                target="_blank"
                className="inline-block px-12 py-4 border border-gold text-gold font-bold text-sm tracking-widest uppercase hover:bg-gold hover:text-maroon transition-all"
              >
                Download Full Menu (PDF)
              </motion.a>
        </div>
      </div>
    </section>
  );
}
