import { Link } from "react-router-dom";
import { cn } from "../lib/cn.js";

// tone="ink" : sur fond encre (pastille papier autour du symbole)
export default function Logo({ to = "/", size = "md", tone = "paper", showText = true, className = "" }) {
  const box = size === "lg" ? "h-10 w-10" : size === "sm" ? "h-8 w-8" : "h-9 w-9";
  const text = size === "lg" ? "text-[26px]" : size === "sm" ? "text-xl" : "text-[22px]";
  return (
    <Link to={to} className={cn("inline-flex items-center gap-2.5", className)} aria-label="Clariv">
      <span className={cn(box, "flex shrink-0 items-center justify-center rounded-xl", tone === "ink" ? "bg-paper-50" : "")}>
        <img src="/logo-mark.png" alt="" className={tone === "ink" ? "h-[72%] w-[72%]" : "h-full w-full"} />
      </span>
      {showText && (
        <span className={cn(text, "font-display font-semibold tracking-tight", tone === "ink" ? "text-paper-50" : "text-ink-900")}>Clariv</span>
      )}
    </Link>
  );
}
