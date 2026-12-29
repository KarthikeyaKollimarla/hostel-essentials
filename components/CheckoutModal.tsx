"use client";

import React, { useState } from "react";
import { X, Users, CreditCard, CheckCircle2, Zap } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { CAMPUS_LIST } from "@/lib/data";

export default function CheckoutModal() {
  const { isCheckoutOpen, setIsCheckoutOpen, finalTotal, selectedCampus, clearCart } = useCart();

  const [fullName, setFullName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [campus, setCampus] = useState(selectedCampus);
  const [hostelRoom, setHostelRoom] = useState("");
  const [moveInDate, setMoveInDate] = useState("2026-08-01");

  // Optional Feature: Roommate Split Payment
  const [splitPayment, setSplitPayment] = useState(false);
  const [roommateName, setRoommateName] = useState("");
  const [roommateWhatsapp, setRoommateWhatsapp] = useState("");

  // Payment Option: Full or 20% Deposit
  const [paymentMode, setPaymentMode] = useState<"FULL" | "DEPOSIT_20">("FULL");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  if (!isCheckoutOpen) return null;

  // Split calculation
  const splitAmountPerPerson = Math.round(finalTotal / 2);
  const depositAmount = Math.round(finalTotal * 0.2);
  const balanceOnDelivery = finalTotal - depositAmount;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/checkout/razorpay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: paymentMode === "FULL" ? finalTotal : depositAmount,
          currency: "INR",
          customer: { fullName, whatsapp, email, campus, hostelRoom, moveInDate },
          split: splitPayment ? { roommateName, roommateWhatsapp, splitAmountPerPerson } : null,
          paymentMode,
        }),
      });

      const data = await response.json();
      console.log("Order initiated: ", data);

      setTimeout(() => {
        setIsSubmitting(false);
        setOrderSuccess(true);
        clearCart();
      }, 1000);
    } catch (err) {
      console.error(err);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-cardDark border-[4px] border-white rounded-3xl shadow-[10px_10px_0_#FFFFFF] max-w-2xl w-full p-6 sm:p-8 relative text-white">
        
        {/* Close Button with Rounded Corners */}
        <button
          onClick={() => setIsCheckoutOpen(false)}
          className="absolute right-5 top-5 p-2 bg-caution text-black rounded-xl border-[3px] border-black shadow-[3px_3px_0_#FFFFFF] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all"
          aria-label="Close checkout"
        >
          <X className="w-5 h-5 stroke-[3]" />
        </button>

        {orderSuccess ? (
          <div className="text-center py-10 space-y-5">
            <div className="w-20 h-20 bg-caution text-black border-[3px] border-black rounded-2xl shadow-[4px_4px_0_#FFFFFF] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-12 h-12 stroke-[3]" />
            </div>
            <h3 className="text-3xl font-display font-black uppercase text-white">
              MOVE-IN ORDER LOCKED!
            </h3>
            <p className="text-sm font-body font-bold text-neutral-300 max-w-md mx-auto">
              Instant WhatsApp confirmation &amp; real-time tracking dispatched to{" "}
              <span className="bg-caution text-black px-2 py-0.5 rounded-md border border-black font-black">{whatsapp || "your phone"}</span>. Your kit will be waiting at {campus} on {moveInDate}.
            </p>
            <button
              onClick={() => {
                setOrderSuccess(false);
                setIsCheckoutOpen(false);
              }}
              className="bg-cobalt text-white font-display text-xs font-black uppercase px-8 py-3.5 rounded-xl border-[3px] border-white shadow-[4px_4px_0_#FFFFFF] hover:bg-cobalt-dark transition-all"
            >
              RETURN TO HOME
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-6 pb-4 border-b-2 border-neutral-700">
              <span className="bg-caution text-black font-display text-[10px] sm:text-xs font-black uppercase px-3 py-1 rounded-lg border-2 border-black inline-flex items-center gap-1.5 shadow-[2px_2px_0_#FFFFFF]">
                <Zap className="w-3.5 h-3.5 fill-black" />
                EXPRESS MOVE-IN CHECKOUT
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-black uppercase text-white mt-2">
                ROOM DELIVERY DETAILS
              </h2>
              <p className="text-xs font-body font-bold text-neutral-400 mt-0.5">
                Guaranteed arrival before you step into your hostel room.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* 1. Student Info */}
              <div className="space-y-3">
                <h4 className="text-xs font-display font-black uppercase text-neutral-400 tracking-wider">
                  1. STUDENT CONTACT INFO
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-display font-black uppercase text-white block mb-1">
                      FULL NAME *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Aryan Sharma"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-[#1C1C24] border-[3px] border-white rounded-xl p-3 text-xs font-body font-bold text-white focus:outline-none focus:bg-[#252530]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-display font-black uppercase text-white block mb-1">
                      WHATSAPP NUMBER (UPDATES) *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      className="w-full bg-[#1C1C24] border-[3px] border-white rounded-xl p-3 text-xs font-body font-bold text-white focus:outline-none focus:bg-[#252530]"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[11px] font-display font-black uppercase text-white block mb-1">
                    STUDENT EMAIL *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="aryan.student@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#1C1C24] border-[3px] border-white rounded-xl p-3 text-xs font-body font-bold text-white focus:outline-none focus:bg-[#252530]"
                  />
                </div>
              </div>

              {/* 2. Delivery Specs */}
              <div className="space-y-3 pt-4 border-t-2 border-neutral-700">
                <h4 className="text-xs font-display font-black uppercase text-neutral-400 tracking-wider">
                  2. CAMPUS DESTINATION &amp; MOVE-IN DATE
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-display font-black uppercase text-white block mb-1">
                      CAMPUS *
                    </label>
                    <select
                      value={campus}
                      onChange={(e) => setCampus(e.target.value)}
                      className="w-full bg-[#1C1C24] border-[3px] border-white rounded-xl p-3 text-xs font-display font-black uppercase text-white focus:outline-none focus:bg-[#252530] cursor-pointer"
                    >
                      {CAMPUS_LIST.map((c) => (
                        <option key={c} value={c} className="bg-cardDark text-white">
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] font-display font-black uppercase text-white block mb-1">
                      HOSTEL BLOCK / ROOM NO. *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Block B, Room 304"
                      value={hostelRoom}
                      onChange={(e) => setHostelRoom(e.target.value)}
                      className="w-full bg-[#1C1C24] border-[3px] border-white rounded-xl p-3 text-xs font-body font-bold text-white focus:outline-none focus:bg-[#252530]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-display font-black uppercase text-white block mb-1">
                    MOVE-IN ARRIVAL DATE *
                  </label>
                  <input
                    type="date"
                    required
                    value={moveInDate}
                    onChange={(e) => setMoveInDate(e.target.value)}
                    className="w-full bg-[#1C1C24] border-[3px] border-white rounded-xl p-3 text-xs font-display font-black uppercase text-white focus:outline-none focus:bg-[#252530]"
                  />
                </div>
              </div>

              {/* 3. OPTIONAL FEATURE - Roommate Split Payment Toggle */}
              <div className="bg-caution text-black border-[3px] border-black rounded-2xl p-4 shadow-[4px_4px_0_#FFFFFF] space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-black stroke-[2.5]" />
                    <div>
                      <div className="text-xs font-display font-black uppercase text-black">
                        ROOMMATE SPLIT PAYMENT
                      </div>
                      <div className="text-[11px] font-body font-bold text-neutral-800">
                        Sharing a room? Automatically split 50% with your roommate.
                      </div>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={splitPayment}
                    onChange={(e) => setSplitPayment(e.target.checked)}
                    className="w-5 h-5 accent-black border-2 border-black cursor-pointer"
                  />
                </div>

                {splitPayment && (
                  <div className="pt-3 border-t-2 border-black space-y-3 animate-fadeIn">
                    <div className="bg-white border-2 border-black rounded-xl p-3 text-xs font-display font-black uppercase flex justify-between text-black">
                      <span>EACH PERSON PAYS (50%):</span>
                      <span className="text-blaze text-sm">₹{splitAmountPerPerson.toLocaleString("en-IN")}</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] font-display font-black uppercase text-black block mb-1">
                          ROOMMATE NAME
                        </label>
                        <input
                          type="text"
                          required={splitPayment}
                          placeholder="e.g. Rohan Varma"
                          value={roommateName}
                          onChange={(e) => setRoommateName(e.target.value)}
                          className="w-full bg-white border-2 border-black rounded-lg p-2.5 text-xs font-body font-bold text-black focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-display font-black uppercase text-black block mb-1">
                          ROOMMATE WHATSAPP
                        </label>
                        <input
                          type="tel"
                          required={splitPayment}
                          placeholder="+91 91234 56789"
                          value={roommateWhatsapp}
                          onChange={(e) => setRoommateWhatsapp(e.target.value)}
                          className="w-full bg-white border-2 border-black rounded-lg p-2.5 text-xs font-body font-bold text-black focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* 4. Payment Plan Selection */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-display font-black uppercase text-neutral-400 tracking-wider">
                  4. SELECT PAYMENT PLAN
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Option A: 100% Full */}
                  <label
                    className={`border-[3px] rounded-2xl p-4 cursor-pointer flex flex-col justify-between transition-all ${
                      paymentMode === "FULL"
                        ? "bg-caution text-black border-black shadow-[4px_4px_0_#FFFFFF]"
                        : "bg-[#1C1C24] text-white border-white shadow-[2px_2px_0_#FFFFFF]"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-display font-black uppercase">
                        OPTION A: FULL PAY
                      </span>
                      <input
                        type="radio"
                        name="paymentMode"
                        checked={paymentMode === "FULL"}
                        onChange={() => setPaymentMode("FULL")}
                        className="accent-black w-4 h-4 cursor-pointer"
                      />
                    </div>
                    <div className="text-2xl font-display font-black">
                      ₹{finalTotal.toLocaleString("en-IN")}
                    </div>
                    <span className="text-[11px] font-body font-bold opacity-80 mt-1">
                      Pay now via UPI / Card / Netbanking
                    </span>
                  </label>

                  {/* Option B: 20% Deposit */}
                  <label
                    className={`border-[3px] rounded-2xl p-4 cursor-pointer flex flex-col justify-between transition-all ${
                      paymentMode === "DEPOSIT_20"
                        ? "bg-caution text-black border-black shadow-[4px_4px_0_#FFFFFF]"
                        : "bg-[#1C1C24] text-white border-white shadow-[2px_2px_0_#FFFFFF]"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-display font-black uppercase">
                        OPTION B: 20% DEPOSIT
                      </span>
                      <input
                        type="radio"
                        name="paymentMode"
                        checked={paymentMode === "DEPOSIT_20"}
                        onChange={() => setPaymentMode("DEPOSIT_20")}
                        className="accent-black w-4 h-4 cursor-pointer"
                      />
                    </div>
                    <div className="text-2xl font-display font-black text-blaze">
                      ₹{depositAmount.toLocaleString("en-IN")} <span className="text-xs font-bold text-inherit">NOW</span>
                    </div>
                    <span className="text-[11px] font-body font-bold opacity-80 mt-1">
                      Pay remaining ₹{balanceOnDelivery.toLocaleString("en-IN")} on room delivery
                    </span>
                  </label>

                </div>
              </div>

              {/* Submit CTA in Blaze Orange with Rounded Corners */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blaze hover:bg-blaze-hover text-white font-display text-sm sm:text-base font-black uppercase py-4 px-4 rounded-2xl border-[3px] border-white shadow-[4px_4px_0_#FFFFFF] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_#FFFFFF] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_#FFFFFF] flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>LOCKING MOVE-IN SLOTS...</span>
                ) : (
                  <>
                    <CreditCard className="w-5 h-5 stroke-[2.5]" />
                    <span>
                      CONFIRM ORDER &bull;{" "}
                      {paymentMode === "FULL"
                        ? `PAY ₹${finalTotal.toLocaleString("en-IN")}`
                        : `PAY DEPOSIT ₹${depositAmount.toLocaleString("en-IN")}`}
                    </span>
                  </>
                )}
              </button>

            </form>
          </div>
        )}

      </div>
    </div>
  );
}
