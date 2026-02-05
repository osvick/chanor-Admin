
import { NextRequest, NextResponse } from "next/server";
import { getAuth } from "@clerk/nextjs/server";

export async function GET(req: NextRequest) {
  try {
    const { userId, getToken } = getAuth(req);
    const { searchParams } = new URL(req.url);
    const page = searchParams.get("page") || "1";

    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const token = await getToken();
    
    // Call your actual backend API
    const res = await fetch(`${process.env.API_URL}/supervisors/customers?page=${page}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "x-apikey": process.env.SUPERVISOR_API_KEY!,
      },
    });

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}