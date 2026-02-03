import { NextRequest, NextResponse } from "next/server";
import { getAuth } from "@clerk/nextjs/server";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { userId, getToken } = getAuth(req);
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const token = await getToken();

    const { searchParams } = new URL(req.url);
    const period = searchParams.get("period") || "month";
    const page = searchParams.get("page") || "1";
    const limit = searchParams.get("limit") || "10";

    const backendUrl = `${process.env.API_URL}/supervisors/transactions?period=${period}&page=${page}&limit=${limit}`;
    
    const res = await fetch(backendUrl, {
      headers: {
        Authorization: `Bearer ${token}`,
        "x-apikey": process.env.SUPERVISOR_API_KEY!,
      },
    });

    const data = await res.json();

   return NextResponse.json({
 
  transactions: data.data || [], 
  // Backend sends total in 'metadata.totalRecords'
  total: data.metadata?.totalRecords || 0,
  page: data.metadata?.page || 1
}, { status: res.status });

  } catch (err) {
    console.error("Transactions error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}