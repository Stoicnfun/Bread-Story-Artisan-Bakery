import { motion } from "framer-motion";
import { MapPin, Clock, Star, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bakery.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <img
        src={heroBg}
        alt="Bread Story bakery display with fresh pastries"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="hero-overlay absolute inset-0" />

      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <p className="font-body text-golden uppercase tracking-[0.3em] text-sm mb-4">
            Est. 2016 · Hadapsar, Pune
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground mb-6 leading-tight">
            Bread Story
          </h1>
          <p className="font-body text-lg md:text-xl text-primary-foreground/80 mb-4 max-w-xl mx-auto">
            Artisan bakery crafting fresh breads, cakes & pastries with love — trusted by 1,575+ happy customers
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-8 text-primary-foreground/70 text-sm">
            <span className="flex items-center gap-1.5">
              <Star className="w-4 h-4 text-golden fill-golden" />
              <strong className="text-primary-foreground">4.2</strong> Rating
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              Open until 9:30 PM
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4" />
              Magarpatta City
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-cta text-cta-foreground hover:bg-cta/90 font-body text-base px-8 py-6 shadow-hero"
              onClick={() => window.open("https://wa.me/919999999999?text=Hi!%20I'd%20like%20to%20order%20from%20Bread%20Story", "_blank")}
            >
              <Phone className="w-5 h-5 mr-2" />
              Order on WhatsApp
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-body text-base px-8 py-6"
              onClick={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })}
            >
              View Our Menu
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-6 h-10 border-2 border-primary-foreground/40 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary-foreground/60 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
