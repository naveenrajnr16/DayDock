export default function MetricCard({ title, value, icon: Icon, subtitle }) {
  return (
    <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 transition-colors">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
          {title}
        </p>
        {Icon && <Icon className="w-4 h-4 text-zinc-400 dark:text-zinc-500 shrink-0" />}
      </div>
      <div className="mt-2 flex items-baseline gap-2">
        <p className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 tabular-nums">
          {value}
        </p>
        {subtitle && (
          <span className="text-xs text-zinc-500 dark:text-zinc-400">{subtitle}</span>
        )}
      </div>
    </div>
  );
}
