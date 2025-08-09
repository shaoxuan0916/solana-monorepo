import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { blockNumber } = await request.json();
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/solana/transactions-count`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ blockNumber }),
      }
    );
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to fetch transactions count" },
      { status: 500 }
    );
  }
}
