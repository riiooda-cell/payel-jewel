import { NextResponse } from "next/server";
import { dbHelpers } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const { searchParams } = new URL(request.url);
    const emailOrPhone = searchParams.get("contact"); // for public order tracking verification

    const order = dbHelpers.getOrderById(id);
    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    // Public tracking check: verify if email or phone matches
    if (emailOrPhone) {
      const matchEmail = order.customerDetails.email.toLowerCase() === emailOrPhone.toLowerCase();
      const matchPhone = order.customerDetails.phone.replace(/[^0-9]/g, "") === emailOrPhone.replace(/[^0-9]/g, "");
      
      if (!matchEmail && !matchPhone) {
        return NextResponse.json({ error: "Unauthorized tracking request" }, { status: 401 });
      }
    }

    return NextResponse.json({ order });
  } catch (err) {
    console.error("GET Single Order API error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const isAdmin = await isAdminAuthenticated();
    if (!isAdmin) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 403 });
    }

    const { id } = await params;
    const body = await request.json();
    const { orderStatus, description } = body;

    if (!orderStatus) {
      return NextResponse.json({ error: "orderStatus is required" }, { status: 400 });
    }

    const updated = dbHelpers.updateOrderStatus(id, orderStatus, description);
    if (!updated) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    return NextResponse.json({
      message: "Order status updated successfully",
      order: updated,
    });
  } catch (err) {
    console.error("PUT Order Status API error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
