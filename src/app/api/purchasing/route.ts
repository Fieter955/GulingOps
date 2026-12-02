import { NextRequest } from "next/server";
import { createPurchasing, listPurchasing } from "@/features/purchasing/queries";
import { createPurchasingSchema } from "@/features/purchasing/validation";
import { handlePostResource, jsonError, jsonOk } from "@/lib/api";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  try {
    const rows = await listPurchasing({
      q: params.get("q") ?? undefined,
      kategori: params.get("kategori") ?? undefined,
    });
    return jsonOk(rows);
  } catch (error) {
    console.error("Gagal memuat daftar purchasing:", error);
    return jsonError("Gagal memuat daftar purchasing", 500);
  }
}

export async function POST(request: Request) {
  return handlePostResource(request, createPurchasingSchema, createPurchasing);
}
