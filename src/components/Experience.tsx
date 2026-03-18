import { motion } from "motion/react";
import { ShieldCheck, Users, Map, Clock, Star } from "lucide-react";

const features = [
  {
    icon: <ShieldCheck size={32} />,
    title: "Certified Local Guides",
    description:
      "Our experienced Jamaican guides ensure your safety while sharing local history and culture.",
  },
  {
    icon: <Star size={32} />,
    title: "Safe & Maintained Equipment",
    description:
      "Top-tier ATVs, well-cared-for horses, and secure rafts for a worry-free adventure.",
  },
  {
    icon: <Map size={32} />,
    title: "Authentic Jamaican Experience",
    description:
      "Go beyond the resorts and experience the real, untouched beauty of the island.",
  },
  {
    icon: <Users size={32} />,
    title: "Perfect for Everyone",
    description:
      "Whether you are a couple, a large group, or a solo traveler, we tailor the experience to you.",
  },
  {
    icon: <Clock size={32} />,
    title: "Easy Booking Process",
    description:
      "Reserve your spot online in minutes with our seamless booking system.",
  },
];

export default function Experience() {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full bg-emerald-900/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-96 h-96 rounded-full bg-yellow-900/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 relative">
              <img
                src="https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?q=80&w=800&auto=format&fit=crop"
                alt="Jamaican Guide"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center text-black font-bold text-xl">
                      5+
                    </div>
                    <div>
                      <p className="text-white font-bold text-lg">
                        Years of Excellence
                      </p>
                      <p className="text-gray-300 text-sm">
                        Creating unforgettable memories
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content Side */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-yellow-500 font-semibold tracking-wider uppercase text-sm mb-2"
            >
              The Great River Paradise Difference
            </motion.h2>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-white mb-10"
            >
              Why Choose Great River Paradise Tours?
            </motion.h3>

            <div className="space-y-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="flex items-start space-x-5"
                >
                  <div className="flex-shrink-0 w-14 h-14 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-emerald-500">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-gray-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
