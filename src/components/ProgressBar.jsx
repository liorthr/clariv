import { cn } from "../lib/cn.js";

export default function ProgressBar({ value, className = "", barClass = "bg-brand-600", label }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100} aria-label={label} className={cn("h-1 overflow-hidden bg-line-soft", className)}>
      <div className={cn("h-full transition-[width] duration-500", barClass)} style={{ width: `${v}%` }} />
    </div>
  );
}
