import { count, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { complain, ComplainRow } from "@/db/schema";
import {
  buildExactFilter,
  buildSearchFilter,
  combineFilters,
} from "@/lib/db-filters";
import { CreateComplainInput } from "./validation";

export interface ComplainFilters {
  q?: string;
  kategori?: string;
  status?: string;
}

export async function listComplain(
  filters: ComplainFilters = {}
): Promise<ComplainRow[]> {
  const whereClause = combineFilters([
    buildSearchFilter(filters.q, [
      complain.namaPelanggan,
      complain.deskripsi,
      complain.kategori,
    ]),
    buildExactFilter(filters.kategori, complain.kategori),
    buildExactFilter(filters.status, complain.status),
  ]);

  return db
    .select()
    .from(complain)
    .where(whereClause)
    .orderBy(desc(complain.tanggalKejadian), desc(complain.id));
}

export async function getComplainById(id: number): Promise<ComplainRow | null> {
  const [row] = await db.select().from(complain).where(eq(complain.id, id));
  return row ?? null;
}

export async function createComplain(
  input: CreateComplainInput
): Promise<ComplainRow> {
  const [created] = await db
    .insert(complain)
    .values({
      namaPelanggan: input.namaPelanggan,
      kategori: input.kategori,
      tingkat: input.tingkat,
      status: input.status,
      deskripsi: input.deskripsi,
      tindakLanjut: input.tindakLanjut ? input.tindakLanjut : null,
      tanggalKejadian: input.tanggalKejadian,
    })
    .returning();

  return created;
}

export async function countComplain(): Promise<number> {
  const [{ total }] = await db.select({ total: count() }).from(complain);
  return total;
}
