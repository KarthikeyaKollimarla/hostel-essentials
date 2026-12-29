"use client";

import React from "react";
import { X, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Gift } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartSidebar() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeItem,
    subtotal,
    byokDiscountAmount,
    freeGifts,
    finalTotal,
    setIsCheckoutOpen,
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-bgUtility border-l-[3px] border-white shadow-[-8px_0_0_#FFFFFF] flex flex-col justify-between text-white">
          
          {/* Header in Deep Cobalt Blue with Rounded Elements */}
          <div className="p-6 border-b-[3px] border-white flex items-center justify-between bg-cobalt text-white">
            <div>
              <span className="bg-caution text-black text-[10px] font-display font-black uppercase px-2 py-0.5 rounded-md border border-black mb-1 inline-block">
                TACTICAL GEAR TRAY
              </span>
              <h2 className="text-xl font-display font-black uppercase text-white">
                YOUR MOVE-IN KIT
              </h2>
              <p className="text-xs font-body font-bold text-white/80 mt-0.5">
                {items.length} UNIQUE ITEM{items.length === 1 ? "" : "S"} LOADED
              </p>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 bg-cardDark text-white rounded-xl border-[2px] border-white shadow-[2px_2px_0_#FFFFFF] hover:bg-caution hover:text-black transition-all"
              aria-label="Close cart"
            >
              <X className="w-5 h-5 stroke-[3]" />
            </button>
          </div>

          {/* Cart Item List */}
          <div className="p-6 overflow-y-auto flex-1 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-20 bg-cardDark border-[3px] border-white rounded-2xl p-8 shadow-[4px_4px_0_#FFFFFF]">
                <p className="font-display font-black text-lg text-white uppercase">YOUR KIT IS EMPTY</p>
                <p className="text-xs font-body font-bold text-neutral-400 mt-2">
                  Pick a pre-made curated bundle or customize with BYOK items.
                </p>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="p-4 bg-cardDark border-[3px] border-white rounded-xl shadow-[3px_3px_0_#FFFFFF] flex items-center justify-between gap-3"
                >
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-display font-black uppercase px-2 py-0.5 bg-caution text-black rounded-md border border-black">
                      {item.type === "bundle" ? "BUNDLE KIT" : "CUSTOM BYOK"}
                    </span>
                    <h4 className="font-display font-black text-xs text-white uppercase truncate mt-2">
                      {item.name}
                    </h4>
                    <div className="text-xs font-display font-bold text-neutral-300 mt-1">
                      ₹{item.price} EACH
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center border-[2px] border-white rounded-lg bg-[#1C1C24]">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1.5 hover:bg-neutral-800 text-white"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5 stroke-[3]" />
                      </button>
                      <span className="px-2.5 text-xs font-display font-black text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1.5 hover:bg-neutral-800 text-white"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5 stroke-[3]" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-1.5 bg-cardDark hover:bg-rose-900 text-white rounded-lg border-[2px] border-white"
                      aria-label="Delete item"
                    >
                      <Trash2 className="w-4 h-4 stroke-[2.5]" />
                    </button>
                  </div>
                </div>
              ))
            )}

            {/* Unlocked Free Gifts Display in Caution Yellow */}
            {freeGifts.length > 0 && (
              <div className="bg-caution text-black border-[3px] border-black rounded-xl p-4 shadow-[4px_4px_0_#FFFFFF] space-y-2">
                <div className="flex items-center gap-2 font-display text-xs font-black uppercase">
                  <Gift className="w-5 h-5 text-black" />
                  <span>UNLOCKED FREE REWARDS!</span>
                </div>
                {freeGifts.map((gift, i) => (
                  <p key={i} className="text-xs font-body font-black pl-6">
                    &bull; {gift} (₹0.00 FREE)
                  </p>
                ))}
              </div>
            )}
          </div>

          {/* Cart Footer */}
          {items.length > 0 && (
            <div className="p-6 border-t-[3px] border-white bg-cardDark space-y-4">
              <div className="space-y-2 text-xs font-display font-black uppercase">
                <div className="flex justify-between text-neutral-300">
                  <span>SUBTOTAL:</span>
                  <span className="text-white">₹{subtotal.toLocaleString("en-IN")}</span>
                </div>

                {byokDiscountAmount > 0 && (
                  <div className="flex justify-between bg-caution p-2 rounded-lg border border-black text-black">
                    <span>BYOK BUNDLE DISCOUNT:</span>
                    <span>-₹{byokDiscountAmount.toLocaleString("en-IN")}</span>
                  </div>
                )}

                <div className="flex justify-between text-neutral-300">
                  <span>CAMPUS ROOM DELIVERY:</span>
                  <span className="bg-emerald-400 text-black px-2 py-0.5 rounded-md border border-black">FREE</span>
                </div>

                <div className="flex justify-between text-base font-black text-white pt-3 border-t-2 border-neutral-700">
                  <span>ESTIMATED TOTAL:</span>
                  <span className="text-2xl text-blaze">
                    ₹{finalTotal.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              {/* Checkout CTA in Blaze Orange with White Shadow */}
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  setIsCheckoutOpen(true);
                }}
                className="w-full bg-blaze hover:bg-blaze-hover text-white font-display text-sm font-black uppercase py-4 px-4 rounded-xl border-[3px] border-white shadow-[4px_4px_0_#FFFFFF] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_#FFFFFF] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_#FFFFFF] flex items-center justify-center gap-2 transition-all"
              >
                <span>PROCEED TO EXPRESS CHECKOUT</span>
                <ArrowRight className="w-5 h-5 stroke-[3]" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] font-display font-black uppercase text-neutral-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400 stroke-[2.5]" />
                <span>100% CAMPUS ARRIVAL GUARANTEE</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
