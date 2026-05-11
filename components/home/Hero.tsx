"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { services } from "@/lib/data";
import { stagger } from "@/lib/animations";
import { MagneticButton } from "@/components/common/MagneticButton";

const words = ["We", "deliver", "more", "than", "cargo", "we", "deliver", "peace", "of", "mind"];

export function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((value) => (value + 1) % services.length);
    }, 2600);

    return () => window.clearInterval(timer);
  }, []);

  const currentService = services[active];

  return (
    <section className="relative flex min-h-screen text-white">
      <div className="mx-auto flex min-h-screen w-[calc(100%-40px)] flex-col justify-end pb-10 md:w-[calc(100%-54px)] md:pb-[53px]">
        <motion.div
          className="mb-12 flex items-center justify-between border-b border-white/18 pb-[10px] text-2xl font-black uppercase md:mb-[67px] md:text-[clamp(1.65rem,2.083vw,2.5rem)]"
          initial={false}
          animate="show"
          variants={stagger}
        >
          <div className="flex gap-[0.52vw]">
            {["M.", "V.", "P."].map((item) => (
              <motion.span
                key={item}
                className="inline-block md:w-[18.75vw]"
                variants={{ show: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                {item}
              </motion.span>
            ))}
          </div>
          <motion.span
            className="text-right"
            variants={{ show: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            trans-logistics
          </motion.span>
        </motion.div>

        <div className="grid gap-8 lg:flex lg:items-center lg:justify-between">
          <motion.div
            className="max-w-full lg:max-w-[57.3vw] lg:flex-1"
            initial={false}
            animate="show"
            variants={stagger}
            aria-label="We deliver more than cargo we deliver peace of mind"
          >
            <h1 className="text-[clamp(3.6rem,5.208vw,6.25rem)] font-black uppercase leading-[0.9] text-white">
              {words.map((word, index) => (
                <motion.span
                  key={`${word}-${index}`}
                  className="mr-[0.18em] inline-block"
                  variants={{ show: { y: 0, opacity: 1 } }}
                  transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                >
                  {word}
                  {index === 4 ? " —" : ""}
                  {index === words.length - 1 ? "." : ""}
                </motion.span>
              ))}
            </h1>
            <div className="mt-6 md:hidden">
              <MagneticButton href="#services" className="min-w-[188px]">
                Our services
              </MagneticButton>
            </div>
          </motion.div>

          <motion.div
            className="min-h-[220px] rounded-[7px] bg-white p-[27px] text-navy lg:w-[28.385vw] lg:shrink-0"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-[87px] flex items-center justify-between text-[clamp(12px,1.04vw,20px)] font-black uppercase">
              <span className="text-navy/45">
                {currentService.number} / {String(services.length).padStart(2, "0")}
              </span>
              <span className="text-[clamp(10px,0.78vw,15px)]">Our services</span>
            </div>
            <div className="h-px bg-navy/15">
              <motion.div
                key={currentService.number}
                className="h-full bg-navy"
                initial={{ width: "0%" }}
                animate={{ width: "78%" }}
                transition={{ duration: 2.4, ease: "linear" }}
              />
            </div>
            <Link
              href="/services"
              className="group mt-[13px] flex items-end justify-between gap-5 text-[clamp(20px,1.56vw,30px)] font-black uppercase leading-[0.9]"
            >
              <span className="max-w-[183px]">{currentService.title}</span>
              <span className="grid h-[clamp(27px,2.08vw,40px)] w-[clamp(27px,2.08vw,40px)] shrink-0 place-items-center rounded-[4px] bg-navy text-white transition-transform group-hover:translate-x-1">
                <ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
