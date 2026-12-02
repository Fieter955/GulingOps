import { Suspense } from "react";
import { PurchasingView } from "@/features/purchasing/components/purchasing-view";
import { listPurchasing } from "@/features/purchasing/queries";
import { pickParam, RawSearchParams } from "@/lib/search-params";

export const dynamic = "force-dynamic";

interface PurchasingPageProps {
  searchParams: Promise<RawSearchParams>;
}

export default async function PurchasingPage({
  searchParams,
}: PurchasingPageProps) {
  const params = await searchParams;
  const items = await listPurchasing({
    q: pickParam(params, "q"),
    kategori: pickParam(params, "kategori"),
  }).catch((error) => {
    console.error("Gagal memuat halaman purchasing:", error);
    return [];
  });

  return (
    <Suspense fallback={<div className="text-sm text-zinc-500">Memuat...</div>}>
      <PurchasingView items={items} />
    </Suspense>
  );
}
