import { NextResponse } from "next/server";
import { connectMongo } from "@/lib/mongoose";

export async function GET() {
  try {
    const mongoose = await connectMongo();
    if (!mongoose.connection.db) throw new Error("MongoDB connection is unavailable");
    await mongoose.connection.db.command({ ping: 1 });
    return NextResponse.json({ status: "ok", database: "ok" });
  } catch {
    return NextResponse.json({ status: "degraded", database: "unavailable" }, { status: 503 });
  }
}
