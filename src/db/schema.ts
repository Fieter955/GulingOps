import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const konten = pgTable("konten", {
  id: serial("id").primaryKey(),
  judul: text("judul").notNull(),
  kategori: text("kategori").notNull(),
  deskripsi: text("deskripsi").notNull(),
  tautan: text("tautan"),
  tanggalPublikasi: text("tanggal_publikasi").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const resep = pgTable("resep", {
  id: serial("id").primaryKey(),
  namaMenu: text("nama_menu").notNull(),
  kategori: text("kategori").notNull(),
  porsi: integer("porsi").notNull(),
  waktuMasakMenit: integer("waktu_masak_menit").notNull(),
  bahan: text("bahan").notNull(),
  langkah: text("langkah").notNull(),
  catatan: text("catatan"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const complain = pgTable("complain", {
  id: serial("id").primaryKey(),
  namaPelanggan: text("nama_pelanggan").notNull(),
  kategori: text("kategori").notNull(),
  tingkat: text("tingkat").notNull(),
  status: text("status").notNull(),
  deskripsi: text("deskripsi").notNull(),
  tindakLanjut: text("tindak_lanjut"),
  tanggalKejadian: text("tanggal_kejadian").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const purchasing = pgTable("purchasing", {
  id: serial("id").primaryKey(),
  namaBarang: text("nama_barang").notNull(),
  supplier: text("supplier").notNull(),
  kategori: text("kategori").notNull(),
  jumlah: integer("jumlah").notNull(),
  satuan: text("satuan").notNull(),
  totalHarga: integer("total_harga").notNull(),
  tanggalBeli: text("tanggal_beli").notNull(),
  catatan: text("catatan"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type KontenRow = typeof konten.$inferSelect;
export type NewKontenRow = typeof konten.$inferInsert;

export type ResepRow = typeof resep.$inferSelect;
export type NewResepRow = typeof resep.$inferInsert;

export type ComplainRow = typeof complain.$inferSelect;
export type NewComplainRow = typeof complain.$inferInsert;

export type PurchasingRow = typeof purchasing.$inferSelect;
export type NewPurchasingRow = typeof purchasing.$inferInsert;
