// Adapté d'Aceternity UI — Multi Step Loader (https://ui.aceternity.com/components/multi-step-loader)
// Version en ligne (pas plein écran) qui s'arrête à la dernière étape puis appelle onDone.
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { CheckCircle2, Circle } from "lucide-react";
import { cn } from "../../lib/cn.js";

export function MultiStepLoader({ steps, duration = 900, onDone }) {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    if (current >= steps.length) {
      const t = setTimeout(() => onDone?.(), 500);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setCurrent((c) => c + 1), duration);
    return () => clearTimeout(t);
  }, [current, steps.length, duration, onDone]);

  return (
    <div className="relative mx-auto h-64 max-w-sm overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]">
      <div className="pt-24">
        {steps.map((text, i) => {
          const distance = Math.abs(i - current);
          const done = i < current;
          const active = i === current;
          return (
            <motion.div
              key={text}
              className="mb-4 flex items-center gap-3"
              initial={{ opacity: 0, y: 0 }}
              animate={{ opacity: Math.max(1 - distance * 0.28, 0.12), y: -(Math.min(current, steps.length - 1) * 40) }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              {done || active ? (
                <CheckCircle2 className={cn("h-5 w-5 shrink-0", active ? "text-lamp-400" : "text-ink-300")} />
              ) : (
                <Circle className="h-5 w-5 shrink-0 text-ink-600" />
              )}
              <span className={cn("text-[15px]", active ? "text-lamp-300" : done ? "text-ink-200" : "text-ink-400")}>{text}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
