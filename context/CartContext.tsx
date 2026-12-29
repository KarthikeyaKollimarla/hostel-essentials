"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { CartItem } from "@/types";

interface CartContextType {
  items: CartItem[];
  addItem: (item: { id: string; name: string; price: number; type: "bundle" | "byok" }) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  selectedCampus: string;
  setSelectedCampus: (campus: string) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  subtotal: number;
  byokItemCount: number;
  byokDiscountPercent: number;
  byokDiscountAmount: number;
  freeGifts: string[];
  finalTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [selectedCampus, setSelectedCampus] = useState<string>("Manipal University Jaipur (MUJ)");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Load cart from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("hostelessentials_cart");
      if (saved) setItems(JSON.parse(saved));
    } catch (e) {
      console.error(e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("hostelessentials_cart", JSON.stringify(items));
    } catch (e) {
      console.error(e);
    }
  }, [items]);

  const addItem = (item: { id: string; name: string; price: number; type: "bundle" | "byok" }) => {
    setItems((prev) => {
      const exists = prev.find((i) => i.id === item.id);
      if (exists) {
        return prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => {
          if (i.id === id) {
            const newQ = i.quantity + delta;
            return newQ > 0 ? { ...i, quantity: newQ } : null;
          }
          return i;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const clearCart = () => setItems([]);

  // BYOK Dynamic Discount Logic
  const byokItems = items.filter((i) => i.type === "byok");
  const byokItemCount = byokItems.reduce((acc, curr) => acc + curr.quantity, 0);
  const byokSubtotal = byokItems.reduce((acc, curr) => acc + curr.price * curr.quantity, 0);
  const bundleSubtotal = items
    .filter((i) => i.type === "bundle")
    .reduce((acc, curr) => acc + curr.price * curr.quantity, 0);

  const subtotal = byokSubtotal + bundleSubtotal;

  let byokDiscountPercent = 0;
  const freeGifts: string[] = [];

  if (byokItemCount >= 15) {
    byokDiscountPercent = 15;
    freeGifts.push("Free Heavy-Duty Storage Tote Bag", "Free Foldable Bed Study Table");
  } else if (byokItemCount >= 10) {
    byokDiscountPercent = 10;
    freeGifts.push("Free Heavy-Duty Storage Tote Bag");
  } else if (byokItemCount >= 5) {
    byokDiscountPercent = 5;
  }

  const byokDiscountAmount = Math.round((byokSubtotal * byokDiscountPercent) / 100);
  const finalTotal = Math.max(0, subtotal - byokDiscountAmount);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        selectedCampus,
        setSelectedCampus,
        isCartOpen,
        setIsCartOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        subtotal,
        byokItemCount,
        byokDiscountPercent,
        byokDiscountAmount,
        freeGifts,
        finalTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
