"use client";

import { createOrder } from "@/app/actions/order";
import * as fbpixel from "@/lib/fbpixel";
import { motion } from "framer-motion";
import { ChevronRight, CreditCard, MapPin, Package, Phone, Star, User } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";

export default function CheckoutForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const pricePerUnit = 890;
  const totalPrice = quantity * pricePerUnit;

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    formData.append("quantity", quantity.toString());
    formData.append("totalPrice", totalPrice.toString());

    try {
      const result = await createOrder(formData);
      if (result.success) {
        setSuccess(true);
        toast.success("অর্ডার সফলভাবে গ্রহণ করা হয়েছে!");
        
        // Track Purchase Event
        fbpixel.event("Purchase", {
          value: totalPrice,
          currency: "BDT",
          content_name: "Black Out Whitening Body Lotion",
          content_type: "product",
          num_items: quantity
        });
      } else {
        toast.error("কিছু সমস্যা হয়েছে, আবার চেষ্টা করুন।");
      }
    } catch (error) {
      toast.error("সার্ভার সমস্যা, পরে চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-xl mx-auto p-12 glass-card rounded-3xl text-center"
      >
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold mb-4">ধন্যবাদ!</h2>
        <p className="text-gray-600 mb-8">
          আপনার অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে। আমাদের প্রতিনিধি খুব শীঘ্রই আপনার সাথে যোগাযোগ করবেন।
        </p>
        <button 
          onClick={() => window.location.reload()}
          className="px-8 py-3 bg-pink-600 text-white rounded-xl font-bold hover:bg-pink-700 transition-colors"
        >
          আবার ফিরে যান
        </button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto grid md:grid-cols-5 gap-8">
      <div className="md:col-span-3">
        <div className="glass-card p-8 rounded-3xl">
          <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-pink-600 text-white text-sm flex items-center justify-center">১</span>
            শিপিং তথ্য প্রদান করুন
          </h3>
          
          <form action={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <User className="w-4 h-4 text-pink-600" />
                আপনার পূর্ণ নাম *
              </label>
              <input 
                name="name" 
                required 
                placeholder="নাম লিখুন"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-pink-300 outline-none focus:ring-4 focus:ring-pink-300/10 transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Phone className="w-4 h-4 text-pink-600" />
                মোবাইল নাম্বার *
              </label>
              <input 
                name="phone" 
                required 
                placeholder="017XXXXXXXX"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-pink-300 outline-none focus:ring-4 focus:ring-pink-300/10 transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-pink-600" />
                পূর্ণ ঠিকানা *
              </label>
              <textarea 
                name="address" 
                required 
                placeholder="আপনার বাসা/অফিস নম্বর, রোড, এলাকা উল্লেখ করুন"
                rows={3}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-pink-300 outline-none focus:ring-4 focus:ring-pink-300/10 transition-all"
              />
            </div>

            <div className="bg-rose-50/50 p-4 rounded-2xl flex items-center gap-3 border border-pink-100">
               <div className="p-2 bg-white rounded-lg shadow-sm">
                  <CreditCard className="w-5 h-5 text-pink-600" />
               </div>
               <div>
                  <p className="font-bold text-sm">পেমেন্ট মেথড</p>
                  <p className="text-xs text-gray-500">ক্যাশ অন ডেলিভারি (পণ্য হাতে পেয়ে টাকা দিবেন)</p>
               </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-5 bg-pink-600 text-white rounded-2xl font-bold text-xl flex items-center justify-center gap-3 hover:bg-pink-700 transition-all shadow-xl disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  অর্ডার কনফার্ম হচ্ছে...
                </>
              ) : (
                <>
                  অর্ডার কনফার্ম করুন
                  <ChevronRight className="w-6 h-6 border-2 border-white/30 rounded-full" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      <div className="md:col-span-2">
        <div className="glass-card p-8 rounded-3xl sticky top-8">
           <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Package className="w-5 h-5 text-pink-600" />
            অর্ডার সামারি
          </h3>

          <div className="space-y-4 mb-8">
             <div className="flex items-start gap-4">
                <div className="w-24 h-32 bg-gray-50 rounded-xl relative overflow-hidden border border-gray-100 shadow-sm">
                   <Image 
                     src="/images/black_out_lotion.png" 
                     alt="Product" 
                     fill 
                     className="object-contain hover:scale-110 transition-transform duration-300"
                   />
                </div>
                <div className="flex-1">
                   <p className="font-bold text-sm leading-tight mb-1">Black Out Whitening Body Lotion (120ml)</p>
                   <p className="text-pink-600 font-bold text-base">{pricePerUnit} BDT</p>
                </div>
             </div>

             <div className="flex items-center justify-between py-4 border-y border-gray-100">
                <p className="text-sm text-gray-600 font-medium">পরিমাণ</p>
                <div className="flex items-center gap-4 bg-white border border-gray-200 rounded-lg p-1">
                   <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 rounded"
                   >-</button>
                   <span className="font-bold w-4 text-center">{quantity}</span>
                   <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 rounded"
                   >+</button>
                </div>
             </div>
          </div>

          <div className="space-y-2 mb-6">
             <div className="flex justify-between text-sm">
                <span className="text-gray-600">সাবটোটাল</span>
                <span className="font-semibold">{totalPrice} BDT</span>
             </div>
             <div className="flex justify-between text-sm">
                <span className="text-gray-600">ডেলিভারি চার্জ</span>
                <span className="text-green-600 font-bold">ফ্রি (FREE)</span>
             </div>
             <div className="flex justify-between text-xl font-extrabold text-gray-900 mt-4 pt-4 border-t border-gray-200">
                <span>সর্বমোট</span>
                <span className="text-pink-600">{totalPrice} BDT</span>
             </div>
          </div>
          
          <div className="p-4 bg-rose-50 rounded-xl text-rose-800 text-xs flex gap-2">
             <Star className="w-4 h-4 flex-shrink-0 fill-rose-500" />
             অর্ডার কনফার্ম করতে কোনো অগ্রিম টাকা দেওয়ার প্রয়োজন নেই।
          </div>
        </div>
      </div>
    </div>
  );
}

function CheckCircle2(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}
