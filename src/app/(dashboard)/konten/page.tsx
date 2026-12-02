import { Suspense } from "react";
import { KontenView } from "@/features/konten/components/konten-view";
import { listKonten } from "@/features/konten/queries";
import { pickParam, RawSearchParams } from "@/lib/search-params";

export const dynamic = "force-dynamic";

interface KontenPageProps {
  searchParams: Promise<RawSearchParams>;
}

export default async function KontenPage({ searchParams }: KontenPageProps) {
  const params = await searchParams;
  const items = await listKonten({
    q: pickParam(params, "q"),
  }).catch((error) => {
    console.error("Gagal memuat halaman konten:", error);
    return [];
  });

  return (
    <Suspense fallback={<div className="text-sm text-zinc-500">Memuat...</div>}>
      <KontenView items={items} />
    </Suspense>
  );
}
