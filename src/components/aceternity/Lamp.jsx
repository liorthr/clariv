// Adapté d'Aceternity UI — Lamp (https://ui.aceternity.com/components/lamp-effect)
// Recoloré : lumière ambre de lampe de bureau sur fond encre.
import { motion } from "motion/react";
import { cn } from "../../lib/cn.js";

const ease = [0.16, 1, 0.3, 1];

export function LampContainer({ children, className }) {
  return (
    <div className={cn("relative z-0 flex w-full flex-col items-center overflow-hidden bg-ink-900", className)}>
      <div className="relative isolate z-0 flex h-[22rem] w-full scale-y-125 items-center justify-center sm:h-[26rem]">
        <motion.div
          initial={{ opacity: 0.4, width: "12rem" }}
          animate={{ opacity: 1, width: "30rem" }}
          transition={{ delay: 0.2, duration: 1.2, ease }}
          style={{ backgroundImage: "conic-gradient(var(--conic-position), var(--tw-gradient-stops))" }}
          className="absolute inset-auto right-1/2 h-56 w-[30rem] overflow-visible bg-gradient-to-r from-lamp-400 via-transparent to-transparent [--conic-position:from_70deg_at_center_top]"
        >
          <div className="absolute bottom-0 left-0 z-20 h-40 w-full bg-ink-900 [mask-image:linear-gradient(to_top,white,transparent)]" />
          <div className="absolute bottom-0 left-0 z-20 h-full w-40 bg-ink-900 [mask-image:linear-gradient(to_right,white,transparent)]" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0.4, width: "12rem" }}
          animate={{ opacity: 1, width: "30rem" }}
          transition={{ delay: 0.2, duration: 1.2, ease }}
          style={{ backgroundImage: "conic-gradient(var(--conic-position), var(--tw-gradient-stops))" }}
          className="absolute inset-auto left-1/2 h-56 w-[30rem] bg-gradient-to-r from-transparent via-transparent to-lamp-400 [--conic-position:from_290deg_at_center_top]"
        >
          <div className="absolute bottom-0 right-0 z-20 h-full w-40 bg-ink-900 [mask-image:linear-gradient(to_left,white,transparent)]" />
          <div className="absolute bottom-0 right-0 z-20 h-40 w-full bg-ink-900 [mask-image:linear-gradient(to_top,white,transparent)]" />
        </motion.div>
        <div className="absolute top-1/2 h-48 w-full translate-y-12 scale-x-150 bg-ink-900 blur-2xl" />
        <div className="absolute top-1/2 z-50 h-48 w-full bg-transparent opacity-10 backdrop-blur-md" />
        <div className="absolute inset-auto z-50 h-36 w-[28rem] -translate-y-1/2 rounded-full bg-lamp-400 opacity-40 blur-3xl" />
        <motion.div
          initial={{ width: "6rem" }}
          animate={{ width: "16rem" }}
          transition={{ delay: 0.2, duration: 1.2, ease }}
          className="absolute inset-auto z-30 h-36 w-64 -translate-y-[6rem] rounded-full bg-lamp-300 blur-2xl"
        />
        <motion.div
          initial={{ width: "12rem" }}
          animate={{ width: "30rem" }}
          transition={{ delay: 0.2, duration: 1.2, ease }}
          className="absolute inset-auto z-50 h-0.5 w-[30rem] -translate-y-[7rem] bg-lamp-300"
        />
        <div className="absolute inset-auto z-40 h-44 w-full -translate-y-[12.5rem] bg-ink-900" />
      </div>
      <div className="relative z-50 -mt-56 flex w-full flex-col items-center px-5 sm:-mt-64">{children}</div>
    </div>
  );
}
