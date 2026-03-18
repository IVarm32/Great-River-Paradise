import { motion } from "motion/react";
import { MapPin, Navigation, Clock } from "lucide-react";

export default function Location() {
  return (
    <section id="location" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-yellow-500 font-semibold tracking-wider uppercase text-sm mb-2"
            >
              Find Us
            </motion.h2>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-white mb-8"
            >
              Great River, Hanover, Jamaica
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 leading-relaxed mb-10"
            >
              Nestled in the lush parish of Hanover, our base at the Great River
              offers the perfect starting point for your Jamaican adventure.
              Easily accessible from Montego Bay and Negril.
            </motion.p>

            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex items-start space-x-4"
              >
                <div className="bg-white/5 p-3 rounded-xl text-yellow-500">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Address</h4>
                  <p className="text-gray-400">
                    Great River, Hanover Parish
                    <br />
                    Jamaica, W.I.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="flex items-start space-x-4"
              >
                <div className="bg-white/5 p-3 rounded-xl text-emerald-500">
                  <Navigation size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Transportation</h4>
                  <p className="text-gray-400">
                    Hotel pickup and drop-off available upon request. Free
                    parking on site.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="flex items-start space-x-4"
              >
                <div className="bg-white/5 p-3 rounded-xl text-yellow-500">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Operating Hours</h4>
                  <p className="text-gray-400">
                    Monday - Sunday: 8:00 AM - 5:00 PM
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-[500px] rounded-3xl overflow-hidden border border-white/10 relative"
          >
            {/* Placeholder for Google Map - using an image for visual representation in this demo */}
            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop"
              alt="Map Location"
              className="w-full h-full object-cover opacity-60"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="bg-black/80 backdrop-blur-sm px-6 py-4 rounded-2xl border border-white/20 text-center">
                <MapPin size={32} className="text-yellow-500 mx-auto mb-2" />
                <p className="text-white font-bold">
                  Great River Paradise Tours
                </p>
                <p className="text-gray-400 text-sm">Great River, Hanover</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
