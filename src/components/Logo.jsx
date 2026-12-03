import { Link } from "react-router-dom";
import { cn } from "../lib/cn.js";

export default function Logo({ to = "/", size = "md", invert = false, className = "" }) {
  const box = size === "lg" ? "h-10 w-10" : size === "sm" ? "h-7 w-7" : "h-8 w-8";
  const text = size === "lg" ? "text-[26px]" : size === "sm" ? "text-lg" : "text-[22px]";
  return (
    <Link to={to} className={cn("inline-flex items-center gap-2", className)} aria-label="Clariv, accueil">
      <span className={cn(box, "flex shrink-0 items-center justify-center rounded-lg", invert && "bg-white")}>
        <img src="/logo-mark.png" alt="" className={invert ? "h-[78%] w-[78%]" : "h-full w-full"} />
      </span>
      <span className={cn(text, "font-extrabold tracking-tight", invert ? "text-white" : "text-ink")}>Clariv</span>
    </Link>
  );
}
