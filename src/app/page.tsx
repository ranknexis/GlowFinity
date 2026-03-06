"use client";

import Benefits from "@/components/Benefits";
import BrandBanner from "@/components/BrandBanner";
import CheckoutForm from "@/components/CheckoutForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import ResultsSection from "@/components/ResultsSection";
import Reviews from "@/components/Reviews";
import StickyCTA from "@/components/StickyCTA";
import TrustSection from "@/components/TrustSection";

export default function Home() {
  const scrollToCheckout = () => {
    document.getElementById("checkout")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-[#fff1f2]/30 selection:bg-pink-100">
      <Navbar scrollToCheckout={scrollToCheckout} />
      
      <Hero scrollToCheckout={scrollToCheckout} />
      
      <BrandBanner />

      <Benefits />

      <TrustSection />

      <ResultsSection scrollToCheckout={scrollToCheckout} />
      
      <Reviews />
      
      <FAQ />

      {/* Checkout Section */}
      <section id="checkout" className="py-24 bg-[#fff1f2]/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6">অর্ডার করতে নিচের ফর্মটি পূরণ করুন</h2>
            <div className="h-2 w-24 bg-pink-600 mx-auto rounded-full mb-6" />
            <p className="text-gray-600 max-w-2xl mx-auto italic">
              "আমরা বিশ্বাস করি আপনার সৌন্দর্য আপনার আত্মবিশ্বাস বাড়াবে। সারা বাংলাদেশে ২৪-৪৮ ঘণ্টার মধ্যে হোম ডেলিভারি।"
            </p>
          </div>
          
          <CheckoutForm />
        </div>
      </section>

      <Footer />

      <StickyCTA scrollToCheckout={scrollToCheckout} />
    </main>
  );
}
