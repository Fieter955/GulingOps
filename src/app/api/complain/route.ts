import { NextRequest } from "next/server";
import { createComplain, listComplain } from "@/features/complain/queries";
import { createComplainSchema } from "@/features/complain/validation";
import { handlePostResource, jsonError, jsonOk } from "@/lib/api";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  try {
    const rows = await listComplain({
      q: params.get("q") ?? undefined,
      kategori: params.get("kategori") ?? undefined,
      status: params.get("status") ?? undefined,
    });
    return jsonOk(rows);
  } catch (error) {
    console.error("Gagal memuat daftar complain:", error);
    return jsonError("Gagal memuat daftar complain", 500);
  }
}

export async function POST(request: Request) {
  return handlePostResource(request, createComplainSchema, createComplain);
}
