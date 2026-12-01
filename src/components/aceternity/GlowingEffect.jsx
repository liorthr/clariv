// Adapté d'Aceternity UI — Glowing Effect (https://ui.aceternity.com/components/glowing-effect)
// Le contour s'allume du côté où se trouve le pointeur, en lumière de lampe.
import { memo, useCallback, useEffect, useRef } from "react";
import { animate } from "motion/react";
import { cn } from "../../lib/cn.js";

export const GlowingEffect = memo(function GlowingEffect({
  blur = 0,
  inactiveZone = 0.6,
  proximity = 48,
  spread = 36,
  className,
  movementDuration = 1.6,
  borderWidth = 1.5,
  disabled = false,
}) {
  const containerRef = useRef(null);
  const last = useRef({ x: 0, y: 0 });
  const frame = useRef(0);

  const handleMove = useCallback(
    (e) => {
      if (!containerRef.current) return;
      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        const el = containerRef.current;
        if (!el) return;
        const { left, top, width, height } = el.getBoundingClientRect();
        const mx = e?.x ?? last.current.x;
        const my = e?.y ?? last.current.y;
        if (e) last.current = { x: mx, y: my };
        const center = [left + width / 2, top + height / 2];
        if (Math.hypot(mx - center[0], my - center[1]) < 0.5 * Math.min(width, height) * inactiveZone) {
          el.style.setProperty("--active", "0");
          return;
        }
        const active = mx > left - proximity && mx < left + width + proximity && my > top - proximity && my < top + height + proximity;
        el.style.setProperty("--active", active ? "1" : "0");
        if (!active) return;
        const current = parseFloat(el.style.getPropertyValue("--start")) || 0;
        const target = (180 * Math.atan2(my - center[1], mx - center[0])) / Math.PI + 90;
        const diff = ((target - current + 180) % 360) - 180;
        animate(current, current + diff, {
          duration: movementDuration,
          ease: [0.16, 1, 0.3, 1],
          onUpdate: (v) => el.style.setProperty("--start", String(v)),
        });
      });
    },
    [inactiveZone, proximity, movementDuration]
  );

  useEffect(() => {
    if (disabled) return;
    const onScroll = () => handleMove();
    const onMove = (e) => handleMove(e);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.body.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
      window.removeEventListener("scroll", onScroll);
      document.body.removeEventListener("pointermove", onMove);
    };
  }, [handleMove, disabled]);

  return (
    <div
      ref={containerRef}
      style={{
        "--blur": `${blur}px`,
        "--spread": spread,
        "--start": "0",
        "--active": "0",
        "--glow-border": `${borderWidth}px`,
        "--gradient":
          "radial-gradient(circle, #f4b740 10%, #f4b74000 20%), radial-gradient(circle at 40% 40%, #f8cc6a 5%, #f8cc6a00 15%), radial-gradient(circle at 60% 60%, #8a7dd1 10%, #8a7dd100 20%), repeating-conic-gradient(from 236.84deg at 50% 50%, #f4b740 0%, #f8cc6a 5%, #8a7dd1 10%, #6a5bc0 15%, #f4b740 20%)",
      }}
      className={cn("pointer-events-none absolute inset-0 rounded-[inherit]", blur > 0 && "blur-[var(--blur)]", className, disabled && "!hidden")}
    >
      <div
        className={cn(
          "rounded-[inherit]",
          'after:absolute after:inset-[calc(-1*var(--glow-border))] after:rounded-[inherit] after:content-[""]',
          "after:[border:var(--glow-border)_solid_transparent]",
          "after:[background:var(--gradient)] after:[background-attachment:fixed]",
          "after:opacity-[var(--active)] after:transition-opacity after:duration-300",
          "after:[mask-clip:padding-box,border-box] after:[mask-composite:intersect]",
          "after:[mask-image:linear-gradient(#0000,#0000),conic-gradient(from_calc((var(--start)-var(--spread))*1deg),#00000000_0deg,#fff,#00000000_calc(var(--spread)*2deg))]"
        )}
      />
    </div>
  );
});
