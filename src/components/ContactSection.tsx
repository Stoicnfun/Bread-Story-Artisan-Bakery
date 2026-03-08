import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-xl overflow-hidden shadow-card aspect-[4/3]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.8!2d73.926!3d18.505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sMagarpatta%20City!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              title="Bread Story location on Google Maps"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <p className="text-primary uppercase tracking-[0.25em] text-sm font-body mb-2">Find Us</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-8">
              Visit Our Bakery
            </h2>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground">Address</h3>
                  <p className="text-muted-foreground font-body text-sm">
                    Shop No 20, Destination Center,<br />
                    Magarpatta City, DC Road,<br />
                    Hadapsar, Pune - 411028
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground">Hours</h3>
                  <p className="text-muted-foreground font-body text-sm">
                    Open Daily until 9:30 PM
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground">Contact</h3>
                  <p className="text-muted-foreground font-body text-sm">
                    WhatsApp us for quick orders & enquiries
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <Button
                size="lg"
                className="bg-cta text-cta-foreground hover:bg-cta/90 font-body"
                onClick={() => window.open("https://wa.me/919999999999?text=Hi!%20I'd%20like%20to%20order%20from%20Bread%20Story", "_blank")}
              >
                <Phone className="w-4 h-4 mr-2" />
                WhatsApp Order
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="font-body"
                onClick={() => window.open("https://maps.google.com/?q=Magarpatta+City+Destination+Center+Pune", "_blank")}
              >
                <Navigation className="w-4 h-4 mr-2" />
                Get Directions
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
