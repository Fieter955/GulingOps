import { z } from "zod";

export const KONTEN_KATEGORI = [
  "Promo",
  "Edukasi Menu",
  "Behind The Scene",
  "Testimoni",
] as const;

export const createKontenSchema = z.object({
  judul: z.string().trim().min(3, "Judul minimal 3 karakter").max(160),
  kategori: z.enum(KONTEN_KATEGORI),
  deskripsi: z.string().trim().min(5, "Deskripsi minimal 5 karakter").max(2000),
  tautan: z
    .string()
    .trim()
    .url("Format tautan harus berupa URL valid")
    .optional()
    .or(z.literal("")),
  tanggalPublikasi: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Format tanggal harus YYYY-MM-DD"),
});

export type CreateKontenInput = z.infer<typeof createKontenSchema>;
