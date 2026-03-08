import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-md shadow-warm" : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-4 flex items-center justify-between h-16 md:h-20">
        <a href="#" className={`font-display text-xl md:text-2xl font-bold transition-colors ${scrolled ? "text-foreground" : "text-primary-foreground"}`}>
          Bread Story
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className={`font-body text-sm font-medium transition-colors hover:text-primary ${
                scrolled ? "text-foreground" : "text-primary-foreground/80"
              }`}
            >
              {l.label}
            </a>
          ))}
          <Button
            size="sm"
            className="bg-cta text-cta-foreground hover:bg-cta/90 font-body"
            onClick={() => window.open("https://wa.me/919999999999?text=Hi!%20I'd%20like%20to%20order%20from%20Bread%20Story", "_blank")}
          >
            <Phone className="w-4 h-4 mr-1.5" />
            Order Now
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className={`md:hidden p-2 ${scrolled ? "text-foreground" : "text-primary-foreground"}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-t border-border overflow-hidden"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {navLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-body text-foreground font-medium py-2"
                >
                  {l.label}
                </a>
              ))}
              <Button
                className="bg-cta text-cta-foreground hover:bg-cta/90 font-body w-full"
                onClick={() => window.open("https://wa.me/919999999999?text=Hi!%20I'd%20like%20to%20order%20from%20Bread%20Story", "_blank")}
              >
                <Phone className="w-4 h-4 mr-1.5" />
                Order Now
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
