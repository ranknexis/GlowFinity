"use client";

import { motion } from "framer-motion";
import { Award, Heart, ShieldCheck } from "lucide-react";

export default function TrustSection() {
  const trustItems = [
    {
      icon: Award,
      title: "১০০% অরিজিনাল পণ্য",
      desc: "আমরা সরাসরি থাইল্যান্ড থেকে আমদানিকৃত ১০০% আসল পণ্য সরবরাহ করি।",
      color: "blue"
    },
    {
      icon: ShieldCheck,
      title: "নিরাপদ উপাদান",
      desc: "এতে কোনো ক্ষতিকারক কেমিক্যাল বা পারদ নেই, যা আপনার ত্বকের জন্য সম্পূর্ণ নিরাপদ।",
      color: "green"
    },
    {
      icon: Heart,
      title: "সন্তুষ্টির গ্যারান্টি",
      desc: "আমাদের পণ্যে আপনি সন্তুষ্ট না হলে ৩০ দিনের মধ্যে মানিব্যাক গ্যারান্টি পাবেন।",
      color: "pink"
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-4 font-serif">আমাদের ওপর কেন বিশ্বাস করবেন?</h2>
          <p className="text-gray-500 font-bold uppercase tracking-widest text-sm">আমাদের ব্র্যান্ড মানেই গুণগত মান ও নিরাপত্তা</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {trustItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 rounded-[2.5rem] bg-rose-50/30 border border-gray-100 hover:bg-white hover:shadow-2xl hover:border-pink-100 transition-all text-center group"
            >
              <div className={`w-20 h-20 bg-white rounded-3xl shadow-lg flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform`}>
                <item.icon className="w-10 h-10 text-pink-600" />
              </div>
              <h3 className="text-2xl font-black mb-4 group-hover:text-pink-600 transition-colors">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed font-medium">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
