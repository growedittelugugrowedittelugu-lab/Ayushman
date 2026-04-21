import { motion } from "motion/react";
import { Facebook, Instagram, Twitter, MessageCircle } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-luxury-black pt-20 pb-10 text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-4 gap-12 pb-16 border-b border-white/5">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-serif font-bold text-gold mb-6 uppercase tracking-wider">
              The Grand Zaayeqa
            </h3>
            <p className="text-white/50 max-w-sm mb-8 leading-relaxed italic">
              "Authentic Chinese & Mughlai Fine Dining Experience in Shamshabad. Where every meal is a celebration of taste and tradition."
            </p>
            <div className="flex gap-4">
              {[
                { icon: <Facebook size={18} />, href: "#" },
                { icon: <Instagram size={18} />, href: "#" },
                { icon: <Twitter size={18} />, href: "#" },
                { icon: <MessageCircle size={18} />, href: "#" }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-gold hover:text-maroon transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-gold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-white/50 text-sm">
              <li><a href="#home" className="hover:text-gold transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-gold transition-colors">About Us</a></li>
              <li><a href="#menu" className="hover:text-gold transition-colors">Our Menu</a></li>
              <li><a href="#reviews" className="hover:text-gold transition-colors">Reviews</a></li>
              <li><a href="#contact" className="hover:text-gold transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-gold mb-6">Policies</h4>
            <ul className="space-y-3 text-white/50 text-sm">
              <li><a href="#" className="hover:text-gold transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Reservation Policy</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Delivery Info</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 flex flex-col md:flex-row justify-between items-center text-white/30 text-xs tracking-widest uppercase gap-6">
          <p>© {currentYear} The Grand Zaayeqa. All Rights Reserved.</p>
          <div className="flex gap-8">
            <p>Designed for Excellence</p>
            <p>Shamshabad, Hyderabad</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
