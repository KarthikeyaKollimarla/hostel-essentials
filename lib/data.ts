import { KitItem, BYOKProduct } from "@/types";

export const CAMPUS_LIST = [
  "Manipal University Jaipur (MUJ)",
  "SRM Institute of Technology (KTR)",
  "VIT AP",
  "O.P. Jindal Global University",
  "Other"
];

export const PRE_MADE_KITS: KitItem[] = [
  {
    id: "kit-1",
    name: "1. The Fresh Move-in Starter Kit",
    price: 1499,
    savings: 500,
    categoryTag: "Essentials",
    description: "The baseline move-in pack for zero stress on day one.",
    specs: [
      "1x Single Bedsheet + Pillow Cover",
      "1x Fiber Pillow",
      "1x Bath Towel (Cotton)",
      "1x Toothbrush + Toothpaste Pack",
      "1x Bath Soap + Soap Box",
      "1x Detergent Powder (1kg)",
      "1x Clothes Hangers (Pack of 12)",
      "1x Heavy-Duty Brass Lock",
      "1x Surge-Protected Extension Board (4 Socket)",
      "1x Foldable Bed Study Table"
    ],
    image: "🛏️"
  },
  {
    id: "kit-2",
    name: "2. The Comfort Deluxe Kit (Bestseller)",
    price: 2499,
    savings: 750,
    categoryTag: "Bestseller",
    description: "Our #1 requested kit featuring hotel-grade bedding and heavy utilities.",
    specs: [
      "2x Single Bedsheets + Pillow Covers",
      "1x Fiber Pillow",
      "1x AC Blanket (Microfiber Fleece)",
      "1x Bath Towel + 1x Hand Towel",
      "1x Basic Toiletries Pack (Toothbrush, Paste, Soap, Soap Box, Handwash)",
      "1x Foldable Laundry Bag",
      "1x Clothes Hangers (Pack of 12)",
      "1x Plastic Dustbin + Garbage Bags (Pack of 30)",
      "1x Extension Board (4 Socket)",
      "1x Adjustable LED Table Lamp",
      "1x Heavy-Duty Lock",
      "1x Foldable Bed Study Table"
    ],
    image: "⭐"
  },
  {
    id: "kit-3",
    name: "3. The Executive VIP All-in-One Pack",
    price: 3999,
    savings: 1200,
    categoryTag: "Value Pack",
    description: "The complete room setup. Walk into your room with your suitcase only.",
    specs: [
      "Bedding: 2x Bedsheets + Pillow Covers, 1x Pillow, 1x AC Blanket",
      "Bath & Care: Bath Towel, Hand Towel, Bathroom Slippers, Complete Toiletry Set, Toiletry Bag",
      "Cleaning & Sanitation: Floor Wiper, Bathroom Cleaner, Toilet Brush + Holder, Laundry Bag, Detergent, 12 Hangers, Dustbin + Bags",
      "Tech & Desk: Extension Board, LED Table Lamp, Charging Cable (Type-C/Lightning), Foldable Bed Study Table",
      "Kitchenette & Utility: Electric Kettle (0.5L-1L), Water Bottle, Mug, Plate, Bowl, Spoon, Knife Set, First Aid Kit, Raincoat & Umbrella Set"
    ],
    image: "👑"
  },
  {
    id: "kit-4",
    name: "4. The Night-Owl Study & Tech Pack",
    price: 1699,
    savings: 550,
    categoryTag: "Tech",
    description: "Engineered for exam weeks, late night projects, and clean cable setups.",
    specs: [
      "1x Surge-Protected Extension Board (4 Socket)",
      "1x Adjustable LED Table Lamp",
      "1x Foldable Bed Study Table",
      "1x Braided Type-C Charging Cable",
      "1x Braided Lightning Charging Cable",
      "1x Power Bank (10,000 mAh)",
      "1x LED Flashlight/Torch"
    ],
    image: "💻"
  },
  {
    id: "kit-5",
    name: "5. The Deep-Clean Washroom & Housekeeping Kit",
    price: 899,
    savings: 300,
    categoryTag: "Essentials",
    description: "Keep your attached or common washroom hygienic from Day 1.",
    specs: [
      "1x Floor/Tile Wiper",
      "1x Bathroom Cleaner Liquid (500ml)",
      "1x Toilet Brush + Holder",
      "1x Foldable Laundry Bag",
      "1x Detergent Powder (1kg)",
      "1x Clothes Washing Brush",
      "1x Clothes Hangers (Pack of 12)",
      "1x Over-the-Door Cliff Hanger",
      "2x Microfiber Cleaning Cloths",
      "1x Room Freshener Spray / Block"
    ],
    image: "🧼"
  },
  {
    id: "kit-6",
    name: "6. The Midnight Pantry & Kettle Pack",
    price: 1199,
    savings: 400,
    categoryTag: "Value Pack",
    description: "Your 2:00 AM survival pack for Maggie, coffee, and quick snacks.",
    specs: [
      "1x Hostel-Compliant Electric Kettle (0.5L - 1L)",
      "2x Coffee/Tea Mugs",
      "1x Stainless Steel Water Bottle",
      "1x Plate, Bowl, Spoon & Knife Set",
      "1x Coffee & Tea Sachets Pack (Assorted)",
      "1x Dishwash Liquid Bottle + Scrubber"
    ],
    image: "🍜"
  },
  {
    id: "kit-7",
    name: "7. The Bathroom & Personal Grooming Caddy",
    price: 849,
    savings: 350,
    categoryTag: "Essentials",
    description: "Durable waterproof caddy ready for the shower corridor run.",
    specs: [
      "1x Bath Towel (Cotton)",
      "1x Hand Towel",
      "1x Pair of Bathroom Slippers (Rubber)",
      "1x Portable Toiletry Caddy/Bag",
      "1x Soap Box + Bath Soap",
      "1x Toothbrush + Toothpaste Set",
      "1x Mouthwash Bottle",
      "1x Handwash Liquid Dispenser",
      "1x Nail Cutter"
    ],
    image: "🚿"
  },
  {
    id: "kit-8",
    name: "8. The Monsoon & All-Weather Care Kit",
    price: 699,
    savings: 300,
    categoryTag: "Essentials",
    description: "Fight dampness, room odor, and sudden campus storms.",
    specs: [
      "1x Compact Windproof Umbrella",
      "1x Full Raincoat",
      "1x Waterproof Shoe Protection Bags (Pair)",
      "1x Quick-Dry Hand Towel",
      "1x Desiccant Pack / Anti-Fungal Room Freshener"
    ],
    image: "🌧️"
  },
  {
    id: "kit-9",
    name: "9. The Desk Organization Kit",
    price: 1099,
    savings: 450,
    categoryTag: "Value Pack",
    description: "Maximize small hostel room desk spaces and bed study sessions.",
    specs: [
      "1x Foldable Bed Study Table (With Cup/Tablet Slot)",
      "1x Adjustable LED Table Lamp",
      "1x Stainless Steel Water Bottle",
      "1x Leak-Proof Lunch Box",
      "1x Basic Stationery Pack (Pens, Sticky Notes, Notebook, Scissors, Stapler)"
    ],
    image: "📚"
  },
  {
    id: "kit-10",
    name: "10. The Room Sanitation & Waste Management Kit",
    price: 649,
    savings: 250,
    categoryTag: "Essentials",
    description: "Keep pests away and maintain clean room quarters.",
    specs: [
      "1x Plastic Dustbin",
      "1x Garbage Bags Pack (30 Bags)",
      "1x Floor Wiper",
      "1x Dishwash Liquid Bottle",
      "1x Scrubber Pack",
      "2x Microfiber Cleaning Cloths",
      "1x Handwash Liquid Bottle",
      "1x Room Freshener Spray"
    ],
    image: "🗑️"
  },
  {
    id: "kit-11",
    name: "11. The Emergency First Aid & Care Caddy",
    price: 449,
    savings: 200,
    categoryTag: "Essentials",
    description: "Instant medical response before visiting the campus health center.",
    specs: [
      "1x First Aid Storage Caddy",
      "1x Band-Aids Pack (20 Strips)",
      "1x Antiseptic Liquid Bottle",
      "1x Absorbent Cotton Roll",
      "1x Pain Relief Spray",
      "1x Antiseptic Ointment Tube",
      "1x Digital Thermometer",
      "1x Daily Pill Organizer Box"
    ],
    image: "🩹"
  },
  {
    id: "kit-12",
    name: "12. The Linen Swap Pack",
    price: 1099,
    savings: 400,
    categoryTag: "Essentials",
    description: "Because laundry day at college only happens once a fortnight.",
    specs: [
      "2x Single Cotton Bedsheets",
      "2x Pillow Covers",
      "1x Fiber Pillow",
      "1x Quick-Dry Bath Towel"
    ],
    image: "🧺"
  },
  {
    id: "kit-13",
    name: "13. The Monthly Refill Pack (Subscription / Top-Up)",
    price: 499,
    savings: 180,
    categoryTag: "Value Pack",
    description: "Essential consumables delivered to top-up your hostel supply.",
    specs: [
      "1x Detergent Powder (1kg) / Liquid Refill Pouch",
      "1x Dishwash Liquid Refill Bottle",
      "1x Bathroom Cleaner Liquid Refill",
      "1x Garbage Bags Roll (30 Bags)",
      "1x Coffee & Tea Sachets Pack (30 Count)",
      "2x Microfiber Cleaning Cloths"
    ],
    image: "🔄"
  },
  {
    id: "kit-14",
    name: "14. The PG Mini-Kitchenette & Dining Set",
    price: 649,
    savings: 280,
    categoryTag: "Essentials",
    description: "For PGs with kitchenettes or shared floor induction points.",
    specs: [
      "1x Insulated / Leak-Proof Lunch Box",
      "1x Stainless Steel Water Bottle",
      "1x Stainless Steel Plate",
      "1x Bowl",
      "1x Spoon & Knife Set",
      "1x Mug",
      "1x Small Dishwash Liquid + Scrubber"
    ],
    image: "🍳"
  },
  {
    id: "kit-15",
    name: "15. The Room Security & Hanger Bundle",
    price: 449,
    savings: 200,
    categoryTag: "Essentials",
    description: "Secure your almirah wardrobe and keep uniforms wrinkle-free.",
    specs: [
      "1x Heavy-Duty Door Lock (Brass/Combination)",
      "1x Small Wardrobe/Locker Lock",
      "1x Clothes Hangers (Pack of 12)",
      "1x Over-the-Door Hook Clip",
      "2x Shoe Storage Bags"
    ],
    image: "🔒"
  }
];

