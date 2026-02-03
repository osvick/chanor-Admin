import { NextRequest, NextResponse } from "next/server";
import { getAuth } from "@clerk/nextjs/server";

export async function GET(req: NextRequest) {
  try {
    const { userId, getToken } = getAuth(req);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = await getToken();
    const apiUrl = `${process.env.API_URL}/supervisors/customers`;

    const res = await fetch(apiUrl, {
      headers: {
        Authorization: `Bearer ${token}`,
        "x-apikey": process.env.SUPERVISOR_API_KEY!,
        Accept: "application/json",
      },
    });

    // 1. Get the content type to see if it's actually JSON
    const contentType = res.headers.get("content-type");

    if (!res.ok) {
      // 2. If not okay, log the status and the raw text for debugging
      const errorText = await res.text();
      console.error(`❌ Backend Error (${res.status}):`, errorText);
      return NextResponse.json(
        { error: `Backend returned ${res.status}`, details: errorText },
        { status: res.status }
      );
    }

    // 3. Extra safety check: parse as text first, then JSON
    const text = await res.text();
    try {
      const data = JSON.parse(text);
      return NextResponse.json(data);
    } catch (parseError) {
      console.error("❌ Failed to parse JSON. Received:", text);
      return NextResponse.json(
        { error: "Invalid JSON response from backend", raw: text },
        { status: 502 } // Bad Gateway
      );
    }
  } catch (err) {
    console.error("Customers list error:", err);
    return NextResponse.json({ error: "Internal Server error" }, { status: 500 });
  }
}