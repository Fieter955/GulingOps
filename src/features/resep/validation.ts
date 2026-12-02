import { z } from "zod";

export const RESEP_KATEGORI = [
  "Menu Utama",
  "Sambal & Pelengkap",
  "Bumbu Dasar",
  "Minuman",
] as const;

export const createResepSchema = z.object({
  namaMenu: z.string().trim().min(3, "Nama menu minimal 3 karakter").max(140),
  kategori: z.enum(RESEP_KATEGORI),
  porsi: z.coerce.number().int().min(1, "Minimal 1 porsi").max(1000),
  waktuMasakMenit: z.coerce
    .number()
    .int()
    .min(1, "Minimal 1 menit")
    .max(1440),
  bahan: z.string().trim().min(5, "Daftar bahan minimal 5 karakter").max(4000),
  langkah: z
    .string()
    .trim()
    .min(5, "Langkah memasak minimal 5 karakter")
    .max(5000),
  catatan: z.string().trim().max(1000).optional().or(z.literal("")),
});

export type CreateResepInput = z.infer<typeof createResepSchema>;
