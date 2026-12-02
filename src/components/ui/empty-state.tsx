interface EmptyStateProps {
  title: string;
  description: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="p-10 rounded-2xl bg-zinc-50/70 border border-zinc-200/70 text-center space-y-1.5">
      <h3 className="text-base font-semibold text-zinc-900">{title}</h3>
      <p className="text-sm text-zinc-500 max-w-md mx-auto">{description}</p>
    </div>
  );
}

interface PageHeaderProps {
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function PageHeader({ title, description, action }: PageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-zinc-100">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900">
          {title}
        </h2>
        <p className="text-sm sm:text-base text-zinc-500 mt-1.5">
          {description}
        </p>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
