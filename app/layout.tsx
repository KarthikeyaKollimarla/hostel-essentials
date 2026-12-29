import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
  title: {
    default: "HostelEssentials",
    template: "%s | HostelEssentials",
  },
  description: "One Box. Zero Stress. Inverted Gen Z move-in logistics for campus freshers.",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <head>
        <link rel="icon" href="/logo.png" />
      </head>
      <body className="bg-bgUtility text-white min-h-screen selection:bg-caution selection:text-black">
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
