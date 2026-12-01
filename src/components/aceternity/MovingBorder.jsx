// Adapté d'Aceternity UI — Moving Border (https://ui.aceternity.com/components/moving-border)
import { useRef } from "react";
import { motion, useAnimationFrame, useMotionTemplate, useMotionValue, useTransform } from "motion/react";
import { cn } from "../../lib/cn.js";

export function MovingBorderButton({ borderRadius = "999px", children, as: Component = "button", containerClassName, borderClassName, duration = 3200, className, ...rest }) {
  return (
    <Component className={cn("relative overflow-hidden bg-transparent p-[1.5px]", containerClassName)} style={{ borderRadius }} {...rest}>
      <div className="absolute inset-0" style={{ borderRadius: `calc(${borderRadius} * 0.96)` }}>
        <MovingBorder duration={duration} rx="30%" ry="30%">
          <div className={cn("h-16 w-16 bg-[radial-gradient(#f8cc6a_40%,transparent_60%)] opacity-90", borderClassName)} />
        </MovingBorder>
      </div>
      <div className={cn("relative flex h-full w-full items-center justify-center antialiased", className)} style={{ borderRadius: `calc(${borderRadius} * 0.96)` }}>
        {children}
      </div>
    </Component>
  );
}

export function MovingBorder({ children, duration = 3200, rx, ry, ...rest }) {
  const pathRef = useRef(null);
  const progress = useMotionValue(0);
  useAnimationFrame((time) => {
    const length = pathRef.current?.getTotalLength();
    if (length) progress.set((time * (length / duration)) % length);
  });
  const x = useTransform(progress, (v) => pathRef.current?.getPointAtLength(v).x ?? 0);
  const y = useTransform(progress, (v) => pathRef.current?.getPointAtLength(v).y ?? 0);
  const transform = useMotionTemplate`translateX(${x}px) translateY(${y}px) translateX(-50%) translateY(-50%)`;
  return (
    <>
      <svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="absolute h-full w-full" width="100%" height="100%" aria-hidden="true" {...rest}>
        <rect fill="none" width="100%" height="100%" rx={rx} ry={ry} ref={pathRef} />
      </svg>
      <motion.div style={{ position: "absolute", top: 0, left: 0, display: "inline-block", transform }}>{children}</motion.div>
    </>
  );
}
