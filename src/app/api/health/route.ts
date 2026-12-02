import { sql } from "drizzle-orm";
import { db } from "@/db";
import { jsonError, jsonOk } from "@/lib/api";

export async function GET() {
  try {
    await db.execute(sql`select 1`);
    return jsonOk({ status: "ok", database: "connected" });
  } catch (error) {
    console.error("Health check gagal:", error);
    return jsonError("Koneksi database bermasalah", 500);
  }
}
