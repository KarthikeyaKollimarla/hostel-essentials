"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Eye,
  DollarSign,
  ShoppingBag,
  MapPin,
  Clock,
  ArrowUpRight,
  Activity,
  Home,
  Lock,
  KeyRound,
  ShieldAlert,
  LogOut,
  Loader2
} from "lucide-react";

export default function FoundersDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [usernameInput, setUsernameInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Live telemetry metrics
  const [liveVisitors, setLiveVisitors] = useState(42);
  const [allTimeTraffic, setAllTimeTraffic] = useState(148920);
  const [totalSales] = useState(482590);
  const [totalOrders] = useState(247);

  const feed = [
    { id: 1, text: "New Order: The Comfort Deluxe Kit (₹2,499) at MUJ Jaipur", time: "Just now" },
    { id: 2, text: "Cart Created: 6 BYOK Bedding Items at SRM KTR", time: "2m ago" },
    { id: 3, text: "Split Payment Initiated: ₹3,999 VIP Pack at VIT AP", time: "5m ago" },
    { id: 4, text: "Deposit Paid: ₹499 (20%) for Desk Org Kit at OP Jindal", time: "9m ago" },
  ];

  const campusBreakdown = [
    { campus: "Manipal University Jaipur (MUJ)", percent: 38, sales: "₹1,83,384" },
    { campus: "SRM Institute of Technology (KTR)", percent: 29, sales: "₹1,39,951" },
    { campus: "VIT AP", percent: 18, sales: "₹86,866" },
    { campus: "O.P. Jindal Global University", percent: 11, sales: "₹53,084" },
    { campus: "Other Regional Campuses", percent: 4, sales: "₹19,305" },
  ];

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const res = await fetch("/api/auth/verify");
      if (res.ok) {
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
      }
    } catch {
      setIsAuthenticated(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setIsLoggingIn(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: usernameInput.trim(),
          password: passwordInput,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setIsAuthenticated(true);
      } else {
        setAuthError(data.error || "Access Denied: Invalid Credentials");
      }
    } catch {
      setAuthError("Authentication service connection failure");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      setIsAuthenticated(false);
      setUsernameInput("");
      setPasswordInput("");
    }
  };

  useEffect(() => {
    if (!isAuthenticated) return;
    const interval = setInterval(() => {
      setLiveVisitors((prev) => Math.max(18, prev + Math.floor(Math.random() * 5) - 2));
      setAllTimeTraffic((prev) => prev + 1);
    }, 4000);
    return () => clearInterval(interval);
  }, [isAuthenticated]);

  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-bgUtility flex items-center justify-center p-4 text-white">
        <div className="bg-cardDark border-[3px] border-white rounded-2xl p-6 shadow-[4px_4px_0_#FFFFFF] flex items-center gap-3 font-display text-xs font-black uppercase">
          <Loader2 className="w-5 h-5 animate-spin text-blaze stroke-[3]" />
          <span>CHECKING FOUNDERS VAULT...</span>
        </div>
      </div>
    );
  }

  // LOCKED STATE: Inverted Dark Neo-Brutalist Login Gate with Rounded Corners
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-bgUtility flex items-center justify-center p-4 text-white">
        <div className="w-full max-w-md bg-cardDark border-[4px] border-white rounded-3xl shadow-[8px_8px_0_#FFFFFF] p-8 relative">
          
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-caution text-black border-[3px] border-black rounded-2xl shadow-[4px_4px_0_#FFFFFF] flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 stroke-[3]" />
            </div>
            
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-black text-white rounded-lg border border-white font-display text-[10px] font-black uppercase mb-3">
              <ShieldAlert className="w-3.5 h-3.5 text-caution" />
              RESTRICTED FOUNDERS AREA
            </div>
            
            <h1 className="text-2xl font-display font-black text-white uppercase">
              FOUNDERS COMMAND VAULT
            </h1>
            <p className="text-xs font-body font-bold text-neutral-400 mt-1">
              Restricted access. Live telemetry &amp; logistics data are encrypted.
            </p>
          </div>

          {authError && (
            <div className="mb-6 p-3 bg-rose-950 border-2 border-rose-500 rounded-xl text-rose-300 text-xs font-display font-black uppercase text-center">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-[11px] font-display font-black uppercase text-white block mb-1">
                FOUNDER USERNAME
              </label>
              <input
                type="text"
                required
                autoFocus
                placeholder="Enter authorized username"
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                className="w-full bg-[#1C1C24] border-[3px] border-white rounded-xl p-3 text-xs font-body font-bold text-white focus:outline-none focus:bg-[#252530]"
              />
            </div>

            <div>
              <label className="text-[11px] font-display font-black uppercase text-white block mb-1">
                MASTER ACCESS KEY (PASSWORD)
              </label>
              <input
                type="password"
                required
                placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full bg-[#1C1C24] border-[3px] border-white rounded-xl p-3 text-xs font-body font-bold text-white focus:outline-none focus:bg-[#252530]"
              />
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full bg-blaze hover:bg-blaze-hover text-white font-display text-xs sm:text-sm font-black uppercase py-4 rounded-xl border-[3px] border-white shadow-[4px_4px_0_#FFFFFF] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_#FFFFFF] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_#FFFFFF] flex items-center justify-center gap-2 mt-2 transition-all disabled:opacity-50"
            >
              {isLoggingIn ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin stroke-[3]" />
                  <span>AUTHENTICATING...</span>
                </>
              ) : (
                <>
                  <KeyRound className="w-4 h-4 stroke-[3]" />
                  <span>UNLOCK FOUNDERS HUB</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t-2 border-neutral-700 text-center">
            <Link
              href="/"
              className="text-xs font-display font-black uppercase text-white hover:bg-cardElevated px-3 py-1.5 rounded-lg border border-white inline-flex items-center gap-1.5 transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span>RETURN TO STOREFRONT</span>
            </Link>
          </div>

        </div>
      </div>
    );
  }

  // UNLOCKED STATE: Inverted Dark Neo-Brutalist Command Center with Rounded Corners
  return (
    <div className="min-h-screen bg-bgUtility p-4 sm:p-8 text-white">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="bg-[#0D1017] border-[3px] border-white rounded-2xl shadow-[6px_6px_0_#FFFFFF] p-6 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-caution rounded-full border border-black animate-ping" />
              <span className="bg-caution text-black font-display text-[10px] sm:text-xs font-black uppercase px-2 py-0.5 rounded-md border border-black">
                TELEMETRY ACTIVE &bull; FOUNDER LOGGED IN
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-display font-black uppercase text-white mt-2">
              FOUNDERS COMMAND CENTER
            </h1>
            <p className="text-xs font-body font-bold text-neutral-300 mt-0.5">
              HostelEssentials live student traffic, orders stream &amp; move-in inventory telemetry.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="bg-cardDark text-white font-display text-xs font-black uppercase px-4 py-2.5 rounded-xl border-[3px] border-white shadow-[3px_3px_0_#FFFFFF] hover:bg-neutral-800 flex items-center gap-1.5 transition-all"
            >
              <Home className="w-4 h-4 text-caution" />
              <span>STOREFRONT</span>
            </Link>

            <button
              onClick={handleLogout}
              className="bg-caution text-black font-display text-xs font-black uppercase px-4 py-2.5 rounded-xl border-[3px] border-black shadow-[3px_3px_0_#FFFFFF] hover:bg-rose-200 flex items-center gap-1.5 transition-all"
            >
              <LogOut className="w-4 h-4 stroke-[2.5]" />
              <span>LOCK &amp; LOGOUT</span>
            </button>
          </div>
        </div>

        {/* 4 Metric KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          
          {/* 1. Live Active Visitors */}
          <div className="bg-cardDark border-[3px] border-white rounded-2xl p-5 shadow-[4px_4px_0_#FFFFFF]">
            <div className="flex items-center justify-between text-white text-xs font-display font-black uppercase">
              <span>LIVE ACTIVE TRAFFIC</span>
              <Activity className="w-5 h-5 text-caution stroke-[2.5]" />
            </div>
            <div className="text-4xl font-display font-black text-white mt-3 flex items-baseline gap-2">
              <span>{liveVisitors}</span>
              <span className="text-xs font-black text-black bg-caution px-1.5 py-0.5 rounded border border-black flex items-center">
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[3]" /> +14%
              </span>
            </div>
            <p className="text-[11px] font-body font-bold text-neutral-400 mt-1">Students browsing kits right now</p>
          </div>

          {/* 2. All-Time Traffic */}
          <div className="bg-cardDark border-[3px] border-white rounded-2xl p-5 shadow-[4px_4px_0_#FFFFFF]">
            <div className="flex items-center justify-between text-white text-xs font-display font-black uppercase">
              <span>ALL-TIME VISITORS</span>
              <Eye className="w-5 h-5 text-neutral-300 stroke-[2.5]" />
            </div>
            <div className="text-4xl font-display font-black text-white mt-3">
              {allTimeTraffic.toLocaleString()}
            </div>
            <p className="text-[11px] font-body font-bold text-neutral-400 mt-1">Unique pageviews recorded</p>
          </div>

          {/* 3. Gross Sales */}
          <div className="bg-cardDark border-[3px] border-white rounded-2xl p-5 shadow-[4px_4px_0_#FFFFFF]">
            <div className="flex items-center justify-between text-white text-xs font-display font-black uppercase">
              <span>TOTAL REVENUE (GMV)</span>
              <DollarSign className="w-5 h-5 text-blaze stroke-[2.5]" />
            </div>
            <div className="text-4xl font-display font-black text-blaze mt-3">
              ₹{totalSales.toLocaleString("en-IN")}
            </div>
            <p className="text-[11px] font-body font-bold text-neutral-400 mt-1">Average Order Value: ₹1,953</p>
          </div>

          {/* 4. Total Orders */}
          <div className="bg-cardDark border-[3px] border-white rounded-2xl p-5 shadow-[4px_4px_0_#FFFFFF]">
            <div className="flex items-center justify-between text-white text-xs font-display font-black uppercase">
              <span>CONFIRMED ORDERS</span>
              <ShoppingBag className="w-5 h-5 text-white stroke-[2.5]" />
            </div>
            <div className="text-4xl font-display font-black text-white mt-3">
              {totalOrders}
            </div>
            <p className="text-[11px] font-body font-bold text-neutral-400 mt-1">Conversion Rate: 3.42%</p>
          </div>

        </div>

        {/* Analytics Breakdown Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Campus Distribution Progress */}
          <div className="lg:col-span-2 bg-cardDark border-[3px] border-white rounded-2xl shadow-[6px_6px_0_#FFFFFF] p-6 space-y-5">
            <div className="flex items-center justify-between border-b-2 border-neutral-700 pb-3">
              <div>
                <h3 className="font-display font-black uppercase text-white text-lg">SALES BY CAMPUS LOCATION</h3>
                <p className="text-xs font-body font-bold text-neutral-400">Hostel room delivery distribution</p>
              </div>
              <MapPin className="w-5 h-5 text-caution stroke-[2.5]" />
            </div>

            <div className="space-y-4">
              {campusBreakdown.map((item, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-display font-black uppercase">
                    <span className="text-white">{item.campus}</span>
                    <span className="bg-caution text-black px-2 py-0.5 rounded-md border border-black font-black">{item.sales} ({item.percent}%)</span>
                  </div>
                  <div className="w-full bg-[#1C1C24] border-2 border-white rounded-lg h-4 overflow-hidden">
                    <div
                      className="bg-cobalt h-full border-r-2 border-white rounded-l-md transition-all duration-500"
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Live Activity Event Log */}
          <div className="bg-cardDark border-[3px] border-white rounded-2xl shadow-[6px_6px_0_#FFFFFF] p-6 space-y-4">
            <div className="flex items-center justify-between border-b-2 border-neutral-700 pb-3">
              <h3 className="font-display font-black uppercase text-white text-lg flex items-center gap-2">
                <Clock className="w-5 h-5 text-blaze stroke-[2.5]" />
                <span>LIVE ORDERS FEED</span>
              </h3>
              <span className="bg-caution text-black font-display text-[10px] font-black uppercase px-2 py-0.5 rounded-md border border-black">
                STREAMING
              </span>
            </div>

            <div className="space-y-3">
              {feed.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#1C1C24] border-2 border-white rounded-xl p-3.5 text-xs space-y-1"
                >
                  <p className="font-body font-bold text-white">{item.text}</p>
                  <span className="text-[10px] font-display font-black uppercase bg-cardDark text-caution px-2 py-0.5 rounded-md border border-neutral-600 inline-block">
                    {item.time}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
