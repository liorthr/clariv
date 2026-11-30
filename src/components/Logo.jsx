import { Link } from "react-router-dom";

export default function Logo({ to = "/", size = "md", className = "" }) {
  const s = size === "lg" ? "h-10 w-10" : size === "sm" ? "h-7 w-7" : "h-8 w-8";
  const t = size === "lg" ? "text-2xl" : size === "sm" ? "text-lg" : "text-xl";
  return (
    <Link to={to} className={`inline-flex items-center gap-2 ${className}`}>
      <img src="/logo-mark.png" alt="" className={s} />
      <span className={`${t} font-bold tracking-tight text-brand-800`}>Clariv</span>
    </Link>
  );
}