export const BYOK_CATALOG: BYOKProduct[] = [
  // Filter 1: Bedding & Comfort
  { id: "byok-b1", name: "Single Bedsheet + Pillow Cover", price: 299, category: "bedding", unit: "1 Set" },
  { id: "byok-b2", name: "Fiber Pillow", price: 149, category: "bedding", unit: "1 Unit" },
  { id: "byok-b3", name: "AC Blanket (Microfiber Fleece)", price: 399, category: "bedding", unit: "1 Unit" },
  { id: "byok-b4", name: "Foldable Bed Study Table", price: 299, category: "bedding", unit: "1 Unit" },
  { id: "byok-b5", name: "Pillow Cover (Extra Pair)", price: 99, category: "bedding", unit: "Pack of 2" },

  // Filter 2: Bath & Personal Grooming
  { id: "byok-g1", name: "Cotton Bath Towel", price: 199, category: "bath", unit: "1 Unit" },
  { id: "byok-g2", name: "Quick-Dry Hand Towel", price: 79, category: "bath", unit: "1 Unit" },
  { id: "byok-g3", name: "Rubber Bathroom Slippers", price: 119, category: "bath", unit: "1 Pair" },
  { id: "byok-g4", name: "Toothbrush + Toothpaste Set", price: 69, category: "bath", unit: "1 Pack" },
  { id: "byok-g5", name: "Bath Soap + Soap Box", price: 59, category: "bath", unit: "1 Set" },
  { id: "byok-g6", name: "Handwash Dispenser (250ml)", price: 69, category: "bath", unit: "250ml" },
  { id: "byok-g7", name: "Mouthwash (100ml)", price: 59, category: "bath", unit: "100ml" },
  { id: "byok-g8", name: "Nail Cutter", price: 29, category: "bath", unit: "1 Unit" },
  { id: "byok-g9", name: "Portable Toiletry Bag", price: 149, category: "bath", unit: "1 Unit" },

  // Filter 3: Housekeeping & Washroom Cleaning
  { id: "byok-h1", name: "Floor / Tile Wiper", price: 99, category: "housekeeping", unit: "1 Unit" },
  { id: "byok-h2", name: "Bathroom Cleaner Liquid (500ml)", price: 79, category: "housekeeping", unit: "500ml" },
  { id: "byok-h3", name: "Toilet Brush + Holder", price: 89, category: "housekeeping", unit: "1 Set" },
  { id: "byok-h4", name: "Foldable Laundry Bag", price: 129, category: "housekeeping", unit: "1 Unit" },
  { id: "byok-h5", name: "Detergent Powder (1kg)", price: 79, category: "housekeeping", unit: "1 kg" },
  { id: "byok-h6", name: "Clothes Washing Brush", price: 39, category: "housekeeping", unit: "1 Unit" },
  { id: "byok-h7", name: "Clothes Hangers (Pack of 12)", price: 99, category: "housekeeping", unit: "Pack of 12" },
  { id: "byok-h8", name: "Over-the-Door Cliff Hanger", price: 69, category: "housekeeping", unit: "1 Unit" },
  { id: "byok-h9", name: "Plastic Dustbin", price: 99, category: "housekeeping", unit: "1 Unit" },
  { id: "byok-h10", name: "Garbage Bags (Roll of 30)", price: 59, category: "housekeeping", unit: "Roll of 30" },
  { id: "byok-h11", name: "Microfiber Cleaning Cloths (Pack of 2)", price: 49, category: "housekeeping", unit: "Pack of 2" },
  { id: "byok-h12", name: "Room Freshener Spray / Block", price: 69, category: "housekeeping", unit: "1 Unit" },

  // Filter 4: Tech & Desk Utilities
  { id: "byok-t1", name: "Extension Board (4-Socket Surge Guard)", price: 199, category: "tech", unit: "1 Unit" },
  { id: "byok-t2", name: "Adjustable LED Table Lamp", price: 249, category: "tech", unit: "1 Unit" },
  { id: "byok-t3", name: "Braided Type-C Charging Cable", price: 99, category: "tech", unit: "1 Unit" },
  { id: "byok-t4", name: "Braided Lightning Charging Cable", price: 99, category: "tech", unit: "1 Unit" },
  { id: "byok-t5", name: "Power Bank (10,000 mAh)", price: 599, category: "tech", unit: "1 Unit" },
  { id: "byok-t6", name: "LED Torch", price: 79, category: "tech", unit: "1 Unit" },
  { id: "byok-t7", name: "Heavy-Duty Brass Door Lock", price: 99, category: "tech", unit: "With 3 Keys" },
  { id: "byok-t8", name: "Small Wardrobe Lock", price: 49, category: "tech", unit: "1 Unit" },

  // Filter 5: Kitchenette, Pantry & Weather
  { id: "byok-k1", name: "Hostel-Compliant Electric Kettle (0.5L - 1L)", price: 449, category: "kitchenette", unit: "1 Unit" },
  { id: "byok-k2", name: "Stainless Steel Water Bottle", price: 149, category: "kitchenette", unit: "1 Unit" },
  { id: "byok-k3", name: "Coffee / Tea Mugs", price: 79, category: "kitchenette", unit: "1 Unit" },
  { id: "byok-k4", name: "Stainless Steel Plate, Bowl & Spoon Set", price: 129, category: "kitchenette", unit: "1 Set" },
  { id: "byok-k5", name: "Leak-Proof Lunch Box", price: 149, category: "kitchenette", unit: "1 Unit" },
  { id: "byok-k6", name: "Dishwash Liquid + Scrubber Pack", price: 59, category: "kitchenette", unit: "1 Pack" },
  { id: "byok-k7", name: "Coffee & Tea Sachets Pack (30 Count)", price: 89, category: "kitchenette", unit: "30 Count" },
  { id: "byok-k8", name: "Compact Windproof Umbrella", price: 199, category: "kitchenette", unit: "1 Unit" },
  { id: "byok-k9", name: "Full Raincoat", price: 249, category: "kitchenette", unit: "1 Unit" },
  { id: "byok-k10", name: "Waterproof Shoe Bags (Pair)", price: 49, category: "kitchenette", unit: "1 Pair" },
  { id: "byok-k11", name: "Basic First Aid Kit (Band-aids, Antiseptic, Cotton)", price: 129, category: "kitchenette", unit: "1 Kit" }
];
