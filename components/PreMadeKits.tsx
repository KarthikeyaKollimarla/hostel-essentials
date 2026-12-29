"use client";

import React, { useState } from "react";
import { PRE_MADE_KITS } from "@/lib/data";
import { KitItem } from "@/types";
import { useCart } from "@/context/CartContext";
import { Check, ChevronDown, ChevronUp, Plus, Tag, Zap } from "lucide-react";

const CLAY_BG_PALETTES = [
  { bg: "bg-caution", border: "border-black", text: "text-black", icon: "🎒" },
  { bg: "bg-cobalt", border: "border-white", text: "text-white", icon: "🛏️" },
  { bg: "bg-blaze", border: "border-white", text: "text-white", icon: "👑" },
  { bg: "bg-emerald-500", border: "border-black", text: "text-black", icon: "💻" },
  { bg: "bg-caution", border: "border-black", text: "text-black", icon: "🧼" },
  { bg: "bg-cobalt", border: "border-white", text: "text-white", icon: "🍜" },
  { bg: "bg-blaze", border: "border-white", text: "text-white", icon: "🚿" },
  { bg: "bg-emerald-500", border: "border-black", text: "text-black", icon: "🌧️" },
  { bg: "bg-caution", border: "border-black", text: "text-black", icon: "📚" },
  { bg: "bg-cobalt", border: "border-white", text: "text-white", icon: "🗑️" },
  { bg: "bg-blaze", border: "border-white", text: "text-white", icon: "🩹" },
  { bg: "bg-emerald-500", border: "border-black", text: "text-black", icon: "🧺" },
  { bg: "bg-caution", border: "border-black", text: "text-black", icon: "🔄" },
  { bg: "bg-cobalt", border: "border-white", text: "text-white", icon: "🍳" },
  { bg: "bg-blaze", border: "border-white", text: "text-white", icon: "🔒" },
];

