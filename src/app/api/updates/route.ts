import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    updates: [
      { title: "Portfolio assignment", detail: "Building and documenting a multi-page personal portfolio." },
      { title: "Full-stack learning", detail: "Practising React, Next.js, Node.js, Express, and MongoDB." },
      { title: "Problem solving", detail: "Continuing competitive programming practice on Codeforces." },
    ],
  });
}
