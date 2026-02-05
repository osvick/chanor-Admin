import { NextRequest, NextResponse } from "next/server";
import { getAuth } from "@clerk/nextjs/server";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> } // ✅ Type as Promise
) {
  // 1. Fix the "Promise" error by awaiting params
  const { id } = await params; 

  try {
    const { userId, getToken } = getAuth(req);
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const token = await getToken();

    // 2. Call external backend
    // Note: Some backends return 400 if "Content-Type" is set but no body is sent.
    const res = await fetch(
      `${process.env.API_URL}/supervisors/notifications/${id}/read`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "x-apikey": process.env.SUPERVISOR_API_KEY!,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({}), // ✅ Send an empty object to satisfy strict APIs
      }
    );

    if (!res.ok) {
      const errorText = await res.text();
      console.error("❌ External Backend Error:", errorText);
      return NextResponse.json({ error: "Backend rejected request" }, { status: res.status });
    }

    return NextResponse.json({ success: true }, { status: 200 });

  } catch (err) {
    console.error("🔥 Route Error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}