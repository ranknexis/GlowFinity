"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { useState } from "react";

export default function FAQ() {
  const [active, setActive] = useState<number | null>(0);

  const faqs = [
    {
      q: "এটি কি সব ধরণের ত্বকের জন্য কার্যকর?",
      a: "হ্যাঁ, Olissia black out whitening body lotion সব ধরণের ত্বকের জন্য উপযুক্ত এবং ১০০% প্রাকৃতিক উপাদান দিয়ে তৈরি।"
    },
    {
      q: "কতদিন ব্যবহারে ফলাফল পাওয়া যাবে?",
      a: "নিয়মিত ব্যবহারে ৭-১০ দিনের মধ্যে পরিবর্তন লক্ষ্য করবেন এবং ৩০ দিনের মধ্যে কাঙ্ক্ষিত ফলাফল পাওয়া সম্ভব।"
    },
    {
      q: "ব্যবহারের কোনো পার্শ্বপ্রতিক্রিয়া আছে কি?",
      a: "না, এটি সম্পূর্ণ প্রাকৃতিক এবং এতে কোনো পারদ বা ক্ষতিকারক কেমিক্যাল নেই, তাই কোনো পার্শ্বপ্রতিক্রিয়া হওয়ার ভয় নেই।"
    },
    {
      q: "কিভাবে এটি ব্যবহার করতে হবে?",
      a: "গোসলের পর বা রাতে ঘুমানোর আগে শরীরের কালো দাগের জায়গায় পরিমিত লোশন নিয়ে আলতোভাবে ম্যাসাজ করুন।"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-50 text-pink-600 font-black text-xs uppercase tracking-widest mb-4">
            <HelpCircle className="w-4 h-4" />
            সাধারণ জিজ্ঞাসিত প্রশ্নাবলী
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight font-serif text-gray-900">আপনার আরও কিছু <br/><span className="text-pink-600">জানার আছে কি?</span></h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-pink-100 rounded-[2rem] overflow-hidden bg-rose-50/20">
              <button
                onClick={() => setActive(active === idx ? null : idx)}
                className="w-full p-8 flex items-center justify-between text-left hover:bg-white transition-all"
              >
                <span className="text-lg md:text-xl font-black text-gray-900 pr-8">{faq.q}</span>
                <ChevronDown className={`w-6 h-6 text-pink-600 transition-transform duration-500 ${active === idx ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {active === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-8 pb-8 text-gray-600 font-medium leading-relaxed text-lg pt-2">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
