export interface KitItem {
  id: string;
  name: string;
  price: number;
  savings: number;
  categoryTag: "Bestseller" | "Essentials" | "Tech" | "Value Pack";
  description: string;
  specs: string[];
  image: string;
}

export interface BYOKProduct {
  id: string;
  name: string;
  price: number;
  category: "bedding" | "bath" | "housekeeping" | "tech" | "kitchenette";
  unit: string;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  type: "bundle" | "byok";
}

export interface CheckoutDetails {
  fullName: string;
  whatsapp: string;
  email: string;
  campus: string;
  hostelRoom: string;
  moveInDate: string;
  splitPayment: boolean;
  roommateName?: string;
  roommateWhatsapp?: string;
  paymentMode: "FULL" | "DEPOSIT_20";
}
