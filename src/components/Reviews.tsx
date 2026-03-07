"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

export default function Reviews() {
  const reviews = [
    {
      name: "রাফিয়া ইসলাম",
      location: "ঢাকা",
      text: "মাত্র ১৫ দিন ব্যবহারের পরেই আমি পার্থক্য বুঝতে পারছি। অনেক লোশন ব্যবহার করেছি কিন্তু এটা সত্যিই অসাধারণ।",
      rating: 5
    },
    {
      name: "তানিয়া আক্তার",
      location: "চট্টগ্রাম",
      text: "বগলের কালো দাগ নিয়ে অনেক চিন্তিত ছিলাম। Olissia black out whitening body lotion ব্যবহারে আমার সেই চিন্তা দূর হয়েছে। ধন্যবাদ!",
      rating: 5
    },
    {
      name: "নুসরাত জাহান",
      location: "সিলেট",
      text: "খুব দ্রুত ডেলিভারি পেয়েছি। প্রোডাক্টটি অরিজিনাল এবং প্যাকেজিং খুবই ভালো ছিল। হাইলি রেকমেন্ডেড!",
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-[#fff1f2]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-1 mb-4">
              {[1,2,3,4,5].map(i => (
                <Star key={i} className="w-5 h-5 text-rose-400 fill-rose-400" />
              ))}
              <span className="ml-2 font-black text-gray-900">৪.৯/৫ লাভ রেটিং</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight font-serif text-gray-900">আমাদের হ্যাপি <br/><span className="text-pink-600">কাস্টমাররা</span> যা বলছেন</h2>
          </div>
          <p className="text-gray-500 max-w-sm font-medium leading-relaxed">
            ৮৫০+ মানুষ আমাদের পণ্য ব্যবহার করে তাদের মূল্যবান মতামত শেয়ার করেছেন। আপনার উজ্জ্বলতা আমাদের সার্থকতা।
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-10 rounded-[3rem] shadow-xl shadow-pink-900/5 relative group"
            >
              <Quote className="absolute top-8 right-10 w-12 h-12 text-rose-50 group-hover:text-rose-100 transition-colors" />
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-rose-400 fill-rose-400" />
                ))}
              </div>
              <p className="text-lg text-gray-700 italic font-medium leading-relaxed mb-8 relative z-10">"{review.text}"</p>
              <div className="flex items-center gap-4 border-t border-gray-50 pt-8">
                <div className="w-12 h-12 bg-pink-50 rounded-full flex items-center justify-center font-black text-pink-700">
                  {review.name[0]}
                </div>
                <div>
                  <p className="font-black text-gray-900">{review.name}</p>
                  <p className="text-sm text-gray-500 font-bold uppercase tracking-wider">{review.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
