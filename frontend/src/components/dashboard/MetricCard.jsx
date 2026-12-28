export default function MetricCard({
  title,
  value,
  icon: Icon,
  tintClass = 'bg-[#0071E3]/10 text-[#0071E3] dark:bg-[#0A84FF]/15 dark:text-[#409CFF]',
}) {
  return (
    <div className="rounded-2xl border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#1C1C1E] p-3.5 sm:p-5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] transition-all duration-200 hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
      <div className="flex items-center justify-between gap-2 mb-2 sm:mb-3">
        <p className="text-[11.5px] sm:text-[12.5px] font-medium text-[#86868B] dark:text-[#98989D] truncate">
          {title}
        </p>
        {Icon && (
          <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 ${tintClass}`}>
            <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2} />
          </div>
        )}
      </div>
      <p className="text-2xl sm:text-[28px] leading-none font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] tabular-nums">
        {value}
      </p>
    </div>
  );
}
