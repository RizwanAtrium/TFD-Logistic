import type { Metadata } from "next";
import { SectionLabel } from "@/components/common/SectionLabel";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { ContactCTA } from "@/components/home/ContactCTA";
import { advantages } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description: "About M. V. P. Trans-Logistics, our mission, values and advantages.",
};

export default function AboutPage() {
  return (
    <main className="bg-cream pt-28">
      <section className="container-wide section-padding">
        <SectionLabel label="About Us" index="01 / 05" />
        <ScrollReveal>
          <h1 className="max-w-[72rem] text-[16vw] font-black uppercase leading-[0.82] text-navy md:text-[10vw]">
            Logistics built on control and trust.
          </h1>
        </ScrollReveal>
      </section>

      <section className="bg-navy px-4 section-padding text-white md:px-7">
        <div className="container-wide grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
          <SectionLabel label="Company story" index="02 / 05" light className="md:mb-0" />
          <ScrollReveal>
            <h2 className="text-5xl font-black uppercase leading-[0.88] md:text-7xl">M.V.P. company</h2>
            <p className="mt-8 max-w-[44rem] text-xl font-semibold leading-tight text-white/75">
              For over 20 years, our team has managed international freight transportation,
              warehousing and customs support for companies that need delivery without chaos.
            </p>
            <p className="mt-6 max-w-[38rem] text-base font-semibold leading-tight text-white/58">
              We work with clear route planning, transparent communication and disciplined control at
              every stage, from request to unloading.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="container-wide section-padding">
        <SectionLabel label="Mission and values" index="03 / 05" />
        <div className="grid gap-3 md:grid-cols-3">
          {["Reliability", "Speed", "Responsibility"].map((value, index) => (
            <ScrollReveal key={value} delay={index * 0.05}>
              <article className="min-h-[18rem] rounded-[6px] bg-white p-7 text-navy">
                <span className="text-xs font-black text-navy/35">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-20 text-5xl font-black uppercase leading-none">{value}</h3>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="bg-white px-4 section-padding md:px-7">
        <div className="container-wide">
          <SectionLabel label="Why us" index="04 / 05" />
          <div className="grid gap-3 md:grid-cols-2">
            {advantages.slice(0, 6).map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 0.035}>
                <article className="rounded-[6px] bg-[#f1f1f4] p-7 text-navy">
                  <h3 className="text-4xl font-black uppercase leading-[0.9]">{item.title}</h3>
                  <p className="mt-8 max-w-[18rem] text-sm font-black leading-tight text-navy/55">{item.text}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </main>
  );
}
