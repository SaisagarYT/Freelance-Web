"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

const EASE_CLOSE = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const EASE_OPEN = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Silky 60 FPS Kora-style inverse Mint (#5DC39B) circular iris page transition.
 *
 * Uses a single lightweight HTML5 <canvas> with destination-out arc clipping
 * (zero huge box-shadow buffers, zero live backdrop-blur repaints).
 *
 * Flow:
 * 1. Intercepts internal navigation clicks while still on the OLD page.
 * 2. Closes the Mint iris inward around top-center (50%, 0%) to solid #5DC39B.
 * 3. Navigates cleanly during the solid Mint frame (zero white flash).
 * 4. Opens the Mint iris back outward from top-center to reveal the NEW page.
 */
export function PageTransitionOverlay() {
  const pathname = usePathname();
  const router = useRouter();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);
  const isAnimatingRef = useRef(false);
  const waitingForRouteRef = useRef(false);
  const targetPathRef = useRef<string | null>(null);
  const safetyTimerRef = useRef<number | null>(null);
  const pathnameRef = useRef(pathname);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    pathnameRef.current = pathname;
  }, [pathname]);

  const stopRaf = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  const resetTransition = useCallback(() => {
    stopRaf();
    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    setVisible(false);
    isAnimatingRef.current = false;
    waitingForRouteRef.current = false;
    targetPathRef.current = null;
  }, []);

  // Only cancel RAF on actual component unmount (never on pathname change)
  useEffect(() => {
    return () => {
      stopRaf();
      if (safetyTimerRef.current !== null) {
        window.clearTimeout(safetyTimerRef.current);
      }
    };
  }, []);

  const drawIris = useCallback((radiusRatio: number, veilAlpha: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const maxR = Math.hypot(w * 0.55, h * 1.08);
    const r = Math.max(0, radiusRatio * maxR);

    ctx.clearRect(0, 0, w, h);

    // Optional soft dark veil inside the closing window (no GPU backdrop-blur stall)
    if (veilAlpha > 0.005) {
      ctx.fillStyle = `rgba(24, 28, 26, ${veilAlpha * 0.22})`;
      ctx.fillRect(0, 0, w, h);
    }

    // Solid Mint (#5DC39B) cover with crisp circular window punched at top-center (50%, 0%)
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, w, h);
    if (r > 0.5) {
      // Counter-clockwise arc creates an inverse cutout hole (even-odd / nonzero)
      ctx.arc(w * 0.5, 0, r, 0, Math.PI * 2, true);
    }
    ctx.fillStyle = "#5DC39B";
    ctx.fill("evenodd");
    ctx.restore();
  }, []);

  const sizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Cap DPR at 1.5 for ultra-fast consistent 60 FPS on high-DPI displays
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(window.innerWidth * dpr);
    canvas.height = Math.round(window.innerHeight * dpr);
  }, []);

  const animateOpen = useCallback(() => {
    stopRaf();
    sizeCanvas();
    const duration = 420;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = EASE_OPEN(t);
      drawIris(eased, 0);

      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        resetTransition();
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [drawIris, resetTransition, sizeCanvas]);

  const startClose = useCallback(
    (href: string) => {
      if (isAnimatingRef.current) return;
      isAnimatingRef.current = true;
      waitingForRouteRef.current = true;
      targetPathRef.current = href;
      setVisible(true);

      // Hard safety guard: never let the overlay stay stuck blocking navigation
      if (safetyTimerRef.current !== null) {
        window.clearTimeout(safetyTimerRef.current);
      }
      safetyTimerRef.current = window.setTimeout(() => {
        resetTransition();
      }, 1800);

      // Next frame ensures canvas is mounted before sizing/drawing
      requestAnimationFrame(() => {
        sizeCanvas();
        const duration = 340;
        const start = performance.now();

        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = EASE_CLOSE(t);
          drawIris(1 - eased, eased);

          if (t < 1) {
            rafRef.current = requestAnimationFrame(tick);
          } else {
            // Solid Mint frame locked -> push new route cleanly
            drawIris(0, 0);
            rafRef.current = null;
            router.push(href);

            // Safety fallback if route finishes immediately or only query changed
            window.setTimeout(() => {
              if (waitingForRouteRef.current) {
                waitingForRouteRef.current = false;
                animateOpen();
              }
            }, 220);
          }
        };

        rafRef.current = requestAnimationFrame(tick);
      });
    },
    [animateOpen, drawIris, resetTransition, router, sizeCanvas]
  );

  // Trigger open sweep once the new pathname has actually mounted
  useEffect(() => {
    if (!waitingForRouteRef.current) return;
    if (targetPathRef.current && pathname !== targetPathRef.current && pathname !== "/") {
      // Still continue smoothly after short settle
    }
    const timer = window.setTimeout(() => {
      if (waitingForRouteRef.current) {
        waitingForRouteRef.current = false;
        animateOpen();
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, [pathname, animateOpen]);

  // Intercept internal link clicks to close over the OLD page first
  // Uses pathnameRef so this listener never tears down mid-transition
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const hrefAttr = anchor.getAttribute("href");
      if (!hrefAttr || !hrefAttr.startsWith("/") || hrefAttr.startsWith("//")) return;
      if (anchor.getAttribute("target") === "_blank") return;
      if (hrefAttr.startsWith("#")) return;

      const currentFull = `${pathnameRef.current}${window.location.search}`;
      if (hrefAttr === currentFull) return;

      e.preventDefault();
      e.stopPropagation();
      startClose(hrefAttr);
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener("resize", sizeCanvas);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("resize", sizeCanvas);
    };
  }, [sizeCanvas, startClose]);

  if (!visible) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[60] w-screen h-screen pointer-events-none"
    />
  );
}
