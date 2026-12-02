import { Suspense } from "react";
import { ResepView } from "@/features/resep/components/resep-view";
import { listResep } from "@/features/resep/queries";
import { pickParam, RawSearchParams } from "@/lib/search-params";

export const dynamic = "force-dynamic";

interface ResepPageProps {
  searchParams: Promise<RawSearchParams>;
}

export default async function ResepPage({ searchParams }: ResepPageProps) {
  const params = await searchParams;
  const items = await listResep({
    q: pickParam(params, "q"),
    kategori: pickParam(params, "kategori"),
  }).catch((error) => {
    console.error("Gagal memuat halaman resep:", error);
    return [];
  });

  return (
    <Suspense fallback={<div className="text-sm text-zinc-500">Memuat...</div>}>
      <ResepView items={items} />
    </Suspense>
  );
}
