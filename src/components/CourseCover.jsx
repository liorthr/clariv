import { BookOpen } from "lucide-react";
import { TRACK_COLORS } from "../content/index.js";
import { TRACK_ICONS } from "./TrackIcon.jsx";
import { cn } from "../lib/cn.js";

// Vignette de parcours dessinée (aucune image externe) : dégradé, motif et grande icône.
export default function CourseCover({ track, className = "", size = "md", label = true }) {
  const Icon = TRACK_ICONS[track.icon] || BookOpen;
  const c = TRACK_COLORS[track.color] || TRACK_COLORS.brand;
  const big = size === "lg";
  return (
    <div className={cn("relative aspect-video w-full overflow-hidden bg-gradient-to-br", c.cover, className)} aria-hidden="true">
      <div className="absolute inset-0 opacity-[0.18] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:16px_16px]" />
      <div className="absolute -bottom-10 -right-8 h-40 w-40 rounded-full bg-white/10" />
      <div className="absolute -left-6 -top-10 h-28 w-28 rounded-full bg-black/10" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex aspect-square w-[24%] max-w-[96px] items-center justify-center rounded-[22%] bg-white/95 shadow-pop">
          <Icon className="h-1/2 w-1/2 text-ink" strokeWidth={1.75} />
        </div>
      </div>
      {label && <span className={cn("absolute bottom-2.5 left-3 font-extrabold uppercase tracking-wider text-white/85", big ? "text-xs" : "text-[10px]")}>Clariv</span>}
    </div>
  );
}
