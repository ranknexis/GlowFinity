"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function BrandBanner() {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative rounded-[3rem] overflow-hidden shadow-2xl border border-pink-100 group"
        >
          <Image 
            src="/images/Banner-1.png"
            alt="Premium Quality Olissia Product"
            width={1920}
            height={800}
            className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-[2s]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500/5 to-transparent pointer-events-none" />
        </motion.div>
      </div>
    </section>
  );
}
