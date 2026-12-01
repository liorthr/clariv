// Adapté d'Aceternity UI — Timeline (https://ui.aceternity.com/components/timeline)
// Le fil se remplit au défilement ; chaque étape porte son propre repère (validée, en cours, verrouillée).
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";

export function Timeline({ items }) {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(() => setHeight(ref.current?.getBoundingClientRect().height || 0));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start 30%", "end 60%"] });
  const fill = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacity = useTransform(scrollYProgress, [0, 0.08], [0, 1]);

  return (
    <div ref={containerRef} className="w-full">
      <ol ref={ref} className="relative">
        {items.map((item, i) => (
          <li key={item.key ?? i} className="relative flex gap-5 pb-8 last:pb-0 sm:gap-8">
            <div className="relative z-10 flex w-10 shrink-0 justify-center pt-1">{item.marker}</div>
            <div className="min-w-0 flex-1">{item.content}</div>
          </li>
        ))}
        <div
          aria-hidden="true"
          style={{ height }}
          className="absolute left-5 top-0 w-[2px] -translate-x-1/2 overflow-hidden bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent via-paper-300 to-transparent [mask-image:linear-gradient(to_bottom,transparent_0%,black_6%,black_94%,transparent_100%)]"
        >
          <motion.div style={{ height: fill, opacity }} className="absolute inset-x-0 top-0 w-[2px] rounded-full bg-gradient-to-t from-lamp-400 via-lamp-300 to-transparent" />
        </div>
      </ol>
    </div>
  );
}
