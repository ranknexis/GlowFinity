"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function Benefits() {
  const benefitList = [
    { title: "অয়েল কন্ট্রোল", desc: "ত্বকের অতিরিক্ত তেল নিয়ন্ত্রণ করে উজ্জ্বলতা বাড়ায়।" },
    { title: "কালো দাগ দূর করে", desc: "ঘাড়, বগল এবং কনুইয়ের জেদি কালো দাগ দূর করতে কার্যকর।" },
    { title: "মসৃণ ত্বক", desc: "ত্বককে করে তোলে রেশমের মতো নরম এবং আকর্ষণীয়।" },
    { title: "পার্শ্বপ্রতিক্রিয়ামুক্ত", desc: "প্রাকৃতিক উপাদান দিয়ে তৈরি বিধায় কোনো রিস্ক নেই।" },
    { title: "দ্রুত ফলাফল", desc: "ব্যবহারের প্রথম সপ্তাহ থেকেই পরিবর্তন লক্ষ্য করবেন।" },
    { title: "ময়েশ্চারাইজার", desc: "ত্বকের গভীর থেকে পুষ্টি যুগিয়ে আর্দ্রতা বজায় রাখে।" }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">কেন GlowFinity ব্যবহার করবেন?</h2>
          <div className="h-2 w-24 bg-pink-600 mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefitList.map((benefit, idx) => (
            <motion.div 
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              initial={{ opacity: 0, y: 30 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              key={idx}
              className="p-8 rounded-3xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:shadow-2xl hover:border-pink-200 transition-all group relative overflow-hidden"
            >
              <div className="w-14 h-14 bg-pink-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-pink-600 group-hover:scale-110 transition-all duration-300">
                <CheckCircle2 className="w-7 h-7 text-pink-600 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-pink-600 transition-colors">{benefit.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
