"use client";

import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { EmptyState, PageHeader } from "@/components/ui/empty-state";
import { FilterSelect } from "@/components/ui/filter-select";
import { FIELD_INPUT_CLASS, FormField } from "@/components/ui/form-field";
import { Modal } from "@/components/ui/modal";
import { SearchInput } from "@/components/ui/search-input";
import type { PurchasingRow } from "@/db/schema";
import { submitJsonPost } from "@/lib/client-submit";
import { formatRupiah, formatTanggal, todayIsoDate } from "@/lib/format";
import { PURCHASING_KATEGORI, PURCHASING_SATUAN } from "../validation";

interface PurchasingViewProps {
  items: PurchasingRow[];
}

export function PurchasingView({ items }: PurchasingViewProps) {
  const router = useRouter();
  const [selected, setSelected] = useState<PurchasingRow | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [namaBarang, setNamaBarang] = useState("");
  const [supplier, setSupplier] = useState("");
  const [kategori, setKategori] = useState<string>(PURCHASING_KATEGORI[0]);
  const [jumlah, setJumlah] = useState("1");
  const [satuan, setSatuan] = useState<string>(PURCHASING_SATUAN[0]);
  const [totalHarga, setTotalHarga] = useState("100000");
  const [tanggalBeli, setTanggalBeli] = useState(todayIsoDate());
  const [catatan, setCatatan] = useState("");

  const resetForm = () => {
    setNamaBarang("");
    setSupplier("");
    setKategori(PURCHASING_KATEGORI[0]);
    setJumlah("1");
    setSatuan(PURCHASING_SATUAN[0]);
    setTotalHarga("100000");
    setTanggalBeli(todayIsoDate());
    setCatatan("");
    setFormError(null);
  };

  const handleCreate = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setFormError(null);

    const result = await submitJsonPost<PurchasingRow>("/api/purchasing", {
      namaBarang,
      supplier,
      kategori,
      jumlah: Number(jumlah),
      satuan,
      totalHarga: Number(totalHarga),
      tanggalBeli,
      catatan,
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
        title="Purchasing & Pengadaan"
        description="Catat pembelian daging, bumbu, kemasan, dan kebutuhan operasional warung."
        action={
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Pembelian</span>
          </button>
        }
      />

      <div className="flex flex-wrap items-center gap-3">
        <SearchInput placeholder="Cari nama barang, supplier, atau kategori..." />
        <FilterSelect
          paramName="kategori"
          label="Kategori"
          options={PURCHASING_KATEGORI}
        />
      </div>

      {items.length === 0 ? (
        <EmptyState
          title="Belum ada transaksi pembelian"
          description="Sesuaikan filter pencarian atau tambahkan pembelian bahan baru."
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
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                  <span className="font-medium text-blue-600">
                    {item.supplier}
                  </span>
                  <span className="text-zinc-400">
                    · {formatTanggal(item.tanggalBeli)}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-lg text-xs font-medium bg-white text-zinc-700 border border-zinc-200/80 group-hover:bg-blue-50/90 group-hover:text-blue-900 group-hover:border-blue-200/80 transition-colors duration-300">
                    {item.kategori}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-semibold leading-snug text-zinc-900">
                  <span className="inline-block px-2.5 py-0.5 -mx-2.5 rounded-lg bg-transparent group-hover:bg-blue-100/70 group-hover:text-blue-950 transition-all duration-300 ease-out">
                    {item.namaBarang}
                  </span>
                </h3>

                <p className="text-sm text-zinc-600">
                  Kuantitas: {item.jumlah} {item.satuan}
                </p>
              </div>

              <div className="shrink-0 flex sm:flex-col sm:items-end justify-between gap-2">
                <p className="text-base font-bold text-zinc-900">
                  {formatRupiah(item.totalHarga)}
                </p>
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
        title={selected?.namaBarang ?? ""}
        subtitle={
          selected
            ? `${selected.supplier} · ${formatTanggal(selected.tanggalBeli)}`
            : undefined
        }
        onClose={() => setSelected(null)}
      >
        {selected && (
          <div className="space-y-4 text-sm text-zinc-700">
            <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-zinc-50 border border-zinc-200/70">
              <div>
                <p className="text-xs text-zinc-500">Total Biaya</p>
                <p className="text-base font-bold text-zinc-900 mt-0.5">
                  {formatRupiah(selected.totalHarga)}
                </p>
              </div>
              <div>
                <p className="text-xs text-zinc-500">Kuantitas</p>
                <p className="text-base font-semibold text-zinc-900 mt-0.5">
                  {selected.jumlah} {selected.satuan}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-zinc-100 text-zinc-700">
                Kategori: {selected.kategori}
              </span>
            </div>

            {selected.catatan && (
              <div className="space-y-1">
                <p className="text-xs font-medium text-zinc-500">Catatan</p>
                <p className="leading-relaxed">{selected.catatan}</p>
              </div>
            )}
          </div>
        )}
      </Modal>

      <Modal
        open={createOpen}
        title="Tambah Pembelian Baru"
        subtitle="Catat pengadaan bahan baku atau operasional warung."
        onClose={() => setCreateOpen(false)}
      >
        <form onSubmit={handleCreate} className="space-y-4">
          {formError && (
            <p className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
              {formError}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormField label="Nama Barang" required>
              <input
                type="text"
                required
                value={namaBarang}
                onChange={(e) => setNamaBarang(e.target.value)}
                placeholder="Contoh: Daging Babi Segar"
                className={FIELD_INPUT_CLASS}
              />
            </FormField>

            <FormField label="Supplier" required>
              <input
                type="text"
                required
                value={supplier}
                onChange={(e) => setSupplier(e.target.value)}
                placeholder="Contoh: Pasar Badung Segar"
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
                {PURCHASING_KATEGORI.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="Jumlah" required>
              <input
                type="number"
                min={1}
                required
                value={jumlah}
                onChange={(e) => setJumlah(e.target.value)}
                className={FIELD_INPUT_CLASS}
              />
            </FormField>

            <FormField label="Satuan" required>
              <select
                value={satuan}
                onChange={(e) => setSatuan(e.target.value)}
                className={FIELD_INPUT_CLASS}
              >
                {PURCHASING_SATUAN.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </FormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormField label="Total Harga (Rp)" required>
              <input
                type="number"
                min={1000}
                step={500}
                required
                value={totalHarga}
                onChange={(e) => setTotalHarga(e.target.value)}
                className={FIELD_INPUT_CLASS}
              />
            </FormField>

            <FormField label="Tanggal Beli" required>
              <input
                type="date"
                required
                value={tanggalBeli}
                onChange={(e) => setTanggalBeli(e.target.value)}
                className={FIELD_INPUT_CLASS}
              />
            </FormField>
          </div>

          <FormField label="Catatan (Opsional)">
            <input
              type="text"
              value={catatan}
              onChange={(e) => setCatatan(e.target.value)}
              placeholder="Detail pengiriman atau nomor nota"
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
              {submitting ? "Menyimpan..." : "Simpan Pembelian"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
