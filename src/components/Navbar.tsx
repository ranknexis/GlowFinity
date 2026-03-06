"use client";

interface NavbarProps {
  scrollToCheckout: () => void;
}

export default function Navbar({ scrollToCheckout }: NavbarProps) {
  return (
    <nav className="absolute top-0 left-0 right-0 z-50 py-6">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center">
             <span className="text-white font-serif text-xl">G</span>
          </div>
          <span className="text-2xl font-serif font-black tracking-tighter text-gray-900">GlowFinity</span>
        </div>
        <button 
          onClick={scrollToCheckout}
          className="hidden md:block px-6 py-2.5 bg-white/80 backdrop-blur-md border border-pink-100 rounded-xl font-bold text-sm text-pink-700 hover:bg-pink-50 transition-all"
        >
          অর্ডার করুন
        </button>
      </div>
    </nav>
  );
}
