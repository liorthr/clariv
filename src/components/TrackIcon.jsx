import { Brain, Video, Globe, Code2, ShoppingBag, Briefcase, BookOpen } from "lucide-react";
import { TRACK_COLORS } from "../content/index.js";
import { cn } from "../lib/cn.js";

const ICONS = { Brain, Video, Globe, Code2, ShoppingBag, Briefcase };

export default function TrackIcon({ track, size = "md", tone = "paper" }) {
  const Icon = ICONS[track.icon] || BookOpen;
  const c = TRACK_COLORS[track.color] || TRACK_COLORS.brand;
  const box = size === "lg" ? "h-14 w-14 rounded-2xl" : size === "sm" ? "h-9 w-9 rounded-xl" : "h-11 w-11 rounded-xl";
  const ic = size === "lg" ? "h-6 w-6" : size === "sm" ? "h-4 w-4" : "h-5 w-5";
  return (
    <div className={cn(box, "flex shrink-0 items-center justify-center", tone === "ink" ? "bg-ink-800 text-lamp-300" : cn(c.bg, c.text))}>
      <Icon className={ic} strokeWidth={1.75} />
    </div>
  );
}
