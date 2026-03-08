import { MapPin, Phone, Clock } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-warm-brown py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-primary-foreground/80">
          <div>
            <h3 className="font-display text-2xl font-bold text-primary-foreground mb-3">Bread Story</h3>
            <p className="font-body text-sm leading-relaxed">
              Artisan bakery serving Pune since 2016. Fresh breads, cakes, pastries & desserts baked daily with love.
            </p>
          </div>
          <div>
            <h4 className="font-display font-semibold text-primary-foreground mb-3">Quick Links</h4>
            <div className="flex flex-col gap-2 font-body text-sm">
              <a href="#menu" className="hover:text-golden transition-colors">Our Menu</a>
              <a href="#about" className="hover:text-golden transition-colors">About Us</a>
              <a href="#contact" className="hover:text-golden transition-colors">Contact</a>
            </div>
          </div>
          <div>
            <h4 className="font-display font-semibold text-primary-foreground mb-3">Visit Us</h4>
            <div className="space-y-2 font-body text-sm">
              <p className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 shrink-0" />Shop No 20, Destination Center, Magarpatta City, Hadapsar, Pune</p>
              <p className="flex items-center gap-2"><Clock className="w-4 h-4 shrink-0" />Open daily until 9:30 PM</p>
              <p className="flex items-center gap-2"><Phone className="w-4 h-4 shrink-0" />WhatsApp for orders</p>
            </div>
          </div>
        </div>
        <div className="border-t border-primary-foreground/10 mt-8 pt-6 text-center">
          <p className="text-primary-foreground/50 font-body text-sm">
            © {new Date().getFullYear()} Bread Story. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
