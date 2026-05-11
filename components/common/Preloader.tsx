"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Preloader() {
  const [count, setCount] = useState(0);
  const [videoCentered, setVideoCentered] = useState(false);
  const [videoExpanded, setVideoExpanded] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const centerTimer = window.setTimeout(() => setVideoCentered(true), 120);

    let frame = 0;
    const progressTimer = window.setTimeout(() => {
      const startedAt = performance.now();
      const duration = 3000;

      const tick = (now: number) => {
        const progress = Math.min((now - startedAt) / duration, 1);
        setCount(Math.round(progress * 100));

        if (progress < 1) {
          frame = window.requestAnimationFrame(tick);
          return;
        }

        window.setTimeout(() => {
          setVideoExpanded(true);
          setDone(true);
        }, 180);
      };

      frame = window.requestAnimationFrame(tick);
    }, 1000);

    return () => {
      window.clearTimeout(centerTimer);
      window.clearTimeout(progressTimer);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end overflow-hidden bg-white px-4 pb-[35px] text-navy md:px-7"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            className="absolute left-1/2 top-1/2 h-full w-full overflow-hidden"
            initial={{ x: "-50%", y: "50%", scale: 0.35, rotate: 30 }}
            animate={
              videoExpanded
                ? { x: "-50%", y: "-50%", scale: 1, rotate: 0 }
                : videoCentered
                  ? { x: "-50%", y: "-50%", scale: 0.35, rotate: 0 }
                  : { x: "-50%", y: "50%", scale: 0.35, rotate: 30 }
            }
            transition={{ duration: 2, ease: [0.76, 0, 0.24, 1] }}
          >
            <video
              className="h-full w-full object-cover"
              src="/assets/hero.mp4"
              poster="/assets/hero-poster.png"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            />
            <div className="absolute inset-0 bg-black/35" />
          </motion.div>

          <div className="container-wide relative z-10">
            <div className="relative flex w-full items-end justify-between pb-[10px] text-[clamp(1.25rem,1.56vw,1.875rem)] font-black uppercase leading-[0.9]">
              <motion.span
                initial={{ y: 24, opacity: 0, scaleY: 0 }}
                animate={{ y: 0, opacity: 1, scaleY: 1 }}
                transition={{ duration: 0.75, ease: "backOut" }}
              >
                M.V.P. trans-logistics
              </motion.span>
              <motion.span
                className="text-right"
                initial={{ y: 24, opacity: 0, scaleY: 0 }}
                animate={{ y: 0, opacity: 1, scaleY: 1 }}
                transition={{ duration: 0.75, ease: "backOut", delay: 0.08 }}
              >
                {count}%
              </motion.span>
              <motion.span
                className="absolute bottom-0 left-0 h-px bg-navy/15"
                initial={{ width: "0%" }}
                animate={{ width: `${count}%` }}
                transition={{ ease: "linear" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
