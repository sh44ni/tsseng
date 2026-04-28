import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, service, message } = body;

    // For now, log to console. In production, save to Neon DB.
    console.log("Contact form submission:", { name, email, phone, service, message, timestamp: new Date().toISOString() });

    // TODO: Save to Neon DB
    // const { Pool } = await import("pg");
    // const pool = new Pool({ connectionString: process.env.DATABASE_URL });
    // await pool.query(
    //   "INSERT INTO contacts (name, email, phone, service, message, created_at, status) VALUES ($1, $2, $3, $4, $5, NOW(), 'new')",
    //   [name, email, phone, service, message]
    // );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to submit form" },
      { status: 500 }
    );
  }
}
