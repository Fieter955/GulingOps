import { and, eq, ilike, or, SQL } from "drizzle-orm";
import type { PgColumn } from "drizzle-orm/pg-core";

export function buildSearchFilter(
  query: string | undefined,
  columns: PgColumn[]
): SQL | undefined {
  const trimmed = query?.trim();
  if (!trimmed) {
    return undefined;
  }
  const pattern = `%${trimmed}%`;
  const conditions = columns.map((column) => ilike(column, pattern));
  return or(...conditions);
}

export function buildExactFilter(
  value: string | undefined,
  column: PgColumn
): SQL | undefined {
  const trimmed = value?.trim();
  if (!trimmed || trimmed === "all") {
    return undefined;
  }
  return eq(column, trimmed);
}

export function combineFilters(
  conditions: Array<SQL | undefined>
): SQL | undefined {
  const active = conditions.filter((item): item is SQL => Boolean(item));
  if (active.length === 0) {
    return undefined;
  }
  return active.length === 1 ? active[0] : and(...active);
}
