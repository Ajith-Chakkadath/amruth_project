import { NextResponse } from "next/server";
import { connectMongo } from "@/lib/mongoose";

export async function GET() {
  try {
    const mongoose = await connectMongo();
    await mongoose.connection.db?.admin().ping();
    return NextResponse.json({ status: "ok", database: "ok" });
  } catch {
    return NextResponse.json({ status: "error", database: "unavailable" }, { status: 503 });
  }
}
