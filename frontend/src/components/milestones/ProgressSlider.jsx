const PRESETS = [0, 25, 50, 75, 100];

/**
 * Apple-styled Progress Slider (0-100%, step 5) with live readout and quick-select pills.
 * Uses Apple Green (#34C759) at 100% completion.
 */
export default function ProgressSlider({
  value = 0,
  onChange,
  onCommit,
  showPresets = true,
  label = 'Progress',
}) {
  const numericValue = Math.max(0, Math.min(100, Number(value) || 0));
  const isComplete = numericValue === 100;
  const fillColor = isComplete ? '#34C759' : '#0071E3';

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between text-[12.5px]">
        <span className="font-medium text-[#6E6E73] dark:text-[#98989D]">{label}</span>
        <span
          className={`font-semibold tabular-nums ${
            isComplete
              ? 'text-[#248A3D] dark:text-[#30D158]'
              : 'text-[#1D1D1F] dark:text-[#F5F5F7]'
          }`}
        >
          {numericValue}%
        </span>
      </div>

      {/* Range Slider with filled track */}
      <input
        type="range"
        min={0}
        max={100}
        step={5}
        value={numericValue}
        onChange={(e) => onChange?.(Number(e.target.value))}
        onMouseUp={(e) => onCommit?.(Number(e.currentTarget.value))}
        onTouchEnd={(e) => onCommit?.(Number(e.currentTarget.value))}
        onKeyUp={(e) => onCommit?.(Number(e.currentTarget.value))}
        aria-label={label}
        style={{
          background: `linear-gradient(to right, ${fillColor} ${numericValue}%, rgba(120, 120, 128, 0.2) ${numericValue}%)`,
        }}
        className="w-full h-2 rounded-full appearance-none cursor-pointer accent-[#0071E3] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/25"
      />

      {showPresets && (
        <div className="flex flex-wrap items-center gap-1.5">
          {PRESETS.map((preset) => {
            const active = numericValue === preset;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  onChange?.(preset);
                  onCommit?.(preset);
                }}
                className={`px-2.5 py-1 rounded-full text-[11.5px] font-semibold tabular-nums transition-all active:scale-[0.95] cursor-pointer ${
                  active
                    ? preset === 100
                      ? 'bg-[#34C759] text-white'
                      : 'bg-[#0071E3] dark:bg-[#0A84FF] text-white'
                    : 'bg-black/[0.05] dark:bg-white/[0.08] text-[#6E6E73] dark:text-[#98989D] hover:bg-black/[0.09] dark:hover:bg-white/[0.14]'
                }`}
              >
                {preset}%
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
