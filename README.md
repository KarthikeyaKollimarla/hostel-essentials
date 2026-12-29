# HostelEssentials — Full Stack Web Application & Founders Dashboard

> "Your Hostel Life, Simplified."

## 🎨 Design System
- **Colors**: Deep Midnight Navy (`#0F172A`), Emerald Sage Green (`#10B981`), Soft Slate Off-White (`#F8FAFC`).
- **Strict Rule**: Zero purple or violet tones.
- Built for college freshers with clean micro-interactions, rounded-2xl cards, and fast checkout.

---

## 🚀 Features
1. **Pre-Made Curated Kits**: 15 distinct kits with collapsible specs drawers, local-store savings badges, and direct-to-cart actions.
2. **BYOK (Build Your Own Kit) Engine**:
   - 4 categories: Bedding & Comfort, Bath & Grooming, Housekeeping, Tech & Utilities.
   - Dynamic discounts:
     - 5-9 items: 5% off
     - 10-14 items: 10% off + Free Heavy-Duty Storage Tote Bag
     - 15+ items: 15% off + Free Bed Study Table
3. **Campus Selector**: Manipal University Jaipur (MUJ), SRM KTR, VIT AP, OP Jindal, and more.
4. **Checkout Engine**:
   - Student info & Move-in date picker.
   - **Roommate Split Payment Toggle**: splits 50% automatically with dual WhatsApp / payment routing.
   - **Payment Plans**: Full payment or 20% Booking Deposit (balance paid on delivery).
5. **Founders Analytics & Live Traffic Dashboard** (`/dashboard`):
   - Real-time active traffic ticker.
   - All-time visitors, GMV, and order counter.
   - Campus sales volume breakdown.
   - Live stream of order and cart events.
6. **Backend & DB**:
   - Prisma schema (`prisma/schema.prisma`) for Users, CampusLocations, Products, Kits, Orders, CartSessions.
   - Razorpay API routes & webhook handlers.

---

## 🛠️ Local Development

1. Open a terminal inside this folder:
   ```bash
   cd "C:\Users\karth\college essentials"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open in browser:
   - Storefront: [http://localhost:3000](http://localhost:3000)
   - Founders Dashboard: [http://localhost:3000/dashboard](http://localhost:3000/dashboard)

---

## ☁️ Deploying to Vercel
1. Initialize git: `git init && git add . && git commit -m "Initial commit"`
2. Push to GitHub.
3. Import project into Vercel.
4. Set environment variables (`DATABASE_URL`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`).
