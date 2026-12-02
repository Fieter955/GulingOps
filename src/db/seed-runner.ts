import { count } from "drizzle-orm";
import { db } from "./index";
import { complain, konten, purchasing, resep } from "./schema";

async function seedKonten() {
  const [{ total }] = await db.select({ total: count() }).from(konten);
  if (total > 0) return;

  await db.insert(konten).values([
    {
      judul: "Proses Panggang Kulit Renyah Pagi Hari",
      kategori: "Behind The Scene",
      deskripsi:
        "Video reel proses pemanggangan babi guling dengan bara api kelapa sejak pukul 04.30 WITA hingga kulit berwarna keemasan dan renyah.",
      tautan: "https://instagram.com/warungbg/reel/kulit-renyah",
      tanggalPublikasi: "2026-11-24",
    },
    {
      judul: "Paket Nasi Babi Guling Spesial Akhir Pekan",
      kategori: "Promo",
      deskripsi:
        "Promosi paket komplit berisi daging panggang, kulit garing, lawar merah, sate lilit, urutan, dan kuah balung hangat.",
      tautan: "https://tiktok.com/@warungbg/video/paket-spesial",
      tanggalPublikasi: "2026-11-26",
    },
    {
      judul: "Rahasia Base Genep Bali yang Meresap Sempurna",
      kategori: "Edukasi Menu",
      deskripsi:
        "Penjelasan singkat 15 rempah segar khas Bali yang dirajang halus sebelum dimasukkan ke dalam rongga daging.",
      tautan: "https://youtube.com/shorts/base-genep-bali",
      tanggalPublikasi: "2026-12-02",
    },
    {
      judul: "Ulasan Pelanggan Wisatawan di Ubud",
      kategori: "Testimoni",
      deskripsi:
        "Kompilasi tanggapan pelanggan makan siang yang memuji keseimbangan rasa sambal matah dan keempukan daging.",
      tautan: "https://instagram.com/warungbg/p/ulasan-pelanggan",
      tanggalPublikasi: "2026-11-28",
    },
    {
      judul: "Pre-Order Hampers Babi Guling Natal dan Tahun Baru",
      kategori: "Promo",
      deskripsi:
        "Poster katalog hampers porsi keluarga lengkap dengan sambal embe dan sambal matah kemasan toples terpisah.",
      tautan: null,
      tanggalPublikasi: "2026-12-05",
    },
  ]);
}

async function seedResep() {
  const [{ total }] = await db.select({ total: count() }).from(resep);
  if (total > 0) return;

  await db.insert(resep).values([
    {
      namaMenu: "Babi Guling Komplit Base Genep",
      kategori: "Menu Utama",
      porsi: 45,
      waktuMasakMenit: 240,
      bahan: [
        "1 ekor babi muda bersih (sekitar 22 kg)",
        "1.5 kg bawang merah",
        "750 gr bawang putih",
        "400 gr kunyit segar",
        "350 gr lengkuas muda",
        "300 gr kencur & jahe",
        "200 gr kemiri sangrai",
        "150 gr cabai rawit merah",
        "10 batang serai memarkan",
        "Air kelapa & kunyit parut untuk olesan kulit",
      ].join("\n"),
      langkah: [
        "Rajang halus seluruh bumbu base genep lalu tumis hingga harum dan matang merata.",
        "Lumuri bagian dalam rongga dengan bumbu base genep, daun singkong rebus, dan serai lalu jahit rapat.",
        "Olesi permukaan kulit dengan air kunyit dan air kelapa secara merata.",
        "Panggang sambil diputar konstan di atas bara sabut dan tempurung kelapa selama 3.5 hingga 4 jam.",
        "Diamkan 15 menit setelah matang sebelum dipotong agar sari daging tetap terjaga.",
      ].join("\n"),
      catatan:
        "Jaga jarak bara tetap stabil di awal agar kulit tidak cepat gosong sebelum daging matang.",
    },
    {
      namaMenu: "Sambal Matah Kecombrang",
      kategori: "Sambal & Pelengkap",
      porsi: 30,
      waktuMasakMenit: 20,
      bahan: [
        "600 gr bawang merah iris tipis",
        "250 gr cabai rawit merah iris serong",
        "8 batang serai bagian putih iris halus",
        "4 kuntum bunga kecombrang iris tipis",
        "15 lembar daun jeruk buang tulang daunnya",
        "250 ml minyak kelapa asli hangat",
        "4 buah jeruk limau",
        "Garam laut dan terasi bakar secukupnya",
      ].join("\n"),
      langkah: [
        "Campur bawang merah, cabai, serai, kecombrang, dan daun jeruk dalam wadah stainless.",
        "Remas lembut bersama garam dan terasi bakar agar aroma keluar tanpa membuat bawang layu.",
        "Siram dengan minyak kelapa hangat lalu aduk cepat hingga merata.",
        "Tambahkan perasan jeruk limau sesaat sebelum disajikan.",
      ].join("\n"),
      catatan:
        "Buat dalam dua batch pagi dan siang agar kesegaran bawang dan kecombrang tetap prima.",
    },
    {
      namaMenu: "Lawar Merah Nangka Muda",
      kategori: "Sambal & Pelengkap",
      porsi: 35,
      waktuMasakMenit: 50,
      bahan: [
        "2 kg nangka muda rebus dan cacah halus",
        "500 gr kelapa setengah tua parut sangrai",
        "400 gr daging babi cincang rebus",
        "300 gr kacang panjang iris tipis",
        "350 gr bumbu base genep matang",
        "Bawang goreng dan garam secukupnya",
      ].join("\n"),
      langkah: [
        "Tumis bumbu base genep bersama daging cincang hingga meresap.",
        "Campurkan nangka muda cacah, kacang panjang, dan kelapa parut dalam baskom besar.",
        "Aduk merata bersama bumbu tumis dan bawang goreng hingga tercampur rata.",
        "Koreksi rasa sebelum dipindahkan ke wadah saji.",
      ].join("\n"),
      catatan:
        "Pastikan air rebusan nangka diperas tuntas agar lawar tidak mudah basi.",
    },
    {
      namaMenu: "Kuah Balung Lobak",
      kategori: "Menu Utama",
      porsi: 40,
      waktuMasakMenit: 95,
      bahan: [
        "3 kg tulang balung babi potong sedang",
        "1 kg lobak putih kupas potong dadu",
        "250 gr bumbu kuah base genep",
        "6 lembar daun salam",
        "4 liter air matang",
        "Garam, merica putih, dan seledri secukupnya",
      ].join("\n"),
      langkah: [
        "Rebus tulang balung selama 10 menit, buang air rebusan pertama untuk menghilangkan kotoran.",
        "Didihkan kembali dengan 4 liter air bersih menggunakan api kecil selama 60 menit.",
        "Masukkan bumbu kuah dan daun salam, lanjutkan memasak hingga kaldu gurih.",
        "Masukkan potongan lobak 15 menit sebelum api dimatikan.",
      ].join("\n"),
      catatan:
        "Sajikan dalam kondisi panas dengan taburan seledri dan bawang goreng.",
    },
  ]);
}

