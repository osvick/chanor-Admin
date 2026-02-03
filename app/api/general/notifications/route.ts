// app/api/general/notifications/route.ts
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
      `${process.env.API_URL}/supervisors/notifications?page=${page}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "x-apikey": process.env.SUPERVISOR_API_KEY!,
        },
        cache: 'no-store',
      }
    );

    const data = await res.json();

    return NextResponse.json({
      // Normalizing the list name to 'notifications'
      notifications: data.data || data.notifications || [],
      total: data.metadata?.totalRecords || data.total || 0,
      unreadCount: data.metadata?.unreadCount || 0, // Helpful for notification badges
      page: Number(page)
    }, { status: res.status });

  } catch (err) {
    console.error("Notifications error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}