export interface MonthlyComplainPoint {
  bulan: string;
  jumlah: number;
  terselesaikan: number;
}

export interface CategoryComplainPoint {
  kategori: string;
  jumlah: number;
}

export interface DummyComplainAnalytics {
  bulanan: MonthlyComplainPoint[];
  perKategori: CategoryComplainPoint[];
  totalEnamBulan: number;
  rataRataBulanan: number;
}

const DUMMY_COMPLAIN_MONTHLY: MonthlyComplainPoint[] = [
  { bulan: "Jun", jumlah: 14, terselesaikan: 13 },
  { bulan: "Jul", jumlah: 18, terselesaikan: 17 },
  { bulan: "Agu", jumlah: 12, terselesaikan: 12 },
  { bulan: "Sep", jumlah: 16, terselesaikan: 15 },
  { bulan: "Okt", jumlah: 11, terselesaikan: 11 },
  { bulan: "Nov", jumlah: 9, terselesaikan: 8 },
];

const DUMMY_COMPLAIN_CATEGORIES: CategoryComplainPoint[] = [
  { kategori: "Waktu Tunggu", jumlah: 26 },
  { kategori: "Rasa & Suhu", jumlah: 19 },
  { kategori: "Pengemasan", jumlah: 15 },
  { kategori: "Porsi & Kelengkapan", jumlah: 12 },
  { kategori: "Pelayanan", jumlah: 8 },
];

export function getDummyComplainAnalytics(): DummyComplainAnalytics {
  const totalEnamBulan = DUMMY_COMPLAIN_MONTHLY.reduce(
    (sum, item) => sum + item.jumlah,
    0
  );
  const rataRataBulanan = Math.round(
    totalEnamBulan / DUMMY_COMPLAIN_MONTHLY.length
  );

  return {
    bulanan: DUMMY_COMPLAIN_MONTHLY,
    perKategori: DUMMY_COMPLAIN_CATEGORIES,
    totalEnamBulan,
    rataRataBulanan,
  };
}
