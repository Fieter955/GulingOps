import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Warung Babi Guling — Dashboard Pemantauan",
  description:
    "Dashboard operasional Warung Babi Guling untuk memantau konten, resep, complain pelanggan, dan purchasing.",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={plusJakarta.variable}>
      <body className="min-h-screen bg-white text-zinc-900 antialiased selection:bg-blue-50 selection:text-blue-900 font-sans">
        {children}
      </body>
    </html>
  );
}
