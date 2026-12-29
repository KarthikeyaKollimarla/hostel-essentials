import { NextResponse } from "next/server";
import Razorpay from "razorpay";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { amount, currency = "INR", customer, split, paymentMode } = body;

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID || "rzp_test_placeholderKey",
      key_secret: process.env.RAZORPAY_KEY_SECRET || "placeholderSecret",
    });

    const options = {
      amount: Math.round(amount * 100), // amount in paise
      currency,
      receipt: `receipt_he_${Date.now()}`,
      notes: {
        campus: customer.campus,
        hostelRoom: customer.hostelRoom,
        whatsapp: customer.whatsapp,
        moveInDate: customer.moveInDate,
        paymentMode,
        isSplit: !!split,
      },
    };

    const order = await (razorpay.orders as any).create(options);

    return NextResponse.json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      split,
    });
  } catch (error: any) {
    console.error("Razorpay Order API Error: ", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create order" },
      { status: 500 }
    );
  }
}
