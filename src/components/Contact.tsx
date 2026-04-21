import { motion } from "motion/react";
import { Phone, Mail, MapPin, Clock, MessageSquare, Navigation } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-luxury-black/30 backdrop-blur-sm border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold font-semibold tracking-[0.3em] uppercase text-xs mb-4 block">
              Visit Us
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-10 leading-tight">
              Let's Connect for a <br />
              <span className="text-gold italic">Memorable Meal</span>
            </h2>

            <div className="space-y-6 mb-12">
              <div className="flex gap-6 items-center p-6 immersive-card">
                <div className="w-12 h-12 bg-gold/10 flex items-center justify-center shrink-0 border border-gold/20">
                  <MapPin className="text-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase tracking-widest text-xs mb-1">Location</h4>
                  <p className="text-white/60 text-sm">Bus Stop, Shamshabad, Hyderabad, 501218</p>
                </div>
              </div>

              <div className="flex gap-6 items-center p-6 immersive-card">
                <div className="w-12 h-12 bg-gold/10 flex items-center justify-center shrink-0 border border-gold/20">
                  <Phone className="text-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase tracking-widest text-xs mb-1">Phone</h4>
                  <p className="text-white/60 text-sm">091338 78613</p>
                </div>
              </div>

              <div className="flex gap-6 items-center p-6 immersive-card">
                <div className="w-12 h-12 bg-gold/10 flex items-center justify-center shrink-0 border border-gold/20">
                  <Clock className="text-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase tracking-widest text-xs mb-1">Timings</h4>
                  <p className="text-white/60 text-sm">Open Daily Until 12:00 AM</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="tel:09133878613"
                className="flex items-center gap-3 px-8 py-4 bg-maroon text-gold font-bold uppercase tracking-widest text-sm shadow-xl"
              >
                <Phone size={18} />
                Call Now
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://wa.me/919133878613"
                className="flex items-center gap-3 px-8 py-4 bg-green-600 text-white font-bold uppercase tracking-widest text-sm shadow-xl"
              >
                <MessageSquare size={18} />
                WhatsApp
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://www.google.com/maps/dir//The+Grand+Zaayeqa+Shamshabad+Hyderabad"
                target="_blank"
                className="flex items-center gap-3 px-8 py-4 bg-blue-600 text-white font-bold uppercase tracking-widest text-sm shadow-xl"
              >
                <Navigation size={18} />
                Directions
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full h-full min-h-[450px] relative shadow-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15243.684274950668!2d78.3888365!3d17.2520692!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcbb98246f40b2f%3A0x6d36e2f6942c7590!2sThe+Grand+Zaayeqa!5e0!3m2!1sen!2sin!4v1713665446000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps Location"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
