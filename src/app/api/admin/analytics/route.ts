import { NextResponse } from "next/server";
import { dbHelpers } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET() {
  try {
    const isAdmin = await isAdminAuthenticated();
    if (!isAdmin) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 403 });
    }

    const analytics = dbHelpers.getAnalytics();
    return NextResponse.json({ analytics });
  } catch (err) {
    console.error("GET Analytics API error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
