"use client";

import { ScrollReveal } from "@/components/common/ScrollReveal";
import { TextHover } from "@/components/common/TextHover";
import { useContact } from "@/components/providers/ContactProvider";

export function ContactCTA() {
  const { openContact } = useContact();

  return (
    <section className="px-4 pb-[clamp(4rem,7vw,8rem)] md:px-7">
      <div className="container-wide rounded-[20px] bg-[#f4f4f7] px-6 pb-[clamp(2rem,4vw,4.75rem)] pt-9 text-navy md:px-10">
        <div className="flex items-center justify-between gap-4 border-b border-navy/15 pb-4 text-[clamp(0.75rem,0.83vw,1rem)] font-black uppercase">
          <span>Feedback</span>
          <span>Your cargo is our concern. Contact Us!</span>
        </div>
        <ScrollReveal>
          <h2 className="mt-[clamp(4.5rem,7vw,8rem)] max-w-[76rem] text-[clamp(5.5rem,10.4vw,12.5rem)] font-black uppercase leading-[0.8]">
            Your cargo is in reliable hands.
          </h2>
        </ScrollReveal>
        <div className="ml-auto mt-[clamp(3rem,5vw,5.75rem)] w-full max-w-[33rem]">
          <ScrollReveal delay={0.1}>
            <p className="max-w-[24rem] text-[clamp(1.3rem,1.56vw,1.875rem)] font-black leading-[0.9]">
              Write to us - our specialist will offer the optimal logistics solution just for you.
            </p>
            <button
              className="mvp-button mvp-button--accent group mt-10 h-[clamp(5rem,6.25vw,7.5rem)] w-full rounded-[4px] px-6 text-[clamp(1.05rem,1.35vw,1.625rem)] font-black uppercase leading-none"
              onClick={openContact}
            >
              <TextHover>Leave a request - we will call you back!</TextHover>
            </button>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
