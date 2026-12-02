"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

interface FilterSelectProps {
  paramName: string;
  label: string;
  options: readonly string[];
}

export function FilterSelect({ paramName, label, options }: FilterSelectProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const currentValue = searchParams.get(paramName) ?? "all";

  const handleChange = (nextValue: string) => {
    const nextParams = new URLSearchParams(searchParams.toString());
    if (nextValue === "all") {
      nextParams.delete(paramName);
    } else {
      nextParams.set(paramName, nextValue);
    }

    const queryString = nextParams.toString();
    const targetUrl = queryString ? `${pathname}?${queryString}` : pathname;
    startTransition(() => {
      router.replace(targetUrl, { scroll: false });
    });
  };

  return (
    <select
      aria-label={label}
      value={currentValue}
      disabled={isPending}
      onChange={(e) => handleChange(e.target.value)}
      className="px-3.5 py-2.5 rounded-xl text-sm bg-zinc-50/70 border border-zinc-200/80 text-zinc-700 focus:outline-none focus:bg-white focus:border-blue-300 transition-colors cursor-pointer"
    >
      <option value="all">{label}: Semua</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}
