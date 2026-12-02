import { count, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { konten, KontenRow } from "@/db/schema";
import { buildSearchFilter, combineFilters } from "@/lib/db-filters";
import { CreateKontenInput } from "./validation";

export interface KontenFilters {
  q?: string;
}

export async function listKonten(
  filters: KontenFilters = {}
): Promise<KontenRow[]> {
  const whereClause = combineFilters([
    buildSearchFilter(filters.q, [
      konten.judul,
      konten.deskripsi,
      konten.kategori,
    ]),
  ]);

  return db
    .select()
    .from(konten)
    .where(whereClause)
    .orderBy(desc(konten.tanggalPublikasi), desc(konten.id));
}

export async function getKontenById(id: number): Promise<KontenRow | null> {
  const [row] = await db.select().from(konten).where(eq(konten.id, id));
  return row ?? null;
}

export async function createKonten(
  input: CreateKontenInput
): Promise<KontenRow> {
  const [created] = await db
    .insert(konten)
    .values({
      judul: input.judul,
      kategori: input.kategori,
      deskripsi: input.deskripsi,
      tautan: input.tautan ? input.tautan : null,
      tanggalPublikasi: input.tanggalPublikasi,
    })
    .returning();

  return created;
}

export async function countKonten(): Promise<number> {
  const [{ total }] = await db.select({ total: count() }).from(konten);
  return total;
}
