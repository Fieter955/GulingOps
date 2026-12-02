"use client";

import { ExternalLink, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { EmptyState, PageHeader } from "@/components/ui/empty-state";
import { FIELD_INPUT_CLASS, FormField } from "@/components/ui/form-field";
import { Modal } from "@/components/ui/modal";
import { SearchInput } from "@/components/ui/search-input";
import type { KontenRow } from "@/db/schema";
import { submitJsonPost } from "@/lib/client-submit";
import { formatTanggal, todayIsoDate } from "@/lib/format";
import { KONTEN_KATEGORI } from "../validation";

interface KontenViewProps {
  items: KontenRow[];
}

export function KontenView({ items }: KontenViewProps) {
  const router = useRouter();
  const [selected, setSelected] = useState<KontenRow | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [judul, setJudul] = useState("");
  const [kategori, setKategori] = useState<string>(KONTEN_KATEGORI[0]);
  const [deskripsi, setDeskripsi] = useState("");
  const [tautan, setTautan] = useState("");
  const [tanggalPublikasi, setTanggalPublikasi] = useState(todayIsoDate());

  const resetForm = () => {
    setJudul("");
    setKategori(KONTEN_KATEGORI[0]);
    setDeskripsi("");
    setTautan("");
    setTanggalPublikasi(todayIsoDate());
    setFormError(null);
  };

  const handleCreate = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setFormError(null);

    const result = await submitJsonPost<KontenRow>("/api/konten", {
      judul,
      kategori,
      deskripsi,
      tautan,
      tanggalPublikasi,
    });

    setSubmitting(false);
    if (!result.ok) {
      setFormError(result.error);
      return;
    }

    resetForm();
    setCreateOpen(false);
    router.refresh();
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Daftar Konten"
        description="Dokumentasi konten promosi dan edukasi menu Warung Babi Guling yang telah dipublikasikan."
        action={
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Konten</span>
          </button>
        }
      />

      <div className="flex flex-wrap items-center gap-3">
        <SearchInput placeholder="Cari judul, deskripsi, atau kategori konten..." />
      </div>

      {items.length === 0 ? (
        <EmptyState
          title="Belum ada konten ditemukan"
          description="Coba ubah kata kunci pencarian atau tambahkan dokumentasi konten baru."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className="group p-6 rounded-2xl bg-zinc-50/70 border border-zinc-200/70 hover:bg-blue-50/30 hover:border-blue-300/80 hover:shadow-xs transition-all duration-300 ease-out flex flex-col justify-between gap-4 text-left cursor-pointer"
            >
              <div className="space-y-3 w-full">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-blue-600">
                    {item.kategori}
                  </span>
                  <span className="text-xs font-medium text-zinc-500 shrink-0">
                    {formatTanggal(item.tanggalPublikasi)}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-zinc-900 leading-snug">
                  <span className="inline-block px-2.5 py-0.5 -mx-2.5 rounded-lg bg-transparent group-hover:bg-blue-100/70 group-hover:text-blue-950 transition-all duration-300 ease-out">
                    {item.judul}
                  </span>
                </h3>

                <p className="text-sm text-zinc-600 leading-relaxed line-clamp-2">
                  {item.deskripsi}
                </p>
              </div>

              <div className="pt-3 border-t border-zinc-200/60 w-full flex items-center justify-end gap-2">
                <span className="text-xs font-medium text-zinc-500 group-hover:text-blue-700 transition-colors">
                  Lihat detail
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      <Modal
        open={Boolean(selected)}
        title={selected?.judul ?? ""}
        subtitle={
          selected
            ? `${selected.kategori} · ${formatTanggal(
                selected.tanggalPublikasi
              )}`
            : undefined
        }
        onClose={() => setSelected(null)}
      >
        {selected && (
          <div className="space-y-4 text-sm text-zinc-700">
            <div className="space-y-1">
              <p className="text-xs font-medium text-zinc-500">Deskripsi</p>
              <p className="leading-relaxed text-zinc-700">
                {selected.deskripsi}
              </p>
            </div>

            {selected.tautan && (
              <div className="pt-2">
                <a
                  href={selected.tautan}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-zinc-50 text-zinc-700 border border-zinc-200 hover:bg-blue-50 hover:text-blue-800 hover:border-blue-200 transition-colors"
                >
                  <span>Buka Tautan Konten</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        )}
      </Modal>

      <Modal
        open={createOpen}
        title="Tambah Konten Baru"
        subtitle="Catat dokumentasi konten yang sudah terbit untuk warung."
        onClose={() => setCreateOpen(false)}
      >
        <form onSubmit={handleCreate} className="space-y-4">
          {formError && (
            <p className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
              {formError}
            </p>
          )}

          <FormField label="Judul Konten" required>
            <input
              type="text"
              required
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
              placeholder="Contoh: Promo Makan Siang Kulit Renyah"
              className={FIELD_INPUT_CLASS}
            />
          </FormField>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormField label="Kategori" required>
              <select
                value={kategori}
                onChange={(e) => setKategori(e.target.value)}
                className={FIELD_INPUT_CLASS}
              >
                {KONTEN_KATEGORI.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="Tanggal Publikasi" required>
              <input
                type="date"
                required
                value={tanggalPublikasi}
                onChange={(e) => setTanggalPublikasi(e.target.value)}
                className={FIELD_INPUT_CLASS}
              />
            </FormField>
          </div>

          <FormField label="Tautan Konten (Opsional)">
            <input
              type="url"
              value={tautan}
              onChange={(e) => setTautan(e.target.value)}
              placeholder="https://..."
              className={FIELD_INPUT_CLASS}
            />
          </FormField>

          <FormField label="Deskripsi" required>
            <textarea
              required
              rows={3}
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
              placeholder="Ringkasan konsep, pesan utama, atau target audiens..."
              className={FIELD_INPUT_CLASS}
            />
          </FormField>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setCreateOpen(false)}
              className="px-4 py-2 rounded-xl text-sm font-medium text-zinc-600 hover:bg-zinc-100 transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 rounded-xl text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60 transition-colors cursor-pointer"
            >
              {submitting ? "Menyimpan..." : "Simpan Konten"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
