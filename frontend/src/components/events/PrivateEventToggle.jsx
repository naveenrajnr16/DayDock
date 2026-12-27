import { Lock } from 'lucide-react';

/**
 * Apple-style toggle switch for marking an event as Private (AES-256-GCM encrypted at rest).
 */
export default function PrivateEventToggle({ checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl bg-black/[0.03] dark:bg-white/[0.05] px-4 py-3 border border-black/[0.04] dark:border-white/[0.06]">
      <div className="flex items-start gap-2.5 min-w-0">
        <div className="mt-0.5 w-7 h-7 rounded-lg bg-[#0071E3]/10 dark:bg-[#0A84FF]/15 text-[#0071E3] dark:text-[#409CFF] flex items-center justify-center shrink-0">
          <Lock className="w-3.5 h-3.5" />
        </div>
        <div className="min-w-0">
          <p className="text-[13.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
            Private Event
          </p>
          <p className="text-[11.5px] text-[#86868B] dark:text-[#98989D] leading-snug mt-0.5">
            Encrypts details and masks them on your dashboard &amp; calendar.
          </p>
        </div>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label="Toggle Private Event"
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-4 focus:ring-[#0071E3]/20 ${
          checked
            ? 'bg-[#34C759] dark:bg-[#30D158]'
            : 'bg-black/[0.14] dark:bg-white/[0.18]'
        }`}
      >
        <span
          className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-[0_1px_4px_rgba(0,0,0,0.2)] transition-transform duration-200 ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );
}
