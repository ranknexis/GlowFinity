"use client";

import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";

interface StickyCTAProps {
  scrollToCheckout: () => void;
}

export default function StickyCTA({ scrollToCheckout }: StickyCTAProps) {
  return (
    <motion.div 
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="md:hidden fixed bottom-6 left-6 right-6 z-50"
    >
      <button 
        onClick={scrollToCheckout}
        className="w-full py-5 bg-pink-600 text-white rounded-2xl font-bold shadow-2xl flex items-center justify-center gap-3 border-2 border-white/20"
      >
        অর্ডার করুন এখনই
        <ShoppingCart className="w-6 h-6" />
      </button>
    </motion.div>
  );
}
