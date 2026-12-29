"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Truck, Clock, ArrowRight, Zap } from "lucide-react";
import { CAMPUS_LIST } from "@/lib/data";
import { useCart } from "@/context/CartContext";

export default function Hero() {
  const { selectedCampus, setSelectedCampus } = useCart();

  return (
    <section className="relative overflow-hidden bg-bgUtility pt-12 pb-20 border-b-[3px] border-white text-white">
      
      {/* Ticker Banner in Caution Yellow with crisp white borders */}
      <div className="bg-caution border-y-[3px] border-white py-2.5 overflow-hidden mb-12 shadow-[0_4px_0_#FFFFFF]">
        <div className="flex gap-8 whitespace-nowrap font-display text-xs sm:text-sm font-black uppercase tracking-wider text-black animate-marquee">
          <span>⚡ ONE BOX. ZERO STRESS.</span>
          <span>&bull;</span>
          <span>DIRECT HOSTEL GATE &amp; DESK DELIVERY</span>
          <span>&bull;</span>
          <span>CAMPUS VERIFIED MOVE-IN KITS</span>
          <span>&bull;</span>
          <span>FRESHERS BATCH 2026</span>
          <span>&bull;</span>
          <span>⚡ ONE BOX. ZERO STRESS.</span>
          <span>&bull;</span>
          <span>DIRECT HOSTEL GATE &amp; DESK DELIVERY</span>
          <span>&bull;</span>
          <span>CAMPUS VERIFIED MOVE-IN KITS</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          
          {/* Status Badge in Caution Yellow with rounded corners */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-caution text-black rounded-xl border-[3px] border-white shadow-[3px_3px_0_#FFFFFF] font-display text-xs font-black uppercase mb-6"
          >
            <Zap className="w-4 h-4 fill-black stroke-black" />
            <span>TACTICAL FRESHERS GEAR // MOVE-IN 2026</span>
          </motion.div>

          {/* Massive Chunky Inverted Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-display font-black text-white uppercase leading-[1.05] tracking-tight"
          >
            LAND IN YOUR ROOM. <br />
            <span className="bg-blaze text-white px-4 py-1 inline-block rounded-2xl border-[3px] border-white shadow-[4px_4px_0_#FFFFFF] rotate-[-1deg] mt-3">
              EVERYTHING&apos;S ALREADY THERE.
            </span>
          </motion.h1>

          {/* Subtitle in Crisp Light Body Font */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-base sm:text-lg font-body font-bold text-neutral-300 leading-relaxed max-w-2xl mx-auto"
          >
            Skip the move-in day stress and long market lines. Premium bed, bath, tech, and utility kits delivered directly to your hostel gate or desk.
          </motion.p>

          {/* Inverted Campus Selector Card: Dark Surface with 3px White Border & 6px White Shadow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 bg-cardDark border-[3px] border-white rounded-2xl shadow-[6px_6px_0_#FFFFFF] p-4 sm:p-5 max-w-xl mx-auto flex flex-col sm:flex-row items-center gap-3 text-left"
          >
            <div className="flex-1 w-full">
              <label htmlFor="hero-campus-select" className="text-[11px] font-display font-black uppercase tracking-wider block mb-1 text-neutral-300">
                SELECT YOUR CAMPUS:
              </label>
              <select
                id="hero-campus-select"
                value={selectedCampus}
                onChange={(e) => setSelectedCampus(e.target.value)}
                className="w-full bg-[#1C1C24] border-[3px] border-white rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-bold font-body text-white uppercase focus:outline-none focus:ring-2 focus:ring-caution"
              >
                {CAMPUS_LIST.map((campus) => (
                  <option key={campus} value={campus} className="bg-cardDark text-white">
                    {campus}
                  </option>
                ))}
              </select>
            </div>

            <a
              href="#pre-made-kits"
              className="w-full sm:w-auto bg-cobalt hover:bg-cobalt-dark text-white font-display text-xs font-black uppercase px-6 py-3.5 rounded-xl border-[3px] border-white shadow-[3px_3px_0_#FFFFFF] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[5px_5px_0_#FFFFFF] active:translate-x-[2px] active:translate-y-[2px] transition-all whitespace-nowrap self-end text-center"
            >
              SELECT BUNDLE
            </a>
          </motion.div>

          {/* Primary & Secondary Call to Actions */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#pre-made-kits"
              className="w-full sm:w-auto bg-blaze text-white font-display text-sm sm:text-base font-black uppercase px-8 py-4 rounded-xl border-[3px] border-white shadow-[4px_4px_0_#FFFFFF] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_#FFFFFF] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_#FFFFFF] transition-all inline-flex items-center justify-center gap-2"
            >
              <span>BROWSE MOVE-IN KITS</span>
              <ArrowRight className="w-5 h-5 stroke-[3]" />
            </a>
            
            <a
              href="#byok-section"
              className="w-full sm:w-auto bg-caution text-black font-display text-sm sm:text-base font-black uppercase px-8 py-4 rounded-xl border-[3px] border-white shadow-[4px_4px_0_#FFFFFF] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_#FFFFFF] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_#FFFFFF] transition-all"
            >
              CUSTOM BUILDER (BYOK)
            </a>
          </div>

          {/* Tactical Trust Badges */}
          <div className="mt-12 pt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-cardDark border-[3px] border-white rounded-xl p-3 shadow-[3px_3px_0_#FFFFFF] flex items-center justify-center gap-2 text-xs font-display font-black uppercase text-white">
              <Truck className="w-4 h-4 text-caution stroke-[2.5]" />
              <span>DIRECT ROOM DELIVERIES</span>
            </div>
            <div className="bg-cardDark border-[3px] border-white rounded-xl p-3 shadow-[3px_3px_0_#FFFFFF] flex items-center justify-center gap-2 text-xs font-display font-black uppercase text-white">
              <ShieldCheck className="w-4 h-4 text-blaze stroke-[2.5]" />
              <span>CAMPUS QUALITY VERIFIED</span>
            </div>
            <div className="bg-cardDark border-[3px] border-white rounded-xl p-3 shadow-[3px_3px_0_#FFFFFF] flex items-center justify-center gap-2 text-xs font-display font-black uppercase text-white">
              <Clock className="w-4 h-4 text-emerald-400 stroke-[2.5]" />
              <span>GUARANTEED ARRIVAL</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
