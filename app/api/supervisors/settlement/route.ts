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

    const backendUrl = `${process.env.API_URL}/supervisors/settlement${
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

    // ✅ handle backend errors properly
    if (!res.ok) {
      return NextResponse.json(
        { error: data?.message || "Backend error" },
        { status: res.status }
      );
    }

    // ✅ normalize response for frontend
    return NextResponse.json(
      {
        settlements: data.data ?? [],
        totalAmount: data.metadata?.totalAmount ?? 0,
        totalCount: data.metadata?.totalRecords ?? 0,
        page: data.metadata?.page ?? Number(req.nextUrl.searchParams.get("page") ?? 1),
        limit: data.metadata?.limit ?? data.metadata?.pageSize ?? null,
      },
      { status: res.status }
    );

  } catch (err) {
    console.error("Settlement route error:", err);

    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}
