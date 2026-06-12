import { NextResponse } from "next/server";
import { dbHelpers } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET() {
  try {
    const isAdmin = await isAdminAuthenticated();
    if (!isAdmin) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 403 });
    }

    const coupons = dbHelpers.getCoupons();
    return NextResponse.json({ coupons });
  } catch (err) {
    console.error("GET Coupons API error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const isAdmin = await isAdminAuthenticated();
    if (!isAdmin) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 403 });
    }

    const body = await request.json();
    const { code, discountType, discountValue, minOrderValue, maxDiscountLimit, expiryDate } = body;

    if (!code || !discountType || discountValue === undefined || minOrderValue === undefined || !expiryDate) {
      return NextResponse.json({ error: "Missing required coupon fields" }, { status: 400 });
    }

    const newCoupon = dbHelpers.createCoupon({
      code: code.toUpperCase().trim(),
      discountType,
      discountValue: Number(discountValue),
      minOrderValue: Number(minOrderValue),
      maxDiscountLimit: maxDiscountLimit ? Number(maxDiscountLimit) : undefined,
      expiryDate,
      isActive: true,
    });

    return NextResponse.json({
      message: "Coupon created successfully",
      coupon: newCoupon,
    }, { status: 201 });
  } catch (err) {
    console.error("POST Coupon API error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const isAdmin = await isAdminAuthenticated();
    if (!isAdmin) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 403 });
    }

    const body = await request.json();
    const { code } = body;

    if (!code) {
      return NextResponse.json({ error: "Coupon code is required" }, { status: 400 });
    }

    const success = dbHelpers.toggleCouponActive(code);
    if (!success) {
      return NextResponse.json({ error: "Coupon not found" }, { status: 404 });
    }

    return NextResponse.json({
      message: "Coupon status toggled successfully",
    });
  } catch (err) {
    console.error("PUT Coupon API error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
