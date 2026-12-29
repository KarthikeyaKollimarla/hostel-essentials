import Image from "next/image";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PreMadeKits from "@/components/PreMadeKits";
import BYOKBuilder from "@/components/BYOKBuilder";
import CartSidebar from "@/components/CartSidebar";
import CheckoutModal from "@/components/CheckoutModal";

export default function Home() {
  return (
    <main className="min-h-screen bg-bgUtility text-white">
      <Navbar />
      <Hero />
      <PreMadeKits />
      <BYOKBuilder />
      <CartSidebar />
      <CheckoutModal />

      {/* Inverted Neo-Brutalist Footer with Rounded Corners */}
      <footer className="bg-[#0D1017] border-t-[3px] border-white text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-xl border-2 border-white shadow-[3px_3px_0_#FFFFFF]">
              <Image
                src="/logo.png"
                alt="HostelEssentials Logo"
                width={140}
                height={36}
                className="h-8 w-auto object-contain"
              />
            </div>
            <div>
              <span className="font-display font-black text-xs uppercase bg-caution text-black px-2.5 py-0.5 rounded-lg border border-black shadow-[1px_1px_0_#FFFFFF]">
                ONE BOX. ZERO STRESS.
              </span>
              <p className="font-body text-xs font-bold text-neutral-400 mt-1">
                Direct Room Delivery for Indian Campuses. Fall 2026 Batch.
              </p>
            </div>
          </div>

          <div className="flex gap-4 font-display text-xs font-black uppercase">
            <a href="#pre-made-kits" className="bg-cardDark text-white px-3.5 py-2 rounded-xl border-2 border-white shadow-[2px_2px_0_#FFFFFF] hover:bg-neutral-800 transition-all">
              Bundles
            </a>
            <a href="#byok-section" className="bg-cardDark text-white px-3.5 py-2 rounded-xl border-2 border-white shadow-[2px_2px_0_#FFFFFF] hover:bg-neutral-800 transition-all">
              BYOK
            </a>
            <a href="/dashboard" className="bg-caution text-black px-3.5 py-2 rounded-xl border-2 border-black shadow-[2px_2px_0_#FFFFFF] hover:bg-white transition-all">
              Founders Hub
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
