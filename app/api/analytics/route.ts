import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    activeVisitors: Math.floor(Math.random() * 20) + 30,
    allTimeViews: 148920,
    grossSales: 482590,
    totalOrders: 247,
    conversionRate: 3.42,
    topCampus: "Manipal University Jaipur (MUJ)",
  });
}
