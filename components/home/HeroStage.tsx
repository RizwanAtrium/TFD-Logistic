"use client";

export function HeroStage({ children }: { children: React.ReactNode }) {
  return (
    <section data-hero-stage className="relative bg-white">
      <div className="absolute inset-0 z-0">
        <div data-hero-video-wrapper className="h-screen overflow-hidden bg-dark">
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
        </div>
      </div>
      <div data-hero-content className="relative z-10">
        {children}
        <div className="h-[clamp(4rem,7vw,6.5rem)]" />
      </div>
    </section>
  );
}
