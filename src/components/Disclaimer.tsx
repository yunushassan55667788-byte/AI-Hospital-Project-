import { ShieldAlert } from "lucide-react";

export default function Disclaimer() {
  return (
    <div
      id="disclaimer-banner"
      className="bg-amber-50 dark:bg-amber-950/40 border-l-4 border-amber-500 p-4 rounded-r-lg shadow-sm text-amber-900 dark:text-amber-200 text-xs sm:text-sm flex items-start gap-3 mt-4"
    >
      <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
      <div>
        <span className="font-semibold text-amber-950 dark:text-amber-100 uppercase tracking-wider text-[10px] block mb-0.5">
          Medical Support Disclaimer & Educational Notice
        </span>
        <p className="leading-relaxed">
          This software is an AI-assisted educational triage support system. It does not replace
          qualified medical professionals. Final clinical decisions must always be made by licensed
          healthcare providers. In case of an actual medical emergency, please call local emergency
          services immediately.
        </p>
      </div>
    </div>
  );
}
