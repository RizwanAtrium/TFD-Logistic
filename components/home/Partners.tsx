"use client";

import { partners } from "@/lib/data";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { TextHover } from "@/components/common/TextHover";
import { cn } from "@/lib/utils";

export function Partners() {
  return (
    <section id="partners" className="px-4 py-[clamp(6rem,9vw,10rem)] md:px-7">
      <div className="container-wide min-h-[clamp(48rem,58vw,60rem)]">
        <ScrollReveal>
          <h2 className="max-w-[39rem] text-[clamp(5.5rem,10.4vw,12.5rem)] font-black uppercase leading-[0.8] text-white">
            Partners Clients
          </h2>
        </ScrollReveal>
        <div className="mt-[clamp(2rem,4vw,4rem)] grid gap-3 sm:grid-cols-2 lg:-mt-[clamp(5rem,7vw,8rem)] lg:grid-cols-3">
          {partners.map((partner, index) => (
            <ScrollReveal
              key={partner}
              delay={index * 0.04}
              className={cn(index === 0 && "lg:col-start-2", index === 1 && "lg:col-start-3")}
            >
              <article className="group flex min-h-[clamp(15rem,20vw,24rem)] flex-col justify-between rounded-[18px] border border-white/15 bg-white/10 p-8 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl transition-colors duration-300 hover:border-white/30">
                <span className="text-sm font-black text-white/45">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="self-center pb-[clamp(2rem,4vw,5rem)] text-center text-[clamp(2.2rem,3.6vw,4.25rem)] font-black uppercase leading-none text-white">
                  <TextHover>{partner}</TextHover>
                </h3>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
