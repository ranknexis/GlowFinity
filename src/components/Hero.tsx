"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ShoppingCart, Users } from "lucide-react";
import Image from "next/image";

interface HeroProps {
  scrollToCheckout: () => void;
}

export default function Hero({ scrollToCheckout }: HeroProps) {
  return (
    <section className="relative min-h-[90vh] md:min-h-[95vh] flex items-center justify-center overflow-hidden py-12 md:py-20 bg-gradient-to-b from-rose-50/80 via-white to-transparent">
      {/* Background Decorative Elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-pink-200/20 blur-[100px] rounded-full animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-rose-200/10 blur-[120px] rounded-full" />

      <div className="container mx-auto px-4 z-10">
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          
          {/* Visual Product - First on Mobile */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative order-1 md:order-2"
          >
            <div className="relative group mx-auto max-w-[450px] md:max-w-none">
              {/* Immersive Background Glow */}
              <div className="absolute inset-0 bg-pink-400/20 blur-[80px] md:blur-[120px] rounded-full scale-110 group-hover:scale-125 transition-transform duration-1000" />
              
              {/* Floating Product Container */}
              <div className="relative z-10 bg-white/10 backdrop-blur-2xl rounded-[3.5rem] p-6 md:p-12 border border-white/40 shadow-2xl overflow-hidden">
                <motion.div
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Image 
                    src="/images/black_out_lotion.png"
                    alt="GlowFinity Product"
                    width={600}
                    height={700}
                    priority
                    className="w-full h-auto drop-shadow-[0_45px_45px_rgba(219,39,119,0.35)] group-hover:scale-105 transition-transform duration-1000"
                  />
                </motion.div>

                {/* High-Impact Trust Badges on Mobile */}
                <motion.div 
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="absolute top-6 right-6 bg-white/90 backdrop-blur-md shadow-2xl p-4 rounded-2xl flex items-center gap-3 border border-pink-100/50"
                >
                  <div className="w-8 h-8 bg-green-50 rounded-full flex items-center justify-center">
                     <CheckCircle2 className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                     <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Results</p>
                     <p className="text-[10px] font-black text-gray-900">30 Days Guaranteed</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Content Layer - Overlapping Card Style on Mobile */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="relative order-2 md:order-1 -mt-20 md:mt-0 z-20"
          >
            <div className="bg-white/70 backdrop-blur-2xl md:bg-transparent p-8 md:p-0 rounded-[3rem] border border-white md:border-none shadow-2xl shadow-pink-600/5 md:shadow-none space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-pink-600/10 rounded-full text-pink-700 font-black text-[10px] md:text-xs uppercase tracking-[0.2em] border border-pink-100">
                <span className="flex h-2 w-2 rounded-full bg-pink-600 animate-pulse" />
                Premium Skincare Treatment
              </div>
              
              <h1 className="text-5xl md:text-8xl font-black leading-[1.05] tracking-tighter text-gray-900 font-serif">
                Unlock Your <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 bg-[length:200%_auto] animate-gradient-x italic">Inner Glow</span>
              </h1>
              
              <p className="text-lg md:text-2xl text-gray-600 font-medium max-w-xl leading-relaxed">
                আপনার শরীরের জেদি কালো দাগ দূর করুন <span className="text-pink-600 font-black italic underline decoration-pink-200 underline-offset-8">প্রাকৃতিকভাবে</span>। বিশ্বস্ত ফর্মুলায় ১০০% গ্যারান্টি।
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-6 pt-4">
                <motion.button 
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={scrollToCheckout}
                  className="group relative w-full sm:w-auto px-10 py-5 bg-pink-600 text-white rounded-[2rem] font-black text-xl flex items-center justify-center gap-3 transition-all shadow-[0_25px_60px_-15px_rgba(219,39,119,0.5)] hover:shadow-pink-600/70"
                >
                  অর্ডার করুন এখনই
                  <ShoppingCart className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                </motion.button>
                
                <div className="flex items-center gap-4 px-6 py-4 bg-white/50 rounded-2xl border border-pink-50">
                   <div className="flex -space-x-3">
                      {[1,2,3].map(i => (
                        <div key={i} className="w-10 h-10 rounded-full border-4 border-white bg-pink-100 flex items-center justify-center">
                           <Users className="w-4 h-4 text-pink-400" />
                        </div>
                      ))}
                   </div>
                   <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest leading-tight">
                      <span className="text-gray-900 text-sm block">১০০০+ রিভিউ</span>
                      সন্তুষ্ট কাস্টমার
                   </p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
