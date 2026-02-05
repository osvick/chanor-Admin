import { NextRequest, NextResponse } from "next/server";
import { getAuth } from "@clerk/nextjs/server";

// ✅ Params is a Promise in Next.js 15
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> } 
) {
  try {
    // ✅ 1. Unwrapping the params promise
    const { id } = await params; 

    if (!id || id === "undefined") {
      return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
    }

    const { getToken } = getAuth(req);
    const token = await getToken();

    const res = await fetch(`${process.env.API_URL}/supervisors/customers/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "x-apikey": process.env.SUPERVISOR_API_KEY!,
      },
    });

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Detail API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}