"use client";

import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { DummyComplainAnalytics } from "../dummy-chart-data";

interface ComplainChartsProps {
  analytics: DummyComplainAnalytics;
}

export function ComplainCharts({ analytics }: ComplainChartsProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="group p-6 rounded-2xl bg-zinc-50/70 border border-zinc-200/70 hover:bg-blue-50/30 hover:border-blue-300/80 transition-all duration-300 ease-out space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-zinc-900">
              <span className="inline-block px-2.5 py-0.5 -mx-2.5 rounded-lg bg-transparent group-hover:bg-blue-100/70 group-hover:text-blue-950 transition-all duration-300 ease-out">
                Tren Complain Bulanan
              </span>
            </h3>
            <p className="text-xs sm:text-sm text-zinc-500 mt-1">
              Total {analytics.totalEnamBulan} keluhan dalam 6 bulan terakhir (data
              simulasi)
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white text-zinc-700 border border-zinc-200/80 group-hover:bg-blue-50/90 group-hover:text-blue-900 group-hover:border-blue-200/80 transition-colors duration-300 shrink-0">
            Rata-rata {analytics.rataRataBulanan}/bln
          </span>
        </div>

        <div className="h-64 w-full">
          {mounted ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={analytics.bulanan}
                margin={{ top: 8, right: 12, left: -18, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="complainFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e4e4e7"
                />
                <XAxis
                  dataKey="bulan"
                  tick={{ fill: "#71717a", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: "#71717a", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #e4e4e7",
                    backgroundColor: "#ffffff",
                    fontSize: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="jumlah"
                  name="Total Complain"
                  stroke="#2563eb"
                  strokeWidth={2}
                  fill="url(#complainFill)"
                />
                <Area
                  type="monotone"
                  dataKey="terselesaikan"
                  name="Terselesaikan"
                  stroke="#60a5fa"
                  strokeWidth={2}
                  fill="transparent"
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full w-full rounded-xl bg-zinc-100/70" />
          )}
        </div>
      </div>

      <div className="group p-6 rounded-2xl bg-zinc-50/70 border border-zinc-200/70 hover:bg-blue-50/30 hover:border-blue-300/80 transition-all duration-300 ease-out space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-zinc-900">
              <span className="inline-block px-2.5 py-0.5 -mx-2.5 rounded-lg bg-transparent group-hover:bg-blue-100/70 group-hover:text-blue-950 transition-all duration-300 ease-out">
                Complain per Kategori
              </span>
            </h3>
            <p className="text-xs sm:text-sm text-zinc-500 mt-1">
              Distribusi kendala layanan pelanggan (data simulasi)
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white text-zinc-700 border border-zinc-200/80 group-hover:bg-blue-50/90 group-hover:text-blue-900 group-hover:border-blue-200/80 transition-colors duration-300 shrink-0">
            5 Kategori
          </span>
        </div>

        <div className="h-64 w-full">
          {mounted ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={analytics.perKategori}
                layout="vertical"
                margin={{ top: 4, right: 16, left: 16, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={false}
                  stroke="#e4e4e7"
                />
                <XAxis
                  type="number"
                  allowDecimals={false}
                  tick={{ fill: "#71717a", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="kategori"
                  width={120}
                  tick={{ fill: "#3f3f46", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #e4e4e7",
                    backgroundColor: "#ffffff",
                    fontSize: "12px",
                  }}
                />
                <Bar
                  dataKey="jumlah"
                  name="Jumlah Complain"
                  fill="#3b82f6"
                  radius={[0, 8, 8, 0]}
                  barSize={20}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full w-full rounded-xl bg-zinc-100/70" />
          )}
        </div>
      </div>
    </div>
  );
}