export default function PreMadeKits() {
  const { addItem } = useCart();
  const [expandedKitId, setExpandedKitId] = useState<string | null>(null);

  const toggleSpecs = (id: string) => {
    setExpandedKitId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="pre-made-kits" className="py-20 bg-bgUtility max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 pb-6 border-b-[3px] border-white">
        <div>
          <span className="bg-caution text-black font-display text-xs font-black uppercase px-3 py-1 rounded-lg border-[2px] border-black shadow-[3px_3px_0_#FFFFFF] inline-flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 fill-black" />
            SECTION 1 // CURATED BUNDLES
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-black text-white uppercase mt-4 tracking-tight">
            PRE-MADE MOVE-IN KITS
          </h2>
          <p className="text-neutral-300 font-body font-bold text-sm sm:text-base mt-2 max-w-xl">
            15 handpicked setups packed into rugged boxes. Pick your tier, check into campus, and unpack in 5 minutes.
          </p>
        </div>

        <div className="bg-cardDark border-[3px] border-white rounded-xl p-3 shadow-[3px_3px_0_#FFFFFF] text-xs font-display font-black uppercase text-white">
          DISPLAYING: <span className="bg-caution text-black px-2 py-0.5 rounded-md border border-black ml-1">15 OFFICIAL KITS</span>
        </div>
      </div>

      {/* 15 Kits Inverted Grid with Rounded Corners */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {PRE_MADE_KITS.map((kit: KitItem, index: number) => {
          const isExpanded = expandedKitId === kit.id;
          const clayTheme = CLAY_BG_PALETTES[index % CLAY_BG_PALETTES.length];

          return (
            <div
              key={kit.id}
              className="bg-cardDark border-[3px] border-white rounded-2xl shadow-[4px_4px_0_#FFFFFF] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_#FFFFFF] transition-all flex flex-col justify-between p-6 relative group"
            >
              <div>
                {/* Category Sticker & Local Savings Pill */}
                <div className="flex items-center justify-between mb-4 gap-2">
                  <span className="bg-caution text-black font-display text-[10px] sm:text-xs font-black uppercase px-2.5 py-1 rounded-lg border-2 border-black shadow-[2px_2px_0_#FFFFFF]">
                    {kit.categoryTag}
                  </span>

                  <span className="bg-cardElevated text-white font-display text-[10px] sm:text-[11px] font-black uppercase px-2.5 py-1 rounded-lg border-2 border-white shadow-[2px_2px_0_#FFFFFF] inline-flex items-center gap-1">
                    <Tag className="w-3 h-3 text-caution" />
                    SAVES ~₹{kit.savings}
                  </span>
                </div>

                {/* 3D Clay-Style Visual Block on Solid Color Background Frame */}
                <div className={`${clayTheme.bg} border-[3px] border-white rounded-xl shadow-[3px_3px_0_#FFFFFF] p-6 mb-5 flex flex-col items-center justify-center relative overflow-hidden`}>
                  <div className="text-5xl filter drop-shadow-[0_8px_12px_rgba(0,0,0,0.4)] transform group-hover:scale-110 transition-transform duration-200">
                    {clayTheme.icon}
                  </div>
                  <div className="mt-2 text-[10px] font-display font-black tracking-wider uppercase bg-black text-white px-2 py-0.5 rounded-md border border-white">
                    3D CLAY TRAVEL GEAR
                  </div>
                </div>

                {/* Kit Name in Chunky Inverted Unbounded */}
                <h3 className="font-display font-black text-xl text-white uppercase leading-tight group-hover:text-caution transition-colors">
                  {kit.name}
                </h3>
                <p className="text-xs font-body font-semibold text-neutral-300 mt-2 line-clamp-2">
                  {kit.description}
                </p>

                {/* Price Display */}
                <div className="mt-5 flex items-baseline gap-2.5 pb-3 border-b-2 border-neutral-700">
                  <span className="text-3xl font-display font-black text-white">
                    ₹{kit.price.toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs font-display font-bold text-neutral-400 line-through">
                    ₹{(kit.price + kit.savings).toLocaleString("en-IN")}
                  </span>
                  <span className="text-[10px] font-display font-black uppercase bg-caution text-black px-2 py-0.5 rounded-md border border-black ml-auto">
                    ALL-INCL
                  </span>
                </div>

                {/* Accordion Specs Drawer */}
                <div className="mt-4">
                  <button
                    onClick={() => toggleSpecs(kit.id)}
                    className="w-full flex items-center justify-between text-xs font-display font-black uppercase text-white bg-cardElevated hover:bg-neutral-800 px-3.5 py-2.5 rounded-xl border-2 border-white transition-colors"
                  >
                    <span>KIT SPECS ({kit.specs.length} ITEMS)</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 stroke-[3]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 stroke-[3]" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="mt-2.5 space-y-2 bg-[#1C1C24] border-2 border-white rounded-xl p-3.5 text-xs font-body font-bold text-neutral-200 animate-fadeIn">
                      {kit.specs.map((spec, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-caution stroke-[3] mt-0.5 shrink-0" />
                          <span>{spec}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Add to Kit Cart CTA in Vibrant Blaze Orange */}
              <div className="mt-6">
                <button
                  onClick={() =>
                    addItem({
                      id: kit.id,
                      name: kit.name,
                      price: kit.price,
                      type: "bundle",
                    })
                  }
                  className="w-full bg-blaze hover:bg-blaze-hover text-white font-display text-xs sm:text-sm font-black uppercase py-3.5 px-4 rounded-xl border-[3px] border-white shadow-[4px_4px_0_#FFFFFF] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_#FFFFFF] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_#FFFFFF] flex items-center justify-center gap-2 transition-all"
                >
                  <Plus className="w-4 h-4 stroke-[3]" />
                  <span>ADD TO KIT CART</span>
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </section>
  );
}
