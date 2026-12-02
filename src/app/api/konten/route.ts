import { NextRequest } from "next/server";
import { createKonten, listKonten } from "@/features/konten/queries";
import { createKontenSchema } from "@/features/konten/validation";
import { handlePostResource, jsonError, jsonOk } from "@/lib/api";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  try {
    const rows = await listKonten({
      q: params.get("q") ?? undefined,
    });
    return jsonOk(rows);
  } catch (error) {
    console.error("Gagal memuat daftar konten:", error);
    return jsonError("Gagal memuat daftar konten", 500);
  }
}

export async function POST(request: Request) {
  return handlePostResource(request, createKontenSchema, createKonten);
}
