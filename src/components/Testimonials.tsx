import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Jenkins",
    country: "USA",
    text: "The ATV tour was the highlight of our trip to Jamaica! The guides were hilarious, professional, and made sure everyone was safe while having the time of their lives.",
    rating: 5,
  },
  {
    id: 2,
    name: "Marcus & Elena",
    country: "Canada",
    text: "We booked the horseback riding and river rafting combo. Riding the horses into the ocean was magical, and the rafting was so peaceful. Highly recommend Great River Paradise Tours!",
    rating: 5,
  },
  {
    id: 3,
    name: "David Thompson",
    country: "UK",
    text: "Top-notch service from start to finish. The equipment is well-maintained, and the trails for the ATVs are genuinely exciting. Will definitely book again next year.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-yellow-500 font-semibold tracking-wider uppercase text-sm mb-2"
          >
            Guest Reviews
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white"
          >
            What Adventurers Say
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-zinc-900/50 border border-white/10 p-8 rounded-3xl relative"
            >
              <Quote className="absolute top-6 right-6 text-white/5 w-16 h-16" />

              <div className="flex space-x-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className="text-yellow-500 fill-yellow-500"
                  />
                ))}
              </div>

              <p className="text-gray-300 leading-relaxed mb-8 relative z-10">
                "{testimonial.text}"
              </p>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-emerald-900/50 rounded-full flex items-center justify-center text-emerald-500 font-bold text-xl border border-emerald-500/20">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-bold">{testimonial.name}</h4>
                  <p className="text-gray-500 text-sm">{testimonial.country}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
