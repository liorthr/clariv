// Adapté d'Aceternity UI — Tracing Beam (https://ui.aceternity.com/components/tracing-beam)
// Le faisceau suit la lecture : c'est la lampe qui avance avec vous dans la leçon.
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { cn } from "../../lib/cn.js";

export function TracingBeam({ children, className }) {
  const ref = useRef(null);
  const contentRef = useRef(null);
  const [h, setH] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useEffect(() => {
    if (!contentRef.current) return;
    const ro = new ResizeObserver(() => setH(contentRef.current?.offsetHeight || 0));
    ro.observe(contentRef.current);
    return () => ro.disconnect();
  }, []);

  const y1 = useSpring(useTransform(scrollYProgress, [0, 0.8], [50, h]), { stiffness: 500, damping: 90 });
  const y2 = useSpring(useTransform(scrollYProgress, [0, 1], [50, h - 200]), { stiffness: 500, damping: 90 });
  const dot = useTransform(scrollYProgress, (v) => (v > 0.01 ? "#f4b740" : "#fdfcf9"));

  return (
    <motion.div ref={ref} className={cn("relative mx-auto h-full w-full", className)}>
      <div className="absolute -left-[76px] top-3 hidden xl:block" aria-hidden="true">
        <div className="ml-[27px] flex h-4 w-4 items-center justify-center rounded-full border border-paper-300 bg-paper-50 shadow-sm">
          <motion.div style={{ backgroundColor: dot }} className="h-2 w-2 rounded-full border border-lamp-500" />
        </div>
        <svg viewBox={`0 0 20 ${h}`} width="20" height={h} className="ml-4 block">
          <path d={`M 1 0V -36 l 18 24 V ${h * 0.8} l -18 24V ${h}`} fill="none" stroke="#9a92b0" strokeOpacity="0.25" />
          <path d={`M 1 0V -36 l 18 24 V ${h * 0.8} l -18 24V ${h}`} fill="none" stroke="url(#beam-gradient)" strokeWidth="1.5" className="motion-reduce:hidden" />
          <defs>
            <motion.linearGradient id="beam-gradient" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={y1} y2={y2}>
              <stop stopColor="#f8cc6a" stopOpacity="0" />
              <stop stopColor="#f4b740" />
              <stop offset="0.325" stopColor="#e39b17" />
              <stop offset="1" stopColor="#6a5bc0" stopOpacity="0" />
            </motion.linearGradient>
          </defs>
        </svg>
      </div>
      <div ref={contentRef}>{children}</div>
    </motion.div>
  );
}
