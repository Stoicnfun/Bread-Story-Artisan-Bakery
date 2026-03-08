import { motion } from "framer-motion";
import { Award, Clock, Heart, Truck } from "lucide-react";

const features = [
  { icon: Award, title: "10+ Years", desc: "Trusted bakery since 2016" },
  { icon: Heart, title: "1,575+ Reviews", desc: "Loved by Pune locals" },
  { icon: Clock, title: "Fresh Daily", desc: "Baked fresh every morning" },
  { icon: Truck, title: "Home Delivery", desc: "Straight to your door" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-primary uppercase tracking-[0.25em] text-sm font-body mb-2">Our Story</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              Baked with Passion,<br />Served with Love
            </h2>
            <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto leading-relaxed">
              Since 2016, Bread Story has been the heart of Magarpatta City's bakery scene. 
              From our signature Chocolate Truffle Cake to our wholesome Whole Wheat Bread, 
              every item is crafted with the finest ingredients and a dedication to quality 
              that's earned us a 4.2-star rating from over 1,575 happy customers.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-xl p-6 shadow-card text-center"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <f.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-bold text-foreground text-lg">{f.title}</h3>
                <p className="text-muted-foreground text-sm font-body mt-1">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
