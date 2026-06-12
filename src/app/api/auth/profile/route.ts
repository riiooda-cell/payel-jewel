import { NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/auth";
import { dbHelpers } from "@/lib/db";

export async function PUT(request: Request) {
  try {
    const user = await getAuthenticatedUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const body = await request.json();
    const { name, phone, address } = body;

    const updatedFields: any = {};
    if (name) updatedFields.name = name;
    if (phone) updatedFields.phone = phone;
    if (address) {
      updatedFields.address = {
        street: address.street || "",
        landmark: address.landmark || "",
        city: address.city || "",
        state: address.state || "",
        pinCode: address.pinCode || "",
        country: address.country || "India",
      };
    }

    const updatedUser = dbHelpers.updateUser(user.id, updatedFields);
    if (!updatedUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const { passwordHash, ...safeUser } = updatedUser;

    return NextResponse.json({
      message: "Profile updated successfully",
      user: safeUser,
    });
  } catch (err) {
    console.error("PUT Profile API error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
