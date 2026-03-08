import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WhatsAppFab = () => {
  return (
    <motion.a
      href="https://wa.me/919999999999?text=Hi!%20I'd%20like%20to%20order%20from%20Bread%20Story"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-cta text-cta-foreground rounded-full flex items-center justify-center shadow-hero hover:scale-110 transition-transform"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: "spring" }}
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
    </motion.a>
  );
};

export default WhatsAppFab;
