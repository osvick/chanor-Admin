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

    // ✅ forward ALL query params instead of manually rebuilding
    const qs = req.nextUrl.searchParams.toString();

    const backendUrl = `${process.env.API_URL}/supervisors/transactions${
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

    // ✅ Handle backend error responses cleanly
    if (!res.ok) {
      return NextResponse.json(
        { error: data?.message || "Backend error" },
        { status: res.status }
      );
    }

    // ✅ Map backend → frontend table format
    return NextResponse.json(
      {
        transactions: data.data ?? [],
        total: data.metadata?.totalRecords ?? 0,
        page: data.metadata?.page ?? 1,
        limit: data.metadata?.limit ?? data.metadata?.pageSize ?? 10,
      },
      { status: res.status }
    );

  } catch (err) {
    console.error("Transactions route error:", err);

    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}
