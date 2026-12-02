import { NextRequest } from "next/server";
import { createResep, listResep } from "@/features/resep/queries";
import { createResepSchema } from "@/features/resep/validation";
import { handlePostResource, jsonError, jsonOk } from "@/lib/api";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  try {
    const rows = await listResep({
      q: params.get("q") ?? undefined,
      kategori: params.get("kategori") ?? undefined,
    });
    return jsonOk(rows);
  } catch (error) {
    console.error("Gagal memuat daftar resep:", error);
    return jsonError("Gagal memuat daftar resep", 500);
  }
}

export async function POST(request: Request) {
  return handlePostResource(request, createResepSchema, createResep);
}
