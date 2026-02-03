import { NextRequest, NextResponse } from "next/server";
import { getAuth } from "@clerk/nextjs/server";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    const { userId, getToken } = getAuth(req);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = await getToken();

    const { searchParams } = new URL(req.url);
    const limit = searchParams.get("limit") ?? "10";

    const res = await fetch(
      `${process.env.API_URL}/supervisors/customers/${id}?limit=${limit}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "x-apikey": process.env.SUPERVISOR_API_KEY!,
          Accept: "application/json",
        },
      }
    );

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (err) {
    console.error("Customer details error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
