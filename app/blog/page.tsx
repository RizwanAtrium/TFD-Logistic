import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "@/components/common/SectionLabel";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { TextHover } from "@/components/common/TextHover";
import { posts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog",
  description: "Logistics articles, freight insights and business transport notes.",
};

export default function BlogPage() {
  return (
    <main className="bg-cream pt-28">
      <section className="container-wide section-padding">
        <SectionLabel label="Blog" index="01 / 03" />
        <ScrollReveal>
          <h1 className="text-[18vw] font-black uppercase leading-[0.8] text-navy md:text-[10vw]">
            Logistics notes.
          </h1>
        </ScrollReveal>
      </section>

      <section className="bg-white px-4 section-padding md:px-7">
        <div className="container-wide">
          <SectionLabel label="General materials" index="02 / 03" />
          <div className="mb-10 flex flex-wrap gap-2">
            {["All", "Freight", "Customs", "Warehousing"].map((category) => (
              <button
                key={category}
                className="mvp-button mvp-button--light group h-12 rounded-[4px] px-5 text-xs font-black uppercase"
              >
                <TextHover>{category}</TextHover>
              </button>
            ))}
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {posts.map((post, index) => (
              <ScrollReveal key={post.title} delay={index * 0.05}>
                <article className="group flex min-h-[28rem] flex-col justify-between rounded-[6px] bg-[#f1f1f4] p-7 text-navy transition-colors hover:bg-[#e9e9ef]">
                  <div>
                    <div className="flex justify-between text-xs font-black uppercase text-current/45">
                      <span>{post.category}</span>
                      <span>{post.date}</span>
                    </div>
                    <h2 className="mt-20 text-4xl font-black uppercase leading-[0.9]">{post.title}</h2>
                  </div>
                  <div className="flex items-end justify-between gap-6">
                    <p className="max-w-[18rem] text-sm font-bold leading-tight text-current/65">{post.excerpt}</p>
                    <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy px-4 py-20 text-white md:px-7">
        <div className="container-wide grid gap-8 md:grid-cols-[1fr_28rem] md:items-center">
          <h2 className="text-6xl font-black uppercase leading-[0.88] md:text-8xl">Get transport insights.</h2>
          <form className="flex flex-col gap-3 sm:flex-row">
            <input
              aria-label="Email"
              placeholder="E-mail"
              className="h-16 flex-1 rounded-[4px] border border-white/15 bg-white px-5 text-sm font-bold text-navy outline-none"
            />
            <button className="mvp-button mvp-button--accent group h-16 rounded-[4px] px-8 text-xs font-black uppercase">
              <TextHover>Subscribe</TextHover>
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
