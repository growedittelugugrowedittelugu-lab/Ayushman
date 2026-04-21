import { motion } from "motion/react";
import { Menu, X, Phone, MessageSquare } from "lucide-react";
import { useState, useEffect } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Menu", href: "#menu" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-luxury-black/90 backdrop-blur-lg py-3 border-b border-white/10" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col border-l-2 border-gold pl-4"
        >
          <span className="text-xl md:text-2xl font-serif font-bold text-white tracking-tight">
            The Grand Zaayeqa
          </span>
          <span className="text-[10px] md:text-xs text-gold/80 font-serif italic">
            ది గ్రాండ్ జాయికా
          </span>
        </motion.div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-bold text-white/60 hover:text-gold transition-colors tracking-[0.2em] uppercase"
            >
              {link.name}
            </a>
          ))}
          <a
            href="tel:09133878613"
            className="px-6 py-2 bg-gold text-luxury-black border border-gold/30 rounded-none text-xs font-bold tracking-widest hover:bg-white transition-all duration-300"
          >
            ORDER NOW
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-gold p-1"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <motion.div
        initial={false}
        animate={isOpen ? "open" : "closed"}
        variants={{
          open: { height: "auto", opacity: 1 },
          closed: { height: 0, opacity: 0 },
        }}
        className="md:hidden overflow-hidden bg-luxury-black/98 border-t border-gold/10"
      >
        <div className="flex flex-col p-6 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-lg font-serif text-white/90 hover:text-gold"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="flex flex-col space-y-3 pt-4">
            <a
              href="tel:09133878613"
              className="flex items-center justify-center space-x-2 w-full py-3 bg-maroon text-gold border border-gold/30 font-bold"
            >
              <Phone size={18} />
              <span>Call Now</span>
            </a>
            <a
              href="https://wa.me/919133878613"
              className="flex items-center justify-center space-x-2 w-full py-3 bg-green-600 text-white font-bold"
            >
              <MessageSquare size={18} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </motion.div>
    </header>
  );
}
