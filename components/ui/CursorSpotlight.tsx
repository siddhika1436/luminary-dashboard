"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// Subtler than before — you notice it when you move, not when you don't
export function CursorSpotlight() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 100, damping: 22, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 100, damping: 22, mass: 0.5 });

  useEffect(() => {
    const move = (e: MouseEvent) => { x.set(e.clientX); y.set(e.clientY); };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0"
      style={{ perspective: 1000 }}
    >
      <motion.div
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{
          left: sx,
          top: sy,
          width: 480,
          height: 480,
          background:
            "radial-gradient(circle, rgba(91,142,240,0.04) 0%, transparent 65%)",
          borderRadius: "50%",
        }}
      />
    </motion.div>
  );
}
