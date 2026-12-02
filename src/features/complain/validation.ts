import { z } from "zod";

export const COMPLAIN_KATEGORI = [
  "Rasa & Suhu",
  "Waktu Tunggu",
  "Porsi & Kelengkapan",
  "Pelayanan",
  "Pengemasan",
] as const;

export const COMPLAIN_TINGKAT = ["Rendah", "Sedang", "Tinggi"] as const;

export const COMPLAIN_STATUS = ["Baru", "Diproses", "Selesai"] as const;

export const createComplainSchema = z.object({
  namaPelanggan: z
    .string()
    .trim()
    .min(2, "Nama pelanggan minimal 2 karakter")
    .max(120),
  kategori: z.enum(COMPLAIN_KATEGORI),
  tingkat: z.enum(COMPLAIN_TINGKAT),
  status: z.enum(COMPLAIN_STATUS),
  deskripsi: z
    .string()
    .trim()
    .min(5, "Deskripsi keluhan minimal 5 karakter")
    .max(2000),
  tindakLanjut: z.string().trim().max(1500).optional().or(z.literal("")),
  tanggalKejadian: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Format tanggal harus YYYY-MM-DD"),
});

export type CreateComplainInput = z.infer<typeof createComplainSchema>;
