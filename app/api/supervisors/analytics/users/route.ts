import { NextRequest, NextResponse } from "next/server";
import { getAuth } from "@clerk/nextjs/server";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { userId, getToken } = getAuth(req);

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const token = await getToken();

    const url = new URL(req.url);
    const period = url.searchParams.get("period") ?? "month";

    const upstream = `${process.env.API_URL}/supervisors/analytics/users?period=${period}`;

    const res = await fetch(upstream, {
      headers: {
        Authorization: `Bearer ${token}`,
        "x-apikey": process.env.SUPERVISOR_API_KEY!,
      },
      cache: "no-store",
    });

    const data = await res.json();

    // Map backend → frontend shape
    return NextResponse.json(
      {
        users: [],
        totalUsers: data.data?.totalUsers?.value ?? 0,
        activeUsers: data.data?.activeUsers?.value ?? 0,
        total: data.data?.totalUsers?.value ?? 0,
        page: 1,
      },
      { status: res.status }
    );

  } catch (err) {
    console.error("Users analytics route error:", err);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}
