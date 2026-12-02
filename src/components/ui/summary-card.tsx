import Link from "next/link";

interface SummaryCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  href: string;
  tag: string;
}

export function SummaryCard({
  title,
  value,
  subtitle,
  href,
  tag,
}: SummaryCardProps) {
  return (
    <Link
      href={href}
      className="group p-6 rounded-2xl bg-zinc-50/70 border border-zinc-200/70 hover:bg-blue-50/30 hover:border-blue-300/80 hover:shadow-xs transition-all duration-300 ease-out flex flex-col justify-between gap-4 text-left"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium text-blue-600">{title}</span>
        <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white text-zinc-700 border border-zinc-200/80 group-hover:bg-blue-50/90 group-hover:text-blue-900 group-hover:border-blue-200/80 transition-colors duration-300">
          {tag}
        </span>
      </div>

      <div>
        <p className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900">
          <span className="inline-block px-2.5 py-0.5 -mx-2.5 rounded-lg bg-transparent group-hover:bg-blue-100/70 group-hover:text-blue-950 transition-all duration-300 ease-out">
            {value}
          </span>
        </p>
        <p className="text-xs sm:text-sm text-zinc-500 mt-1.5">{subtitle}</p>
      </div>
    </Link>
  );
}
