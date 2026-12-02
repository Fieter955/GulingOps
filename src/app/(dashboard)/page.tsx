import Link from "next/link";
import { PageHeader } from "@/components/ui/empty-state";
import { SummaryCard } from "@/components/ui/summary-card";
import { ComplainCharts } from "@/features/complain/components/complain-charts";
import { getDummyComplainAnalytics } from "@/features/complain/dummy-chart-data";
import { countComplain, listComplain } from "@/features/complain/queries";
import { countKonten, listKonten } from "@/features/konten/queries";
import { getPurchasingSummary } from "@/features/purchasing/queries";
import { countResep } from "@/features/resep/queries";
import { formatRupiah, formatTanggal } from "@/lib/format";

export const dynamic = "force-dynamic";

async function loadOverviewData() {
  try {
    const [
      totalKonten,
      totalResep,
      totalComplain,
      purchasingSummary,
      recentKonten,
      recentComplain,
    ] = await Promise.all([
      countKonten(),
      countResep(),
      countComplain(),
      getPurchasingSummary(),
      listKonten(),
      listComplain(),
    ]);

    return {
      dbConnected: true,
      totalKonten,
      totalResep,
      totalComplain,
      purchasingSummary,
      recentKonten: recentKonten.slice(0, 3),
      recentComplain: recentComplain.slice(0, 3),
    };
  } catch (error) {
    console.error("Gagal memuat ringkasan dashboard:", error);
    return {
      dbConnected: false,
      totalKonten: 0,
      totalResep: 0,
      totalComplain: 0,
      purchasingSummary: { totalTransaksi: 0, totalPengeluaran: 0 },
      recentKonten: [],
      recentComplain: [],
    };
  }
}

export default async function DashboardOverviewPage() {
  const overview = await loadOverviewData();
  const analytics = getDummyComplainAnalytics();

  return (
    <div className="space-y-8">
      <PageHeader
        title="Ringkasan Warung"
        description="Pantau aktivitas konten, resep dapur, keluhan pelanggan, dan pengadaan bahan baku dalam satu tempat."
      />

      {!overview.dbConnected && (
        <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-sm text-amber-900">
          Database PostgreSQL belum terhubung. Jalankan{" "}
          <code className="px-1.5 py-0.5 rounded bg-white border border-amber-200 text-xs">
            docker compose up -d
          </code>{" "}
          lalu{" "}
          <code className="px-1.5 py-0.5 rounded bg-white border border-amber-200 text-xs">
            npm run db:push && npm run db:seed
          </code>{" "}
          untuk menampilkan data dari database.
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <SummaryCard
          title="Konten"
          value={overview.totalKonten}
          subtitle="Materi promosi & edukasi"
          href="/konten"
          tag="Kelola"
        />
        <SummaryCard
          title="Resep"
          value={overview.totalResep}
          subtitle="Standar menu & bumbu"
          href="/resep"
          tag="Lihat"
        />
        <SummaryCard
          title="Complain"
          value={overview.totalComplain}
          subtitle="Laporan layanan pelanggan"
          href="/complain"
          tag="Pantau"
        />
        <SummaryCard
          title="Purchasing"
          value={formatRupiah(overview.purchasingSummary.totalPengeluaran)}
          subtitle={`${overview.purchasingSummary.totalTransaksi} transaksi tercatat`}
          href="/purchasing"
          tag="Belanja"
        />
      </div>

      <ComplainCharts analytics={analytics} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-zinc-900">
              Konten Terbaru
            </h3>
            <Link
              href="/konten"
              className="text-xs font-medium text-blue-600 hover:text-blue-700"
            >
              Lihat semua
            </Link>
          </div>

          <div className="space-y-3">
            {overview.recentKonten.length === 0 ? (
              <p className="text-sm text-zinc-500 p-5 rounded-2xl bg-zinc-50/70 border border-zinc-200/70">
                Belum ada data konten.
              </p>
            ) : (
              overview.recentKonten.map((item) => (
                <Link
                  key={item.id}
                  href={`/konten?q=${encodeURIComponent(item.judul)}`}
                  className="block group p-5 rounded-2xl bg-zinc-50/70 border border-zinc-200/70 hover:bg-blue-50/30 hover:border-blue-300/80 transition-all duration-300 ease-out space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-blue-600">
                      {item.kategori}
                    </span>
                    <span className="text-zinc-500">
                      {formatTanggal(item.tanggalPublikasi)}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-zinc-900">
                    <span className="inline-block px-2.5 py-0.5 -mx-2.5 rounded-lg bg-transparent group-hover:bg-blue-100/70 group-hover:text-blue-950 transition-all duration-300 ease-out">
                      {item.judul}
                    </span>
                  </p>
                </Link>
              ))
            )}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-zinc-900">
              Complain Terbaru
            </h3>
            <Link
              href="/complain"
              className="text-xs font-medium text-blue-600 hover:text-blue-700"
            >
              Lihat semua
            </Link>
          </div>

          <div className="space-y-3">
            {overview.recentComplain.length === 0 ? (
              <p className="text-sm text-zinc-500 p-5 rounded-2xl bg-zinc-50/70 border border-zinc-200/70">
                Belum ada data complain.
              </p>
            ) : (
              overview.recentComplain.map((item) => (
                <Link
                  key={item.id}
                  href="/complain"
                  className="block group p-5 rounded-2xl bg-zinc-50/70 border border-zinc-200/70 hover:bg-blue-50/30 hover:border-blue-300/80 transition-all duration-300 ease-out space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-blue-600">
                      {item.kategori} · {item.status}
                    </span>
                    <span className="text-zinc-500">
                      {formatTanggal(item.tanggalKejadian)}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-zinc-900">
                    <span className="inline-block px-2.5 py-0.5 -mx-2.5 rounded-lg bg-transparent group-hover:bg-blue-100/70 group-hover:text-blue-950 transition-all duration-300 ease-out">
                      {item.namaPelanggan}
                    </span>
                  </p>
                  <p className="text-xs text-zinc-600 line-clamp-1">
                    {item.deskripsi}
                  </p>
                </Link>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
