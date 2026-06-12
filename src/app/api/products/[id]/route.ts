import { NextResponse } from "next/server";
import { dbHelpers } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/auth";

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const isAdmin = await isAdminAuthenticated();
    if (!isAdmin) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 403 });
    }

    const { id } = await params;
    const body = await request.json();

    // Clean up fields to match expected types
    if (body.regularPrice !== undefined) body.regularPrice = Number(body.regularPrice);
    if (body.salePrice !== undefined) body.salePrice = body.salePrice ? Number(body.salePrice) : null;
    if (body.stockQuantity !== undefined) body.stockQuantity = Number(body.stockQuantity);

    const updated = dbHelpers.updateProduct(id, body);
    if (!updated) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({
      message: "Product updated successfully",
      product: updated,
    });
  } catch (err) {
    console.error("PUT Product API error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const isAdmin = await isAdminAuthenticated();
    if (!isAdmin) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 403 });
    }

    const { id } = await params;
    const deleted = dbHelpers.deleteProduct(id);
    if (!deleted) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({
      message: "Product deleted successfully",
    });
  } catch (err) {
    console.error("DELETE Product API error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
