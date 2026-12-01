import { cn } from "../lib/cn.js";

export default function ProgressBar({ value, className = "", barClass = "bg-lamp-400", label }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div
      role="progressbar"
      aria-valuenow={v}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className={cn("h-1.5 overflow-hidden rounded-full bg-paper-200", className)}
    >
      <div className={cn("h-full rounded-full transition-[width] duration-700 ease-out-expo", barClass)} style={{ width: `${v}%` }} />
    </div>
  );
}
