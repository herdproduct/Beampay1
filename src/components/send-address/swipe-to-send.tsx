"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";
import { ArrowRight } from "lucide-react";

interface SwipeToSendProps {
  onSwipeComplete: () => void;
}

export function SwipeToSend({ onSwipeComplete }: SwipeToSendProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const textOpacity = useTransform(x, [0, 100], [1, 0]);

  function handleDragEnd() {
    const container = containerRef.current;
    if (!container) return;
    const maxDrag = container.offsetWidth - 56;
    if (x.get() > maxDrag * 0.8) {
      animate(x, maxDrag, { type: "spring", stiffness: 300, damping: 30 });
      onSwipeComplete();
    } else {
      animate(x, 0, { type: "spring", stiffness: 400, damping: 30 });
    }
  }

  return (
    <div
      ref={containerRef}
      className="relative h-[56px] rounded-full bg-[#FFF861] overflow-hidden select-none"
    >
      {/* Track text */}
      <motion.span
        style={{ opacity: textOpacity }}
        className="absolute inset-0 flex items-center justify-center text-[16px] font-semibold text-[#3a5a00] pointer-events-none"
      >
        Swipe to send
      </motion.span>

      {/* Shimmer hint */}
      <motion.div
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)",
          backgroundSize: "200% 100%",
        }}
        animate={{ backgroundPosition: ["200% 0", "-200% 0"] }}
        transition={{ duration: 2, repeat: Infinity, repeatDelay: 1, ease: "easeInOut" }}
      />

      {/* Draggable thumb */}
      <motion.div
        drag="x"
        dragConstraints={containerRef}
        dragElastic={0}
        dragMomentum={false}
        style={{ x }}
        onDragEnd={handleDragEnd}
        animate={{ x: [0, 6, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2, ease: "easeInOut" }}
        className="absolute top-1 left-1 w-[48px] h-[48px] rounded-full bg-[#27272a] flex items-center justify-center cursor-grab active:cursor-grabbing z-10 touch-none"
      >
        <ArrowRight className="w-5 h-5 text-[#FFF861]" />
      </motion.div>
    </div>
  );
}
