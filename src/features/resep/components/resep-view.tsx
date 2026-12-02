"use client";

import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { EmptyState, PageHeader } from "@/components/ui/empty-state";
import { FilterSelect } from "@/components/ui/filter-select";
import { FIELD_INPUT_CLASS, FormField } from "@/components/ui/form-field";
import { Modal } from "@/components/ui/modal";
import { SearchInput } from "@/components/ui/search-input";
import type { ResepRow } from "@/db/schema";
import { submitJsonPost } from "@/lib/client-submit";
import { splitLines } from "@/lib/format";
import { RESEP_KATEGORI } from "../validation";

interface ResepViewProps {
  items: ResepRow[];
}

export function ResepView({ items }: ResepViewProps) {
  const router = useRouter();
  const [selected, setSelected] = useState<ResepRow | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [namaMenu, setNamaMenu] = useState("");
  const [kategori, setKategori] = useState<string>(RESEP_KATEGORI[0]);
  const [porsi, setPorsi] = useState("20");
  const [waktuMasakMenit, setWaktuMasakMenit] = useState("60");
  const [bahan, setBahan] = useState("");
  const [langkah, setLangkah] = useState("");
  const [catatan, setCatatan] = useState("");

  const resetForm = () => {
    setNamaMenu("");
    setKategori(RESEP_KATEGORI[0]);
    setPorsi("20");
    setWaktuMasakMenit("60");
    setBahan("");
    setLangkah("");
    setCatatan("");
    setFormError(null);
  };

  const handleCreate = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setFormError(null);

    const result = await submitJsonPost<ResepRow>("/api/resep", {
      namaMenu,
      kategori,
      porsi: Number(porsi),
      waktuMasakMenit: Number(waktuMasakMenit),
      bahan,
      langkah,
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
        title="Daftar Resep"
        description="Standar takaran bahan dan langkah pengolahan dapur Warung Babi Guling."
        action={
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Resep</span>
          </button>
        }
      />

      <div className="flex flex-wrap items-center gap-3">
        <SearchInput placeholder="Cari nama menu atau bahan resep..." />
        <FilterSelect
          paramName="kategori"
          label="Kategori"
          options={RESEP_KATEGORI}
        />
      </div>

      {items.length === 0 ? (
        <EmptyState
          title="Belum ada resep ditemukan"
          description="Sesuaikan filter pencarian atau tambahkan standar resep baru."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {items.map((item) => {
            const bahanPreview = splitLines(item.bahan).slice(0, 3);
            return (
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
                    <span className="text-xs font-medium text-zinc-500">
                      {item.waktuMasakMenit} menit
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-zinc-900 leading-snug">
                    <span className="inline-block px-2.5 py-0.5 -mx-2.5 rounded-lg bg-transparent group-hover:bg-blue-100/70 group-hover:text-blue-950 transition-all duration-300 ease-out">
                      {item.namaMenu}
                    </span>
                  </h3>

                  <ul className="space-y-1 text-sm text-zinc-600 list-disc list-inside">
                    {bahanPreview.map((line, index) => (
                      <li key={index} className="truncate">
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-zinc-200/60 w-full flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white text-zinc-700 border border-zinc-200/80 group-hover:bg-blue-50/90 group-hover:text-blue-900 group-hover:border-blue-200/80 transition-colors duration-300">
                    {item.porsi} porsi
                  </span>
                  <span className="text-xs font-medium text-zinc-500 group-hover:text-blue-700 transition-colors">
                    Buka resep
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      <Modal
        open={Boolean(selected)}
        title={selected?.namaMenu ?? ""}
        subtitle={
          selected
            ? `${selected.kategori} · ${selected.porsi} porsi · ${selected.waktuMasakMenit} menit`
            : undefined
        }
        onClose={() => setSelected(null)}
      >
        {selected && (
          <div className="space-y-5 text-sm text-zinc-700">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wide">
                Bahan-bahan
              </p>
              <ul className="space-y-1.5 list-disc list-outside pl-4 text-zinc-700">
                {splitLines(selected.bahan).map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wide">
                Langkah Pengolahan
              </p>
              <ol className="space-y-2 list-decimal list-outside pl-4 text-zinc-700">
                {splitLines(selected.langkah).map((step, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            {selected.catatan && (
              <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200/70">
                <p className="text-xs font-medium text-zinc-500 mb-1">
                  Catatan Dapur
                </p>
                <p className="text-zinc-700 leading-relaxed">
                  {selected.catatan}
                </p>
              </div>
            )}
          </div>
        )}
      </Modal>

      <Modal
        open={createOpen}
        title="Tambah Resep Baru"
        subtitle="Simpan standar takaran dan langkah memasak baru."
        onClose={() => setCreateOpen(false)}
      >
        <form onSubmit={handleCreate} className="space-y-4">
          {formError && (
            <p className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
              {formError}
            </p>
          )}

          <FormField label="Nama Menu" required>
            <input
              type="text"
              required
              value={namaMenu}
              onChange={(e) => setNamaMenu(e.target.value)}
              placeholder="Contoh: Sate Lilit Babi Khas Klungkung"
              className={FIELD_INPUT_CLASS}
            />
          </FormField>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <FormField label="Kategori" required>
              <select
                value={kategori}
                onChange={(e) => setKategori(e.target.value)}
                className={FIELD_INPUT_CLASS}
              >
                {RESEP_KATEGORI.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="Jumlah Porsi" required>
              <input
                type="number"
                min={1}
                required
                value={porsi}
                onChange={(e) => setPorsi(e.target.value)}
                className={FIELD_INPUT_CLASS}
              />
            </FormField>

            <FormField label="Waktu Masak (Menit)" required>
              <input
                type="number"
                min={1}
                required
                value={waktuMasakMenit}
                onChange={(e) => setWaktuMasakMenit(e.target.value)}
                className={FIELD_INPUT_CLASS}
              />
            </FormField>
          </div>

          <FormField label="Daftar Bahan (1 baris per bahan)" required>
            <textarea
              required
              rows={4}
              value={bahan}
              onChange={(e) => setBahan(e.target.value)}
              placeholder={"1 kg daging giling\n200 gr kelapa parut"}
              className={FIELD_INPUT_CLASS}
            />
          </FormField>

          <FormField label="Langkah Memasak (1 baris per langkah)" required>
            <textarea
              required
              rows={4}
              value={langkah}
              onChange={(e) => setLangkah(e.target.value)}
              placeholder={"Campur daging dengan bumbu\nLilitkan pada batang serai lalu bakar"}
              className={FIELD_INPUT_CLASS}
            />
          </FormField>

          <FormField label="Catatan Dapur (Opsional)">
            <input
              type="text"
              value={catatan}
              onChange={(e) => setCatatan(e.target.value)}
              placeholder="Tips suhu api atau penyimpanan"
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
              {submitting ? "Menyimpan..." : "Simpan Resep"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
