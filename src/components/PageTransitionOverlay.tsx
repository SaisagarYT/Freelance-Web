"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

const KORA_EASE = [0.22, 1, 0.36, 1] as const;

export function PageTransitionOverlay() {
  const pathname = usePathname();
  const [prevPath, setPrevPath] = useState(pathname);
  const [pulseId, setPulseId] = useState<number | null>(null);

  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setPulseId((prev) => (prev ?? 0) + 1);
  }

  useEffect(() => {
    if (pulseId === null) return;
    const timer = setTimeout(() => setPulseId(null), 480);
    return () => clearTimeout(timer);
  }, [pulseId]);

  return (
    <AnimatePresence>
      {pulseId !== null && (
        <div
          key={`${pathname}-${pulseId}`}
          aria-hidden="true"
          className="fixed inset-0 z-[45] pointer-events-none flex items-center justify-center overflow-hidden"
        >
          {/* Pure GPU transform + opacity expanding Mint halo (0 CPU repaints) */}
          <motion.div
            initial={{ scale: 0.12, opacity: 0.45 }}
            animate={{ scale: 2.2, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.42, ease: KORA_EASE }}
            className="w-[90vmax] h-[90vmax] rounded-full bg-[#5DC39B]/25 will-change-[transform,opacity]"
          />
        </div>
      )}
    </AnimatePresence>
  );
}
