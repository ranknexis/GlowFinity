"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

interface ResultsSectionProps {
  scrollToCheckout: () => void;
}

export default function ResultsSection({ scrollToCheckout }: ResultsSectionProps) {
  return (
    <section className="py-24 bg-[#fff1f2]/20 relative overflow-hidden">
      {/* Abstract background shape */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-pink-100/30 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-24">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-pink-600/10 rounded-full text-pink-700 font-black text-[10px] uppercase tracking-[0.2em]">
              Deep Targeted Action
            </div>
            <h2 className="text-4xl md:text-6xl font-black leading-tight text-gray-900 font-serif">
              শরীরের প্রতিটি <span className="text-pink-600">স্পর্শকাতর স্থানের</span> জন্য কার্যকর সমাধান
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed font-medium">
              আমাদের উন্নত ফর্মুলা চোখের নিচে, ঘাড়, কনুই এবং বগলের জেদি কালো দাগ দূর করতে ১০০% প্রাকৃতিক উপাদান ব্যবহার করে। হাজার হাজার সন্তুষ্ট কাস্টমার এখন অনেক বেশি আত্মবিশ্বাসী।
            </p>
            
            <div className="grid grid-cols-2 gap-4">
               {[
                 { label: "Under Eyes", area: "চোখের নিচে" },
                 { label: "Elbows", area: "কনুইয়ের দাগ" },
                 { label: "Armpits", area: "বগলের কালো দাগ" },
                 { label: "Neck", area: "ঘাড়ের কালো দাগ" }
               ].map((item) => (
                 <div key={item.label} className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-pink-100 shadow-sm">
                    <div className="w-2 h-2 rounded-full bg-pink-600" />
                    <span className="font-bold text-gray-900">{item.area}</span>
                 </div>
               ))}
            </div>

            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToCheckout}
              className="px-8 py-4 bg-white border-2 border-pink-600 text-pink-600 rounded-2xl font-black text-lg hover:bg-pink-600 hover:text-white transition-all shadow-xl shadow-pink-600/5 group"
            >
              বিস্তারিত জানতে নিচে দেখুন
              <ChevronDown className="inline-block ml-2 group-hover:translate-y-1 transition-transform" />
            </motion.button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 relative group"
          >
            <div className="absolute -inset-4 bg-pink-600/5 blur-2xl rounded-[3rem] group-hover:bg-pink-600/10 transition-colors" />
            <div className="relative bg-white p-4 rounded-[4rem] shadow-2xl border border-pink-100/50">
              <Image 
                src="/images/Banner-2.png"
                alt="Product Results Visualization"
                width={800}
                height={800}
                className="w-full h-auto rounded-[3.5rem] shadow-inner"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
