// app/api/general/settlement/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getAuth } from "@clerk/nextjs/server";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { userId, getToken } = getAuth(req);
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const token = await getToken();
    const { searchParams } = new URL(req.url);
    const page = searchParams.get("page") || "1";

    const res = await fetch(
      `${process.env.API_URL}/supervisors/settlement?page=${page}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "x-apikey": process.env.SUPERVISOR_API_KEY!,
          
        },
      }
    );

    const data = await res.json();

    return NextResponse.json({
      settlements: data.data || [],
      totalAmount: data.metadata?.totalAmount || 0,
      totalCount: data.metadata?.totalRecords || 0,
      page: Number(page)
    }, { status: res.status });

  } catch (err) {
    console.error("Settlement error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}