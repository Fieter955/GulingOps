"use client";

import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { EmptyState, PageHeader } from "@/components/ui/empty-state";
import { FilterSelect } from "@/components/ui/filter-select";
import { FIELD_INPUT_CLASS, FormField } from "@/components/ui/form-field";
import { Modal } from "@/components/ui/modal";
import { SearchInput } from "@/components/ui/search-input";
import type { ComplainRow } from "@/db/schema";
import { submitJsonPost } from "@/lib/client-submit";
import { formatTanggal, todayIsoDate } from "@/lib/format";
import type { DummyComplainAnalytics } from "../dummy-chart-data";
import {
  COMPLAIN_KATEGORI,
  COMPLAIN_STATUS,
  COMPLAIN_TINGKAT,
} from "../validation";
import { ComplainCharts } from "./complain-charts";

interface ComplainViewProps {
  items: ComplainRow[];
  analytics: DummyComplainAnalytics;
}

export function ComplainView({ items, analytics }: ComplainViewProps) {
  const router = useRouter();
  const [selected, setSelected] = useState<ComplainRow | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [namaPelanggan, setNamaPelanggan] = useState("");
  const [kategori, setKategori] = useState<string>(COMPLAIN_KATEGORI[0]);
  const [tingkat, setTingkat] = useState<string>(COMPLAIN_TINGKAT[1]);
  const [status, setStatus] = useState<string>(COMPLAIN_STATUS[0]);
  const [deskripsi, setDeskripsi] = useState("");
  const [tindakLanjut, setTindakLanjut] = useState("");
  const [tanggalKejadian, setTanggalKejadian] = useState(todayIsoDate());

  const resetForm = () => {
    setNamaPelanggan("");
    setKategori(COMPLAIN_KATEGORI[0]);
    setTingkat(COMPLAIN_TINGKAT[1]);
    setStatus(COMPLAIN_STATUS[0]);
    setDeskripsi("");
    setTindakLanjut("");
    setTanggalKejadian(todayIsoDate());
    setFormError(null);
  };

  const handleCreate = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setFormError(null);

    const result = await submitJsonPost<ComplainRow>("/api/complain", {
      namaPelanggan,
      kategori,
      tingkat,
      status,
      deskripsi,
      tindakLanjut,
      tanggalKejadian,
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
    <div className="space-y-8">
      <PageHeader
        title="Pemantauan Complain"
        description="Pantau tren keluhan pelanggan dan tindak lanjut penyelesaian tim warung."
        action={
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Catat Complain</span>
          </button>
        }
      />

      <ComplainCharts analytics={analytics} />

      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <SearchInput placeholder="Cari nama pelanggan, kategori, atau isi keluhan..." />
          <FilterSelect
            paramName="kategori"
            label="Kategori"
            options={COMPLAIN_KATEGORI}
          />
          <FilterSelect
            paramName="status"
            label="Status"
            options={COMPLAIN_STATUS}
          />
        </div>

        {items.length === 0 ? (
          <EmptyState
            title="Belum ada data complain ditemukan"
            description="Coba ubah filter atau catat laporan keluhan baru untuk ditindaklanjuti."
          />
        ) : (
          <div className="space-y-4">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className="w-full group p-6 rounded-2xl bg-zinc-50/70 border border-zinc-200/70 hover:bg-blue-50/30 hover:border-blue-300/80 hover:shadow-xs transition-all duration-300 ease-out flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left cursor-pointer"
              >
                <div className="space-y-2 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                    <span className="font-medium text-blue-600">
                      {item.kategori}
                    </span>
                    <span className="text-zinc-400">
                      · {formatTanggal(item.tanggalKejadian)}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-lg text-xs font-medium bg-white text-zinc-700 border border-zinc-200/80 group-hover:bg-blue-50/90 group-hover:text-blue-900 group-hover:border-blue-200/80 transition-colors duration-300">
                      Tingkat {item.tingkat}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-semibold leading-snug text-zinc-900">
                    <span className="inline-block px-2.5 py-0.5 -mx-2.5 rounded-lg bg-transparent group-hover:bg-blue-100/70 group-hover:text-blue-950 transition-all duration-300 ease-out">
                      {item.namaPelanggan}
                    </span>
                  </h3>

                  <p className="text-sm text-zinc-600 leading-relaxed line-clamp-2">
                    {item.deskripsi}
                  </p>
                </div>

                <div className="shrink-0 flex sm:flex-col sm:items-end justify-between gap-2">
                  <span className="px-3 py-1 rounded-lg text-xs font-medium bg-white text-zinc-700 border border-zinc-200/80 group-hover:bg-blue-50/90 group-hover:text-blue-900 group-hover:border-blue-200/80 transition-colors duration-300">
                    {item.status}
                  </span>
                  <span className="text-xs font-medium text-zinc-500 group-hover:text-blue-700 transition-colors">
                    Lihat detail
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      <Modal
        open={Boolean(selected)}
        title={selected?.namaPelanggan ?? ""}
        subtitle={
          selected
            ? `${selected.kategori} · ${formatTanggal(selected.tanggalKejadian)}`
            : undefined
        }
        onClose={() => setSelected(null)}
      >
        {selected && (
          <div className="space-y-4 text-sm text-zinc-700">
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-zinc-100 text-zinc-700">
                Status: {selected.status}
              </span>
              <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-blue-50 text-blue-800">
                Tingkat: {selected.tingkat}
              </span>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-medium text-zinc-500">
                Detail Keluhan
              </p>
              <p className="leading-relaxed">{selected.deskripsi}</p>
            </div>

            {selected.tindakLanjut && (
              <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200/70">
                <p className="text-xs font-medium text-zinc-500 mb-1">
                  Tindak Lanjut Tim
                </p>
                <p className="leading-relaxed">{selected.tindakLanjut}</p>
              </div>
            )}
          </div>
        )}
      </Modal>

      <Modal
        open={createOpen}
        title="Catat Complain Pelanggan"
        subtitle="Dokumentasikan keluhan agar segera ditangani."
        onClose={() => setCreateOpen(false)}
      >
        <form onSubmit={handleCreate} className="space-y-4">
          {formError && (
            <p className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
              {formError}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormField label="Nama Pelanggan" required>
              <input
                type="text"
                required
                value={namaPelanggan}
                onChange={(e) => setNamaPelanggan(e.target.value)}
                placeholder="Contoh: Agus Mahendra"
                className={FIELD_INPUT_CLASS}
              />
            </FormField>

            <FormField label="Tanggal Kejadian" required>
              <input
                type="date"
                required
                value={tanggalKejadian}
                onChange={(e) => setTanggalKejadian(e.target.value)}
                className={FIELD_INPUT_CLASS}
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <FormField label="Kategori" required>
              <select
                value={kategori}
                onChange={(e) => setKategori(e.target.value)}
                className={FIELD_INPUT_CLASS}
              >
                {COMPLAIN_KATEGORI.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="Tingkat" required>
              <select
                value={tingkat}
                onChange={(e) => setTingkat(e.target.value)}
                className={FIELD_INPUT_CLASS}
              >
                {COMPLAIN_TINGKAT.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="Status" required>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className={FIELD_INPUT_CLASS}
              >
                {COMPLAIN_STATUS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </FormField>
          </div>

          <FormField label="Deskripsi Keluhan" required>
            <textarea
              required
              rows={3}
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
              placeholder="Jelaskan keluhan yang disampaikan pelanggan..."
              className={FIELD_INPUT_CLASS}
            />
          </FormField>

          <FormField label="Tindak Lanjut (Opsional)">
            <textarea
              rows={2}
              value={tindakLanjut}
              onChange={(e) => setTindakLanjut(e.target.value)}
              placeholder="Langkah perbaikan atau kompensasi yang dilakukan"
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
              {submitting ? "Menyimpan..." : "Simpan Complain"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
