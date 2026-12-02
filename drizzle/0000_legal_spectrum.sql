CREATE TABLE "complain" (
	"id" serial PRIMARY KEY NOT NULL,
	"nama_pelanggan" text NOT NULL,
	"kategori" text NOT NULL,
	"tingkat" text NOT NULL,
	"status" text NOT NULL,
	"deskripsi" text NOT NULL,
	"tindak_lanjut" text,
	"tanggal_kejadian" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "konten" (
	"id" serial PRIMARY KEY NOT NULL,
	"judul" text NOT NULL,
	"platform" text NOT NULL,
	"kategori" text NOT NULL,
	"status" text NOT NULL,
	"deskripsi" text NOT NULL,
	"tautan" text,
	"tanggal_publikasi" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "purchasing" (
	"id" serial PRIMARY KEY NOT NULL,
	"nama_barang" text NOT NULL,
	"supplier" text NOT NULL,
	"kategori" text NOT NULL,
	"jumlah" integer NOT NULL,
	"satuan" text NOT NULL,
	"total_harga" integer NOT NULL,
	"status" text NOT NULL,
	"tanggal_beli" text NOT NULL,
	"catatan" text,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "resep" (
	"id" serial PRIMARY KEY NOT NULL,
	"nama_menu" text NOT NULL,
	"kategori" text NOT NULL,
	"porsi" integer NOT NULL,
	"waktu_masak_menit" integer NOT NULL,
	"bahan" text NOT NULL,
	"langkah" text NOT NULL,
	"catatan" text,
	"created_at" timestamp DEFAULT now() NOT NULL
);
