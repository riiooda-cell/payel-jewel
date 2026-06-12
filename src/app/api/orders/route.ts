import { NextResponse } from "next/server";
import { dbHelpers } from "@/lib/db";
import { getAuthenticatedUser, isAdminAuthenticated } from "@/lib/auth";

export async function GET() {
  try {
    const isAdmin = await isAdminAuthenticated();
    if (!isAdmin) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 403 });
    }

    const orders = dbHelpers.getOrders().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return NextResponse.json({ orders });
  } catch (err) {
    console.error("GET Orders API error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      customerDetails,
      shippingAddress,
      items,
      discountCode,
      paymentMethod,
      paymentStatus
    } = body;

    if (!customerDetails?.name || !customerDetails?.phone || !customerDetails?.email) {
      return NextResponse.json({ error: "Customer details are required" }, { status: 400 });
    }
    if (!shippingAddress?.street || !shippingAddress?.city || !shippingAddress?.state || !shippingAddress?.pinCode) {
      return NextResponse.json({ error: "Shipping address details are required" }, { status: 400 });
    }
    if (!items || items.length === 0) {
      return NextResponse.json({ error: "No items in the order" }, { status: 400 });
    }

    // 1. Verify stock and compile item list
    const activeProducts = dbHelpers.getProducts();
    const verifiedItems: any[] = [];
    let subtotal = 0;

    for (const item of items) {
      const dbProduct = activeProducts.find((p) => p.id === item.id);
      if (!dbProduct) {
        return NextResponse.json({ error: `Product ${item.name} not found` }, { status: 404 });
      }

      if (dbProduct.stockQuantity < item.quantity) {
        return NextResponse.json({
          error: `Insufficient stock for ${dbProduct.name}. Only ${dbProduct.stockQuantity} left.`
        }, { status: 400 });
      }

      const activePrice = dbProduct.salePrice !== null ? dbProduct.salePrice : dbProduct.regularPrice;
      subtotal += activePrice * item.quantity;

      verifiedItems.push({
        id: dbProduct.id,
        name: dbProduct.name,
        sku: dbProduct.sku,
        price: dbProduct.regularPrice,
        salePrice: dbProduct.salePrice,
        image: dbProduct.images[0],
        quantity: item.quantity,
      });
    }

    // 2. Validate Discount Code
    let discountAmount = 0;
    if (discountCode) {
      const coupon = dbHelpers.getCouponByCode(discountCode);
      if (coupon && subtotal >= coupon.minOrderValue) {
        if (coupon.discountType === "percentage") {
          discountAmount = Math.round((subtotal * coupon.discountValue) / 100);
          if (coupon.maxDiscountLimit) {
            discountAmount = Math.min(discountAmount, coupon.maxDiscountLimit);
          }
        } else {
          discountAmount = coupon.discountValue;
        }
      }
    }

    // 3. Calculate delivery charges (free shipping above ₹999)
    const deliveryCharge = subtotal >= 999 ? 0 : 99;
    const totalAmount = Math.max(0, subtotal - discountAmount + deliveryCharge);

    // 4. Determine authenticated user ID if logged in
    const activeUser = await getAuthenticatedUser();
    const userId = activeUser ? activeUser.id : "guest";

    // 5. Create order records
    const newOrder = dbHelpers.createOrder({
      userId,
      customerDetails,
      shippingAddress,
      items: verifiedItems,
      subtotal,
      discountCode: discountCode || null,
      discountAmount,
      deliveryCharge,
      totalAmount,
      paymentMethod,
      paymentStatus: paymentStatus || "Pending",
    });

    return NextResponse.json({
      message: "Order created successfully",
      order: newOrder
    }, { status: 201 });
  } catch (err) {
    console.error("POST Order API error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
