// Adapté d'Aceternity UI — Text Generate Effect (https://ui.aceternity.com/components/text-generate-effect)
import { useEffect } from "react";
import { motion, stagger, useAnimate } from "motion/react";
import { cn } from "../../lib/cn.js";

export function TextGenerateEffect({ words, className, duration = 0.5, as: Tag = "h1" }) {
  const [scope, animate] = useAnimate();
  const list = words.split(" ");
  useEffect(() => {
    animate("span", { opacity: 1, filter: "blur(0px)" }, { duration, delay: stagger(0.08) });
  }, [animate, duration, words]);
  return (
    <Tag className={cn(className)} aria-label={words}>
      <motion.span ref={scope} aria-hidden="true">
        {list.map((w, i) => (
          <motion.span key={w + i} className="opacity-0" style={{ filter: "blur(8px)" }}>
            {w}{" "}
          </motion.span>
        ))}
      </motion.span>
    </Tag>
  );
}
