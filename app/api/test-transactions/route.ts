import { NextRequest, NextResponse } from "next/server";
import { getAuth } from "@clerk/nextjs/server";

export async function GET(req: NextRequest) {
  try {
    const { userId, getToken } = getAuth(req);

    if (!userId) {
      return NextResponse.json({ error: "No user" }, { status: 401 });
    }

    const token = await getToken();

    const res = await fetch(
      `${process.env.API_URL}/supervisors/transactions`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "x-apikey": process.env.SUPERVISOR_API_KEY!,
        },
      }
    );

    const text = await res.text(); // safer than json for debugging

    return new NextResponse(text, {
      status: res.status,
      headers: { "Content-Type": "application/json" },
    });

  } catch (err: any) {
    return NextResponse.json(
      { error: err.message },
      { status: 500 }
    );
  }
}
