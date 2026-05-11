"use client";

import { SectionLabel } from "@/components/common/SectionLabel";
import { MagneticButton } from "@/components/common/MagneticButton";
import { ScrollReveal } from "@/components/common/ScrollReveal";

export function AboutSection() {
  return (
    <section className="relative overflow-hidden px-4 py-[clamp(50px,6.77vw,130px)] text-white md:px-7">
      <div
        data-gsap-scale
        className="container-wide relative z-10 overflow-hidden rounded-[13px] border border-white/10 bg-navy px-5 py-10 md:px-[27px] md:pb-[13px] md:pt-[30px]"
      >
        <SectionLabel
          label="About Us"
          index="M.V.P. trans-logistics"
          light
          className="mb-[50px] pb-[7px] text-[clamp(10px,0.833vw,16px)]"
        />
        <div className="grid gap-10 pb-12 md:grid-cols-[0.62fr_1fr] md:items-start md:pb-[60px]">
          <div />
          <ScrollReveal>
            <h2 className="max-w-[29rem] text-5xl font-black uppercase leading-[0.9] md:mb-[13px] md:text-[clamp(47px,3.65vw,70px)]">
              M.V.P. company
            </h2>
            <p className="mt-5 max-w-[clamp(380px,29.7vw,570px)] font-[InterLocal] text-[clamp(13px,1.04vw,20px)] font-normal leading-[1.2] text-white md:mt-0">
              For over 20 years, MVP has been a trusted name in international freight transportation.
              We unite experienced logistics professionals to ensure stable, safe and on-time
              deliveries worldwide, continuously raising service standards in global logistics.
            </p>
            <div className="mt-[clamp(80px,6.25vw,120px)]">
              <MagneticButton href="/about">
                Learn more about us
              </MagneticButton>
            </div>
          </ScrollReveal>
        </div>
        <div className="pointer-events-none overflow-hidden border-t border-white/12 pt-[10px] text-[clamp(150px,12.24vw,235px)] font-normal uppercase leading-none text-white/[0.05]">
          <div className="about-ticker" aria-hidden="true">
            {Array.from({ length: 1 }).map((_, groupIndex) => (
              <div key={groupIndex} className="about-ticker__group">
                {Array.from({ length: 3 }).map((__, index) => (
                  <span key={index} className="about-ticker__item">
                    the market over 20 years
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ExperienceMarquee() {
  return (
    <section className="overflow-hidden border-y border-black/10 bg-cream py-6">
      <div className="animate-marquee flex w-max gap-10 text-[14vw] font-black uppercase leading-none text-navy md:text-[8vw]">
        {Array.from({ length: 6 }).map((_, index) => (
          <span key={index}>Over 20 years on the market</span>
        ))}
      </div>
    </section>
  );
}
