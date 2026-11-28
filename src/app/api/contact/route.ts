import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, reason, interest, message } = body ?? {};
    if (![name, email, reason, interest, message].every((value) => typeof value === "string" && value.trim())) {
      return NextResponse.json({ message: "Please complete all fields." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ message: "Please provide a valid email address." }, { status: 400 });
    }
    // Demo endpoint for the coursework: validates the request but does not persist or email it.
    return NextResponse.json({ message: "Thanks! Your form was validated successfully (demo submission)." });
  } catch {
    return NextResponse.json({ message: "Invalid request. Please try again." }, { status: 400 });
  }
}
