import { Brain, Video, Globe, Code2, ShoppingBag, Briefcase, BookOpen } from "lucide-react";
import { TRACK_COLORS } from "../content/index.js";
import { cn } from "../lib/cn.js";

export const TRACK_ICONS = { Brain, Video, Globe, Code2, ShoppingBag, Briefcase };

export default function TrackIcon({ track, size = "md" }) {
  const Icon = TRACK_ICONS[track.icon] || BookOpen;
  const c = TRACK_COLORS[track.color] || TRACK_COLORS.brand;
  const box = size === "lg" ? "h-12 w-12" : size === "sm" ? "h-8 w-8" : "h-10 w-10";
  const ic = size === "lg" ? "h-6 w-6" : size === "sm" ? "h-4 w-4" : "h-5 w-5";
  return (
    <div className={cn(box, "flex shrink-0 items-center justify-center rounded-lg", c.bg, c.text)}>
      <Icon className={ic} />
    </div>
  );
}
