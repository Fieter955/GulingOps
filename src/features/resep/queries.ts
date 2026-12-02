import { count, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { resep, ResepRow } from "@/db/schema";
import {
  buildExactFilter,
  buildSearchFilter,
  combineFilters,
} from "@/lib/db-filters";
import { CreateResepInput } from "./validation";

export interface ResepFilters {
  q?: string;
  kategori?: string;
}

export async function listResep(
  filters: ResepFilters = {}
): Promise<ResepRow[]> {
  const whereClause = combineFilters([
    buildSearchFilter(filters.q, [
      resep.namaMenu,
      resep.kategori,
      resep.bahan,
    ]),
    buildExactFilter(filters.kategori, resep.kategori),
  ]);

  return db.select().from(resep).where(whereClause).orderBy(desc(resep.id));
}

export async function getResepById(id: number): Promise<ResepRow | null> {
  const [row] = await db.select().from(resep).where(eq(resep.id, id));
  return row ?? null;
}

export async function createResep(input: CreateResepInput): Promise<ResepRow> {
  const [created] = await db
    .insert(resep)
    .values({
      namaMenu: input.namaMenu,
      kategori: input.kategori,
      porsi: input.porsi,
      waktuMasakMenit: input.waktuMasakMenit,
      bahan: input.bahan,
      langkah: input.langkah,
      catatan: input.catatan ? input.catatan : null,
    })
    .returning();

  return created;
}

export async function countResep(): Promise<number> {
  const [{ total }] = await db.select({ total: count() }).from(resep);
  return total;
}
