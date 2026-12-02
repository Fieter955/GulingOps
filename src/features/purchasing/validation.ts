import { z } from "zod";

export const PURCHASING_KATEGORI = [
  "Daging & Protein",
  "Bumbu & Rempah",
  "Kemasan",
  "Gas & Operasional",
] as const;

export const PURCHASING_SATUAN = [
  "kg",
  "ikat",
  "pcs",
  "tabung",
  "liter",
] as const;

export const createPurchasingSchema = z.object({
  namaBarang: z
    .string()
    .trim()
    .min(2, "Nama barang minimal 2 karakter")
    .max(140),
  supplier: z.string().trim().min(2, "Nama supplier minimal 2 karakter").max(120),
  kategori: z.enum(PURCHASING_KATEGORI),
  jumlah: z.coerce.number().int().min(1, "Jumlah minimal 1").max(100000),
  satuan: z.enum(PURCHASING_SATUAN),
  totalHarga: z.coerce.number().int().min(1000, "Total harga minimal Rp 1.000"),
  tanggalBeli: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Format tanggal harus YYYY-MM-DD"),
  catatan: z.string().trim().max(1000).optional().or(z.literal("")),
});

export type CreatePurchasingInput = z.infer<typeof createPurchasingSchema>;
