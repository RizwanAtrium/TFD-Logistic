"use client";

import { advantages } from "@/lib/data";
import { ScrollReveal } from "@/components/common/ScrollReveal";

export function Advantages() {
  return (
    <section data-advantages className="relative bg-white px-4 py-[clamp(4rem,8vw,8.75rem)] md:px-7 lg:h-screen lg:max-h-screen lg:overflow-hidden">
      <div className="container-wide grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(36rem,0.9fr)] lg:items-start">
        <div className="flex h-full min-h-[32rem] flex-col justify-between">
          <ScrollReveal>
            <h2 className="max-w-[46rem] text-[18vw] font-black uppercase leading-[0.8] text-navy md:text-[10vw] lg:text-[8.6rem]">
              Our Advantages
            </h2>
            <div className="mt-90 h-[2px] max-w-[34rem] bg-navy/15">
              <div data-advantages-progress className="h-full w-[10%] bg-navy" />
            </div>
          </ScrollReveal>
        </div>

        <div data-advantages-scrollbox className="space-y-2.5">
          {advantages.map((item, index) => (
            <ScrollReveal key={item.title} delay={index * 0.025}>
              <article
                data-advantages-item
                className="grid min-h-[15rem] gap-6 rounded-[8px] bg-[#f4f4f7] px-8 py-10 text-navy md:min-h-[20rem] md:grid-cols-[1fr_0.8fr] md:items-center md:px-14 lg:px-16"
              >
                <h3 className="max-w-[18rem] text-4xl font-black uppercase leading-[0.86] md:text-[3.75rem]">
                  {item.title}
                </h3>
                <p className="max-w-[15rem] font-[InterLocal] text-sm font-black leading-none text-current/90">
                  {item.text}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
