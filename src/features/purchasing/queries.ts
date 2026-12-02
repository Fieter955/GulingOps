import { count, desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { purchasing, PurchasingRow } from "@/db/schema";
import {
  buildExactFilter,
  buildSearchFilter,
  combineFilters,
} from "@/lib/db-filters";
import { CreatePurchasingInput } from "./validation";

export interface PurchasingFilters {
  q?: string;
  kategori?: string;
}

export async function listPurchasing(
  filters: PurchasingFilters = {}
): Promise<PurchasingRow[]> {
  const whereClause = combineFilters([
    buildSearchFilter(filters.q, [
      purchasing.namaBarang,
      purchasing.supplier,
      purchasing.kategori,
    ]),
    buildExactFilter(filters.kategori, purchasing.kategori),
  ]);

  return db
    .select()
    .from(purchasing)
    .where(whereClause)
    .orderBy(desc(purchasing.tanggalBeli), desc(purchasing.id));
}

export async function getPurchasingById(
  id: number
): Promise<PurchasingRow | null> {
  const [row] = await db
    .select()
    .from(purchasing)
    .where(eq(purchasing.id, id));
  return row ?? null;
}

export async function createPurchasing(
  input: CreatePurchasingInput
): Promise<PurchasingRow> {
  const [created] = await db
    .insert(purchasing)
    .values({
      namaBarang: input.namaBarang,
      supplier: input.supplier,
      kategori: input.kategori,
      jumlah: input.jumlah,
      satuan: input.satuan,
      totalHarga: input.totalHarga,
      tanggalBeli: input.tanggalBeli,
      catatan: input.catatan ? input.catatan : null,
    })
    .returning();

  return created;
}

export async function getPurchasingSummary(): Promise<{
  totalTransaksi: number;
  totalPengeluaran: number;
}> {
  const [row] = await db
    .select({
      totalTransaksi: count(),
      totalPengeluaran: sql<number>`coalesce(sum(${purchasing.totalHarga}), 0)`,
    })
    .from(purchasing);

  return {
    totalTransaksi: row?.totalTransaksi ?? 0,
    totalPengeluaran: Number(row?.totalPengeluaran ?? 0),
  };
}
