"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { services } from "@/lib/data";
import { TextHover } from "@/components/common/TextHover";

const aboutLinks = [
  { href: "/about", label: "Why Us?" },
  { href: "/about", label: "Our Main Goals" },
  { href: "/about", label: "Key Advantages" },
];

export function Footer({ withVideo = true }: { withVideo?: boolean }) {
  return (
    <footer className="relative min-h-screen overflow-hidden text-white">
      {withVideo ? (
        <>
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="/assets/footer.mp4"
            poster="/assets/footer-mobile.png"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
          <div className="absolute inset-0 bg-black/42" />
        </>
      ) : null}

      <div className="container-wide relative z-10 flex min-h-screen flex-col justify-between py-[clamp(2rem,3vw,3.5rem)]">
        <div className="grid gap-12 md:grid-cols-[1.25fr_0.7fr_0.7fr_0.45fr_0.45fr]">
          <Link href="/" className="inline-flex h-fit w-fit items-center">
            <Image src="/assets/logo-white.svg" alt="MVP" width={104} height={43} />
          </Link>
          <FooterGroup title="Services">
            {services.map((item) => (
              <Link key={item.number} href="/services" className="group w-fit transition-colors hover:text-white">
                <TextHover>{item.title}</TextHover>
              </Link>
            ))}
          </FooterGroup>
          <FooterGroup title="About Us">
            {aboutLinks.map((link) => (
              <Link key={link.label} href={link.href} className="group w-fit transition-colors hover:text-white">
                <TextHover>{link.label}</TextHover>
              </Link>
            ))}
          </FooterGroup>
          <FooterGroup title="Blog">
            <Link href="/blog" className="group w-fit transition-colors hover:text-white">
              <TextHover>General materials</TextHover>
            </Link>
          </FooterGroup>
          <FooterGroup title="Contacts">
            <Link href="/contacts" className="group w-fit transition-colors hover:text-white">
              <TextHover>Our Contacts</TextHover>
            </Link>
            <Link href="/contacts" className="group w-fit transition-colors hover:text-white">
              <TextHover>Contact Us</TextHover>
            </Link>
          </FooterGroup>
        </div>

        <div>
          <div className="border-t border-white/20" />
          <h2 className="mt-[clamp(2rem,3vw,3.5rem)] whitespace-nowrap text-[clamp(4.25rem,10vw,12.5rem)] font-black uppercase leading-[0.78] tracking-normal">
            M.V.P.TRANS-LOGISTICS
          </h2>
          <div className="mt-[clamp(2rem,3vw,3.5rem)] border-t border-white/20" />
          <div className="mt-6 flex flex-col gap-4 text-[0.65rem] font-black uppercase text-white md:flex-row md:items-center md:justify-between">
            <span>2026 All rights reserved. M.V.P. Trans-Logistics</span>
            <Link href="/privacy" className="group">
              <TextHover>Privacy Policy</TextHover>
            </Link>
            <span>Created by: TCS</span>
            <button
              className="group inline-flex items-center gap-3 self-start uppercase md:self-auto"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <TextHover>Up</TextHover>
              <span className="grid h-8 w-8 place-items-center rounded-[4px] bg-white/10 transition-colors group-hover:bg-white group-hover:text-navy">
                <ArrowUp className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-[clamp(2rem,3.3vw,4rem)] text-[clamp(1.25rem,1.45vw,1.75rem)] font-black uppercase">
        <TextHover>{title}</TextHover>
      </h3>
      <div className="flex flex-col gap-3 text-[clamp(0.85rem,0.83vw,1rem)] font-black leading-tight text-white/85">
        {children}
      </div>
    </div>
  );
}