async function seedComplain() {
  const [{ total }] = await db.select({ total: count() }).from(complain);
  if (total > 0) return;

  await db.insert(complain).values([
    {
      namaPelanggan: "Made Wijaya",
      kategori: "Rasa & Suhu",
      tingkat: "Sedang",
      status: "Selesai",
      deskripsi:
        "Pesanan take away pukul 14.30 mendapat kulit babi yang sudah kurang garing.",
      tindakLanjut:
        "Kulit dikemas terpisah dalam kantong kertas berventilasi dan pelanggan diberi porsi pengganti.",
      tanggalKejadian: "2026-11-22",
    },
    {
      namaPelanggan: "Siska Pratama",
      kategori: "Waktu Tunggu",
      tingkat: "Tinggi",
      status: "Diproses",
      deskripsi:
        "Antrean ojek online saat jam makan siang menunggu hingga 28 menit tanpa pembaruan estimasi.",
      tindakLanjut:
        "Menambah 1 petugas khusus packing pesanan online di jam 11.30 sampai 13.30.",
      tanggalKejadian: "2026-11-25",
    },
    {
      namaPelanggan: "Budi Santoso",
      kategori: "Porsi & Kelengkapan",
      tingkat: "Rendah",
      status: "Selesai",
      deskripsi:
        "Pesanan 2 kotak nasi spesial lupa disertai kuah balung terpisah.",
      tindakLanjut:
        "Mengirim ulang kuah tambahan melalui kurir internal dan melakukan pengecekan ulang checklist packing.",
      tanggalKejadian: "2026-11-27",
    },
    {
      namaPelanggan: "Ni Luh Sari",
      kategori: "Pengemasan",
      tingkat: "Sedang",
      status: "Baru",
      deskripsi:
        "Tutup cup sambal matah sedikit rembes saat perjalanan pengiriman jarak jauh.",
      tindakLanjut:
        "Evaluasi penggantian cup sambal ke model lock lid mulai minggu depan.",
      tanggalKejadian: "2026-11-29",
    },
  ]);
}

async function seedPurchasing() {
  const [{ total }] = await db.select({ total: count() }).from(purchasing);
  if (total > 0) return;

  await db.insert(purchasing).values([
    {
      namaBarang: "Babi Muda Utuh Kualitas A",
      supplier: "Peternakan Gianyar Jaya",
      kategori: "Daging & Protein",
      jumlah: 44,
      satuan: "kg",
      totalHarga: 3080000,
      tanggalBeli: "2026-11-26",
      catatan: "Untuk stok panggang hari Jumat dan Sabtu pagi (2 ekor).",
    },
    {
      namaBarang: "Bawang Merah & Bawang Putih Kupas",
      supplier: "Pasar Badung Segar",
      kategori: "Bumbu & Rempah",
      jumlah: 25,
      satuan: "kg",
      totalHarga: 925000,
      tanggalBeli: "2026-11-27",
      catatan:
        "Kualitas kering bagus untuk stok bumbu base genep dan sambal matah.",
    },
    {
      namaBarang: "Box Kertas Food Grade + Cup Sambal",
      supplier: "Bali Kemasan Mandiri",
      kategori: "Kemasan",
      jumlah: 500,
      satuan: "pcs",
      totalHarga: 675000,
      tanggalBeli: "2026-11-28",
      catatan: "Pengiriman gelombang kedua bulan November.",
    },
    {
      namaBarang: "Gas LPG 12 Kg + Sabut Kelapa Kering",
      supplier: "Agen Energi Denpasar",
      kategori: "Gas & Operasional",
      jumlah: 6,
      satuan: "tabung",
      totalHarga: 1290000,
      tanggalBeli: "2026-11-30",
      catatan: "Jadwal antar pukul 08.00 WITA.",
    },
  ]);
}

export async function seedAll() {
  await seedKonten();
  await seedResep();
  await seedComplain();
  await seedPurchasing();
}
