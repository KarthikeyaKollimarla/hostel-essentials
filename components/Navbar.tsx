"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, MapPin, BarChart3, ChevronDown } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { CAMPUS_LIST } from "@/lib/data";

export default function Navbar() {
  const { items, setIsCartOpen, selectedCampus, setSelectedCampus } = useCart();
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 bg-[#0D1017] text-white border-b-[3px] border-white shadow-[0_4px_0_#FFFFFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        
        {/* Brand Logo & Inverted Rounded Tagline Badge */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="bg-white p-1.5 sm:p-2 rounded-xl border-[3px] border-white shadow-[3px_3px_0_#FFFFFF] group-hover:translate-x-[-1px] group-hover:translate-y-[-1px] group-hover:shadow-[5px_5px_0_#FFFFFF] transition-all">
            <Image
              src="/logo.png"
              alt="HostelEssentials Logo"
              width={160}
              height={42}
              priority
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </div>
          <div className="hidden sm:inline-block">
            <span className="bg-caution text-black font-display text-[10px] sm:text-xs font-black uppercase px-2.5 py-1 rounded-lg border-2 border-black shadow-[2px_2px_0_#FFFFFF]">
              ONE BOX. ZERO STRESS.
            </span>
          </div>
        </Link>

        {/* Navigation Items (Inverted with Rounded Corners) */}
        <nav className="hidden md:flex items-center gap-4 text-xs font-display font-black uppercase">
          <a
            href="#pre-made-kits"
            className="bg-cardDark text-white px-3.5 py-2 rounded-xl border-[3px] border-white shadow-[3px_3px_0_#FFFFFF] hover:bg-neutral-800 hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[5px_5px_0_#FFFFFF] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_#FFFFFF] transition-all"
          >
            Pre-Made Kits
          </a>
          <a
            href="#byok-section"
            className="bg-caution text-black px-3.5 py-2 rounded-xl border-[3px] border-black shadow-[3px_3px_0_#FFFFFF] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[5px_5px_0_#FFFFFF] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_#FFFFFF] transition-all"
          >
            BYOK Builder
          </a>
          
          {/* Campus Selector Dropdown */}
          <div className="relative flex items-center bg-cardDark text-white border-[3px] border-white rounded-xl shadow-[3px_3px_0_#FFFFFF] px-3 py-1.5">
            <MapPin className="w-3.5 h-3.5 text-caution mr-1.5 shrink-0 stroke-[2.5]" />
            <select
              value={selectedCampus}
              onChange={(e) => setSelectedCampus(e.target.value)}
              aria-label="Campus Selector"
              className="bg-transparent text-xs font-bold font-body pr-4 focus:outline-none cursor-pointer appearance-none uppercase text-white"
            >
              {CAMPUS_LIST.map((campus) => (
                <option key={campus} value={campus} className="bg-cardDark text-white font-semibold">
                  {campus}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-white pointer-events-none stroke-[2.5]" />
          </div>

          {/* Founders Hub */}
          <Link
            href="/dashboard"
            className="bg-cobalt text-white hover:bg-cobalt-dark px-3 py-2 rounded-xl border-[3px] border-white shadow-[3px_3px_0_#FFFFFF] flex items-center gap-1.5 transition-all"
          >
            <BarChart3 className="w-3.5 h-3.5 text-caution" />
            <span>Founders</span>
          </Link>
        </nav>

        {/* Cart Button: Vibrant Blaze Orange with 3px White Border & 4px Solid White Shadow */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2 bg-blaze text-white font-display text-xs sm:text-sm font-black uppercase px-4 sm:px-5 py-2.5 rounded-xl border-[3px] border-white shadow-[4px_4px_0_#FFFFFF] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_#FFFFFF] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_#FFFFFF] transition-all"
            aria-label="View Cart"
          >
            <ShoppingBag className="w-4 h-4 stroke-[2.5]" />
            <span>KIT CART</span>
            {totalQuantity > 0 && (
              <span className="bg-caution text-black font-black text-xs px-2 py-0.5 rounded-md border-2 border-black ml-1">
                {totalQuantity}
              </span>
            )}
          </button>
        </div>

      </div>
    </header>
  );
}
