"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function FooterStage({ children }: { children: React.ReactNode }) {
  const stageRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFixed, setVideoFixed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    const startFromActiveFrame = () => {
      if (video.duration > 4 && video.currentTime < 3) {
        video.currentTime = 4;
      }
    };

    startFromActiveFrame();
    video.addEventListener("loadedmetadata", startFromActiveFrame);
    return () => video.removeEventListener("loadedmetadata", startFromActiveFrame);
  }, []);

  useEffect(() => {
    const updateVideoPin = () => {
      const stage = stageRef.current;
      if (!stage) {
        return;
      }

      const rect = stage.getBoundingClientRect();
      setVideoFixed(rect.top <= 0 && rect.bottom > 0);
    };

    updateVideoPin();
    window.addEventListener("scroll", updateVideoPin, { passive: true });
    window.addEventListener("resize", updateVideoPin);
    return () => {
      window.removeEventListener("scroll", updateVideoPin);
      window.removeEventListener("resize", updateVideoPin);
    };
  }, []);

  return (
    <section
      ref={stageRef}
      data-footer-video-container
      className="relative isolate overflow-hidden bg-[#141414] text-white"
    >
      <div
        data-footer-video-wrapper
        className={cn(
          "z-0 h-screen overflow-hidden bg-dark",
          videoFixed ? "fixed inset-0" : "absolute inset-x-0 top-0",
        )}
      >
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          src="/assets/footer.mp4"
          poster="/assets/footer-mobile.png"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>
      <div className="relative z-10">{children}</div>
    </section>
  );
}
