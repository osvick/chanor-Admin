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

    // ✅ forward all query params automatically
    const qs = req.nextUrl.searchParams.toString();

    const backendUrl = `${process.env.API_URL}/supervisors/notifications${
      qs ? `?${qs}` : ""
    }`;

    const res = await fetch(backendUrl, {
      headers: {
        Authorization: `Bearer ${token}`,
        "x-apikey": process.env.SUPERVISOR_API_KEY!,
      },
      cache: "no-store",
    });

    const data = await res.json();

    // ✅ backend error guard
    if (!res.ok) {
      return NextResponse.json(
        { error: data?.message || "Backend error" },
        { status: res.status }
      );
    }

    // ✅ normalize for frontend
    return NextResponse.json(
      {
        notifications: data.data ?? data.notifications ?? [],
        total: data.metadata?.totalRecords ?? data.total ?? 0,
        unreadCount: data.metadata?.unreadCount ?? data.unreadCount ?? 0,
        page:
          data.metadata?.page ??
          Number(req.nextUrl.searchParams.get("page") ?? 1),
        limit:
          data.metadata?.limit ??
          data.metadata?.pageSize ??
          null,
      },
      { status: res.status }
    );

  } catch (err) {
    console.error("Notifications route error:", err);

    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}
