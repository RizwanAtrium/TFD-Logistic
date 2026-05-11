import type { Metadata } from "next";
import { ContactCTA } from "@/components/home/ContactCTA";
import { SectionLabel } from "@/components/common/SectionLabel";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { contacts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contacts",
  description: "Contact M. V. P. Trans-Logistics for freight requests and cargo tracking.",
};

export default function ContactsPage() {
  return (
    <main className="bg-cream pt-28">
      <section className="container-wide section-padding">
        <SectionLabel label="Contacts" index="01 / 04" />
        <ScrollReveal>
          <h1 className="max-w-[70rem] text-[17vw] font-black uppercase leading-[0.8] text-navy md:text-[10vw]">
            Your cargo is our concern.
          </h1>
        </ScrollReveal>
      </section>

      <section className="bg-white px-4 section-padding md:px-7">
        <div className="container-wide">
          <SectionLabel label="Contact details" index="02 / 04" />
          <div className="grid gap-3 md:grid-cols-3">
            {contacts.map((contact, index) => (
              <ScrollReveal key={contact.name} delay={index * 0.05}>
                <article className="min-h-[18rem] rounded-[6px] bg-[#f1f1f4] p-7 text-navy">
                  <span className="text-xs font-black text-navy/35">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-16 text-4xl font-black uppercase leading-[0.9]">{contact.name}</h2>
                  <p className="mt-4 text-sm font-black text-navy/45">{contact.role}</p>
                  <p className="mt-8 text-xl font-black">{contact.value}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy px-4 section-padding text-white md:px-7">
        <div className="container-wide grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <SectionLabel label="Map" index="03 / 04" light className="md:mb-0" />
          <ScrollReveal>
            <div className="grid min-h-[28rem] place-items-center rounded-[8px] border border-white/15 bg-white/5">
              <div className="text-center">
                <p className="text-5xl font-black uppercase leading-none">European routes</p>
                <p className="mt-4 text-sm font-semibold text-white/55">Map placeholder ready for API embed</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <ContactCTA />
    </main>
  );
}
