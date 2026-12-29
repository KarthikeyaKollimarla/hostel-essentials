"use client";

import React, { useState } from "react";
import { BYOK_CATALOG } from "@/lib/data";
import { BYOKProduct } from "@/types";
import { useCart } from "@/context/CartContext";
import { Plus, Check, Gift, Layers } from "lucide-react";

type CategoryTab = "bedding" | "bath" | "housekeeping" | "tech" | "kitchenette";

export default function BYOKBuilder() {
  const [activeTab, setActiveTab] = useState<CategoryTab>("bedding");
  const { addItem, items, byokItemCount, freeGifts } = useCart();

  const tabs: { key: CategoryTab; label: string; icon: string }[] = [
    { key: "bedding", label: "Bedding & Comfort", icon: "🛏️" },
    { key: "bath", label: "Bath & Grooming", icon: "🚿" },
    { key: "housekeeping", label: "Housekeeping & Washroom", icon: "🧹" },
    { key: "tech", label: "Tech & Utilities", icon: "🔌" },
    { key: "kitchenette", label: "Pantry, Kitchen & Weather", icon: "🍳" },
  ];

  const filteredProducts = BYOK_CATALOG.filter((p) => p.category === activeTab);

  return (
    <section id="byok-section" className="py-20 bg-bgUtility border-y-[3px] border-white text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="bg-caution text-black font-display text-xs font-black uppercase px-3 py-1 rounded-lg border-2 border-black shadow-[3px_3px_0_#FFFFFF] inline-flex items-center gap-1.5">
            <Layers className="w-4 h-4" />
            SECTION 2 // TACTICAL BYOK ENGINE
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-black text-white uppercase mt-4 tracking-tight">
            CUSTOM KIT BUILDER (BYOK)
          </h2>
          <p className="text-neutral-300 font-body font-bold text-sm sm:text-base mt-2">
            Pick only what you need at wholesale campus rates. Unlock progressive tiered discounts and free equipment gifts automatically.
          </p>
        </div>

        {/* Dynamic Discount & Free Gift Progress Bar (Inverted Rounded Card) */}
        <div className="bg-cardDark border-[3px] border-white rounded-2xl shadow-[6px_6px_0_#FFFFFF] p-6 mb-12 max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b-2 border-neutral-700">
            <div>
              <span className="text-[11px] font-display font-black uppercase tracking-wider text-neutral-400">
                TOTAL BYOK ITEMS SELECTED:
              </span>
              <div className="text-3xl font-display font-black text-white mt-1">
                {byokItemCount} <span className="text-sm font-bold text-neutral-300">ITEMS IN KIT</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`text-xs font-display font-black uppercase px-3 py-2 rounded-xl border-[2px] transition-all ${
                  byokItemCount >= 5
                    ? "bg-caution text-black border-black shadow-[3px_3px_0_#FFFFFF]"
                    : "bg-[#1C1C24] text-neutral-500 border-neutral-700 opacity-60"
                }`}
              >
                5-9 ITEMS &rarr; 5% OFF
              </span>
              <span
                className={`text-xs font-display font-black uppercase px-3 py-2 rounded-xl border-[2px] transition-all ${
                  byokItemCount >= 10
                    ? "bg-caution text-black border-black shadow-[3px_3px_0_#FFFFFF]"
                    : "bg-[#1C1C24] text-neutral-500 border-neutral-700 opacity-60"
                }`}
              >
                10-14 ITEMS &rarr; 10% OFF + TOTE BAG
              </span>
              <span
                className={`text-xs font-display font-black uppercase px-3 py-2 rounded-xl border-[2px] transition-all ${
                  byokItemCount >= 15
                    ? "bg-blaze text-white border-white shadow-[3px_3px_0_#FFFFFF]"
                    : "bg-[#1C1C24] text-neutral-500 border-neutral-700 opacity-60"
                }`}
              >
                15+ ITEMS &rarr; 15% OFF + FREE STUDY TABLE
              </span>
            </div>
          </div>

          {/* Active Free Gifts Announcement */}
          {freeGifts.length > 0 && (
            <div className="mt-4 flex items-center gap-2 text-xs font-display font-black uppercase text-black bg-caution p-3 rounded-xl border-2 border-black animate-fadeIn">
              <Gift className="w-5 h-5 text-black" />
              <span>UNLOCKED FREE GIFTS: {freeGifts.join(" &bull; ")}</span>
            </div>
          )}
        </div>

        {/* 5 Filter Tabs with Rounded Corners */}
        <div className="flex items-center justify-start lg:justify-center gap-3 overflow-x-auto pb-4 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-4 sm:px-5 py-3 font-display font-black text-xs sm:text-sm uppercase whitespace-nowrap rounded-xl border-[3px] border-white transition-all ${
                activeTab === tab.key
                  ? "bg-cobalt text-white shadow-[4px_4px_0_#FFFFFF] translate-x-[-2px] translate-y-[-2px]"
                  : "bg-cardDark text-white shadow-[3px_3px_0_#FFFFFF] hover:bg-neutral-800"
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* BYOK Products Inverted Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {filteredProducts.map((product: BYOKProduct) => {
            const inCartCount = items.find((i) => i.id === product.id)?.quantity || 0;

            return (
              <div
                key={product.id}
                className="bg-cardDark border-[3px] border-white rounded-2xl shadow-[4px_4px_0_#FFFFFF] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_#FFFFFF] transition-all p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="bg-[#1C1C24] border-2 border-white rounded-xl p-4 mb-3 text-center flex flex-col items-center justify-center">
                    <span className="text-4xl filter drop-shadow-[0_4px_8px_rgba(255,255,255,0.1)]">
                      {product.category === "bedding"
                        ? "🛏️"
                        : product.category === "bath"
                        ? "🚿"
                        : product.category === "housekeeping"
                        ? "🧹"
                        : product.category === "tech"
                        ? "🔌"
                        : "🍳"}
                    </span>
                    <span className="text-[10px] font-display font-black uppercase text-neutral-400 mt-2">
                      {product.unit}
                    </span>
                  </div>

                  <h4 className="font-display font-black text-sm text-white uppercase leading-tight min-h-[36px]">
                    {product.name}
                  </h4>
                  
                  <div className="text-2xl font-display font-black text-white mt-3">
                    ₹{product.price}
                  </div>
                </div>

                <div className="mt-5">
                  <button
                    onClick={() =>
                      addItem({
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        type: "byok",
                      })
                    }
                    className={`w-full py-3 px-3 rounded-xl border-[3px] border-white font-display text-xs font-black uppercase flex items-center justify-center gap-1.5 transition-all ${
                      inCartCount > 0
                        ? "bg-caution text-black border-black shadow-[2px_2px_0_#FFFFFF] hover:bg-caution-dark"
                        : "bg-blaze hover:bg-blaze-hover text-white shadow-[4px_4px_0_#FFFFFF] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[5px_5px_0_#FFFFFF] active:translate-x-[2px] active:translate-y-[2px]"
                    }`}
                  >
                    {inCartCount > 0 ? (
                      <>
                        <Check className="w-4 h-4 stroke-[3]" />
                        <span>ADDED ({inCartCount}) &bull; +1</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 stroke-[3]" />
                        <span>ADD ITEM</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
