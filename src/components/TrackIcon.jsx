import { Brain, Video, Globe, Code2, ShoppingBag, Briefcase, BookOpen } from "lucide-react";
import { TRACK_COLORS } from "../content/index.js";

const ICONS = { Brain, Video, Globe, Code2, ShoppingBag, Briefcase };

export default function TrackIcon({ track, size = "md" }) {
  const Icon = ICONS[track.icon] || BookOpen;
  const c = TRACK_COLORS[track.color] || TRACK_COLORS.brand;
  const box = size === "lg" ? "h-14 w-14 rounded-2xl" : size === "sm" ? "h-9 w-9 rounded-lg" : "h-11 w-11 rounded-xl";
  const ic = size === "lg" ? "h-7 w-7" : size === "sm" ? "h-4 w-4" : "h-5 w-5";
  return (
    <div className={`${box} ${c.bg} ${c.text} flex items-center justify-center shrink-0`}>
      <Icon className={ic} />
    </div>
  );
}
