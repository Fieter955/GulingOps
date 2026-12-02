"use client";

import {
  ChefHat,
  LayoutDashboard,
  Megaphone,
  Menu,
  MessageSquareWarning,
  ShoppingBag,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Ringkasan", icon: LayoutDashboard },
  { href: "/konten", label: "Konten", icon: Megaphone },
  { href: "/resep", label: "Resep", icon: ChefHat },
  { href: "/complain", label: "Complain", icon: MessageSquareWarning },
  { href: "/purchasing", label: "Purchasing", icon: ShoppingBag },
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isRouteActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const renderLinks = (onNavigate?: () => void) => (
    <nav className="space-y-1">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const active = isRouteActive(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-colors duration-200 ${
              active
                ? "bg-blue-50 text-blue-700 font-semibold"
                : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100/70 font-medium"
            }`}
          >
            <Icon
              className={`w-4 h-4 shrink-0 ${
                active ? "text-blue-600" : "text-zinc-400"
              }`}
            />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-white flex flex-col lg:flex-row">
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 border-r border-zinc-200/80 bg-zinc-50/40 px-5 py-7 sticky top-0 h-screen">
        <div className="mb-8 px-2">
          <Link href="/" className="block group">
            <p className="text-xs font-medium text-blue-600">
              Pemantauan Operasional
            </p>
            <h1 className="text-lg font-bold tracking-tight text-zinc-900 mt-0.5">
              Warung Babi Guling
            </h1>
          </Link>
        </div>

        <div className="flex-1">{renderLinks()}</div>

        <div className="pt-6 border-t border-zinc-200/70 px-2">
          <p className="text-xs text-zinc-500">
            Sistem internal warung untuk memantau konten, resep, keluhan, dan
            pembelian bahan.
          </p>
        </div>
      </aside>

      <header className="lg:hidden sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-zinc-200/80 px-4 h-14 flex items-center justify-between">
        <Link href="/" className="font-bold text-base text-zinc-900">
          Warung Babi Guling
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigasi"
          className="p-2 rounded-lg text-zinc-600 hover:bg-zinc-100 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-14 z-30 bg-white border-b border-zinc-200 p-4 shadow-sm">
          {renderLinks(() => setMobileOpen(false))}
        </div>
      )}

      <main className="flex-1 min-w-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          {children}
        </div>
      </main>
    </div>
  );
}
