import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "@/components/common/SectionLabel";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { ContactCTA } from "@/components/home/ContactCTA";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description: "International freight, cargo handling, customs clearance and tracking services.",
};

export default function ServicesPage() {
  return (
    <main className="bg-cream pt-28">
      <section className="container-wide section-padding">
        <SectionLabel label="Services" index="01 / 04" />
        <ScrollReveal>
          <h1 className="max-w-[70rem] text-[17vw] font-black uppercase leading-[0.8] text-navy md:text-[10vw]">
            Freight services with full control.
          </h1>
        </ScrollReveal>
      </section>

      <section className="bg-white px-4 section-padding md:px-7">
        <div className="container-wide">
          <SectionLabel label="Service list" index="02 / 04" />
          <div className="divide-y divide-black/10 border-y border-black/10">
            {services.map((service, index) => (
              <ScrollReveal key={service.number} delay={index * 0.03}>
                <article className="group grid gap-5 py-8 text-navy md:grid-cols-[8rem_1fr_2rem] md:items-center md:py-12">
                  <span className="text-5xl font-black">{service.number}</span>
                  <div>
                    <h2 className="text-4xl font-black uppercase leading-[0.9] md:text-6xl">
                      {service.title}
                    </h2>
                    <p className="mt-4 max-w-[36rem] text-base font-semibold text-muted">{service.detail}</p>
                  </div>
                  <ArrowUpRight className="h-7 w-7 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy px-4 section-padding text-white md:px-7">
        <div className="container-wide">
          <SectionLabel label="Process timeline" index="03 / 04" light />
          <div className="grid gap-3 md:grid-cols-4">
            {["Request", "Route plan", "Cargo control", "Delivery report"].map((step, index) => (
              <ScrollReveal key={step} delay={index * 0.05}>
                <article className="min-h-[18rem] rounded-[6px] border border-white/15 p-6">
                  <span className="text-xs font-black text-white/40">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-24 text-4xl font-black uppercase leading-none">{step}</h3>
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
