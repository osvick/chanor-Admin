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

    const res = await fetch(`${process.env.API_URL}/supervisors/analytics/users?period=${period}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "x-apikey": process.env.SUPERVISOR_API_KEY!,
      },
    });

    const data = await res.json();

    // Mapping the summary stats to the format the frontend expects
    return NextResponse.json({
      users: [], // Backend provides stats, not a list
      totalUsers: data.data?.totalUsers?.value || 0,
      activeUsers: data.data?.activeUsers?.value || 0,
      total: data.data?.totalUsers?.value || 0,
      page: 1
    }, { status: res.status });

  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  } 
} 