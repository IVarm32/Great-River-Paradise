import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

const services = [
  {
    id: "rafting",
    title: "River Rafting",
    description:
      "Relaxing and scenic rafting experience on the beautiful Great River. Let our expert captains guide you through lush tropical landscapes.",
    image:
      "https://images.unsplash.com/photo-1530866495561-507c9faab2ed?q=80&w=800&auto=format&fit=crop",
    icon: "🌊",
  },
  {
    id: "atv",
    title: "ATV Bike Riding",
    description:
      "High-energy off-road trails through nature and mud. Feel the adrenaline rush as you conquer rugged Jamaican terrain.",
    image:
      "https://images.unsplash.com/photo-1596328546171-77e37b5e8b3d?q=80&w=800&auto=format&fit=crop",
    icon: "🏍️",
  },
  {
    id: "horseback",
    title: "Horseback Riding",
    description:
      "Guided rides through lush Jamaican landscapes and into the warm Caribbean waters. A truly unforgettable connection with nature.",
    image:
      "https://images.unsplash.com/photo-1570044380544-118698c61148?q=80&w=800&auto=format&fit=crop",
    icon: "🐎",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-yellow-500 font-semibold tracking-wider uppercase text-sm mb-2"
          >
            Our Tours
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white"
          >
            Choose Your Adventure
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative rounded-2xl overflow-hidden bg-zinc-900 border border-white/5 hover:border-yellow-500/30 transition-colors"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm w-12 h-12 rounded-full flex items-center justify-center text-2xl z-20 shadow-lg">
                  {service.icon}
                </div>
              </div>

              <div className="p-8">
                <h4 className="text-2xl font-bold text-white mb-3 group-hover:text-yellow-500 transition-colors">
                  {service.title}
                </h4>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <a
                  href={`#booking`}
                  className="inline-flex items-center space-x-2 text-emerald-500 font-semibold hover:text-emerald-400 transition-colors"
                >
                  <span>Book Now</span>
                  <ArrowRight
                    size={18}
                    className="transform group-hover:translate-x-1 transition-transform"
                  />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
