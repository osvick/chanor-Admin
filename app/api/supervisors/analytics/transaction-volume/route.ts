import { NextRequest, NextResponse } from "next/server";
import { getAuth } from "@clerk/nextjs/server";

export async function GET(req: NextRequest) {
  try {
    const { userId, getToken } = getAuth(req);
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const token = await getToken();

    const { searchParams } = new URL(req.url);
    const allowedPeriods = ["day", "week", "month", "year"] as const;
    const rawPeriod = searchParams.get("period");
    const period = allowedPeriods.includes(rawPeriod as any) ? rawPeriod : "month";

    const res = await fetch(
      `${process.env.API_URL}/supervisors/analytics/transaction-volume?period=${period}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "x-apikey": process.env.SUPERVISOR_API_KEY!,
        },
      }
    );

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (err) {
    console.error("Transaction volume error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
