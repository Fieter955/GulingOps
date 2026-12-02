import { Suspense } from "react";
import { ComplainView } from "@/features/complain/components/complain-view";
import { getDummyComplainAnalytics } from "@/features/complain/dummy-chart-data";
import { listComplain } from "@/features/complain/queries";
import { pickParam, RawSearchParams } from "@/lib/search-params";

export const dynamic = "force-dynamic";

interface ComplainPageProps {
  searchParams: Promise<RawSearchParams>;
}

export default async function ComplainPage({
  searchParams,
}: ComplainPageProps) {
  const params = await searchParams;
  const analytics = getDummyComplainAnalytics();
  const items = await listComplain({
    q: pickParam(params, "q"),
    kategori: pickParam(params, "kategori"),
    status: pickParam(params, "status"),
  }).catch((error) => {
    console.error("Gagal memuat halaman complain:", error);
    return [];
  });

  return (
    <Suspense fallback={<div className="text-sm text-zinc-500">Memuat...</div>}>
      <ComplainView items={items} analytics={analytics} />
    </Suspense>
  );
}
