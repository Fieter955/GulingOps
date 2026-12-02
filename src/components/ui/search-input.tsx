"use client";

import { Search, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";

interface SearchInputProps {
  placeholder: string;
  paramName?: string;
}

export function SearchInput({
  placeholder,
  paramName = "q",
}: SearchInputProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const initialValue = searchParams.get(paramName) ?? "";
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const currentParam = searchParams.get(paramName) ?? "";
      if (value === currentParam) {
        return;
      }

      const nextParams = new URLSearchParams(searchParams.toString());
      if (value.trim()) {
        nextParams.set(paramName, value.trim());
      } else {
        nextParams.delete(paramName);
      }

      const queryString = nextParams.toString();
      const targetUrl = queryString ? `${pathname}?${queryString}` : pathname;
      startTransition(() => {
        router.replace(targetUrl, { scroll: false });
      });
    }, 280);

    return () => clearTimeout(timer);
  }, [value, paramName, pathname, router, searchParams]);

  return (
    <div className="relative flex-1 min-w-[220px]">
      <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-10 pr-9 py-2.5 rounded-xl text-sm bg-zinc-50/70 border border-zinc-200/80 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-blue-300 transition-colors"
      />
      {value && !isPending && (
        <button
          type="button"
          onClick={() => setValue("")}
          aria-label="Hapus pencarian"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      )}
      {isPending && (
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-blue-600">
          Memuat
        </span>
      )}
    </div>
  );
}
