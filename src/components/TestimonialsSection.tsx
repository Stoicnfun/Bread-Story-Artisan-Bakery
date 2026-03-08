import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya S.",
    text: "The Chocolate Truffle Cake from Bread Story is simply divine! Best bakery in Hadapsar, hands down.",
    rating: 5,
  },
  {
    name: "Rahul M.",
    text: "Their whole wheat bread is so fresh and soft. We order every week — it's become a family staple!",
    rating: 5,
  },
  {
    name: "Anita K.",
    text: "Ordered a custom birthday cake and it was beyond expectations. Great taste and beautiful decoration.",
    rating: 4,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 lg:py-28 section-warm">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-primary uppercase tracking-[0.25em] text-sm font-body mb-2">Testimonials</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            What Our Customers Say
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-card rounded-xl p-6 shadow-card relative"
            >
              <Quote className="w-8 h-8 text-primary/20 absolute top-4 right-4" />
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star
                    key={s}
                    className={`w-4 h-4 ${s < t.rating ? "text-golden fill-golden" : "text-muted"}`}
                  />
                ))}
              </div>
              <p className="text-foreground font-body leading-relaxed mb-4">"{t.text}"</p>
              <p className="text-primary font-body font-semibold text-sm">{t.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
