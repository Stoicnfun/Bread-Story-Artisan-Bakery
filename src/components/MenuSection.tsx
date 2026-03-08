import { motion } from "framer-motion";
import { Star } from "lucide-react";
import chocolateTruffle from "@/assets/chocolate-truffle.jpg";
import wheatBread from "@/assets/wheat-bread.jpg";
import irishCoffee from "@/assets/irish-coffee-cake.jpg";
import blueberryMuffin from "@/assets/blueberry-muffin.jpg";
import butterscotchCake from "@/assets/butterscotch-cake.jpg";

const menuItems = [
  { name: "Chocolate Truffle Pastry", price: "₹215", image: chocolateTruffle, tag: "Bestseller", rating: 4.0 },
  { name: "Whole Wheat Bread", price: "₹130", image: wheatBread, tag: "Healthy", rating: 4.0, size: "400g" },
  { name: "Irish Coffee Cake", price: "₹590", image: irishCoffee, tag: "Premium", rating: 4.0, size: "500g" },
  { name: "Blueberry Muffin", price: "₹120", image: blueberryMuffin, tag: "Must Try", rating: 4.5 },
  { name: "Butterscotch Cake", price: "₹450", image: butterscotchCake, tag: "Popular", rating: 4.2 },
  { name: "Pineapple Cake", price: "₹400", image: chocolateTruffle, tag: "Classic", rating: 4.0 },
];

const MenuSection = () => {
  return (
    <section id="menu" className="py-20 lg:py-28 section-warm">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-primary uppercase tracking-[0.25em] text-sm font-body mb-2">Freshly Baked</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Our Signature Menu
          </h2>
          <p className="mt-3 text-muted-foreground max-w-md mx-auto font-body">
            Handcrafted daily with premium ingredients and a whole lot of love
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {menuItems.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-card rounded-xl overflow-hidden shadow-card hover:shadow-hero transition-shadow duration-300"
            >
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-body font-semibold px-3 py-1 rounded-full">
                  {item.tag}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-card-foreground leading-tight">
                    {item.name}
                  </h3>
                  <span className="text-primary font-body font-bold text-lg whitespace-nowrap">{item.price}</span>
                </div>
                {item.size && <p className="text-muted-foreground text-sm mt-1">{item.size}</p>}
                <div className="flex items-center gap-1 mt-2">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      className={`w-3.5 h-3.5 ${s < Math.floor(item.rating) ? "text-golden fill-golden" : "text-muted"}`}
                    />
                  ))}
                  <span className="text-muted-foreground text-xs ml-1">{item.rating}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
