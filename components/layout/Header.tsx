"use client";

import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";
import { TextHover } from "@/components/common/TextHover";
import { useContact } from "@/components/providers/ContactProvider";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);
  const { openContact } = useContact();

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 32);
      if (currentY <= 10) {
        setHidden(false);
      } else if (currentY > lastScrollY.current + 1) {
        setHidden(true);
      } else if (currentY < lastScrollY.current - 1) {
        setHidden(false);
      }
      lastScrollY.current = currentY;
    };

    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        className="fixed left-0 right-0 top-0 z-50 px-4 py-4 md:px-[27px] md:py-[13px]"
        initial={false}
        animate={{ y: hidden && !menuOpen ? "-170px" : 0, opacity: 1 }}
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-start justify-between gap-3">
          <Link
            href="/"
            className={cn(
              "flex h-[53px] w-[93px] items-center justify-center rounded-[4px] transition-colors",
              scrolled ? "bg-[#f4f4f7] shadow-lg shadow-black/10" : "bg-[#f4f4f7]",
            )}
          >
            <Image src="/assets/logo.svg" alt="MVP" width={53} height={22} priority />
          </Link>

          <nav
            className={cn(
              "hidden h-[53px] items-center gap-[29px] rounded-[4px] px-[27px] text-[10.7px] font-black uppercase text-navy transition-colors md:flex",
              scrolled ? "bg-[#f4f4f7] shadow-lg shadow-black/10" : "bg-[#f4f4f7]",
            )}
          >
            {navLinks.map((link) => (
              <Link key={link.href} className="group" href={link.href}>
                <TextHover>{link.label}</TextHover>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-[7px]">
            <button
              className={cn(
                "mvp-button mvp-button--light group hidden h-[53px] w-[122px] rounded-[4px] text-[10.7px] font-black uppercase md:block",
                scrolled ? "bg-[#f4f4f7] shadow-lg shadow-black/10" : "bg-[#f4f4f7]",
              )}
              onClick={openContact}
            >
              <TextHover>Contact Us</TextHover>
            </button>
            <div
              className={cn(
                "mvp-button mvp-button--light hidden h-[53px] w-[57px] items-center justify-center gap-[4px] rounded-[4px] text-[10.7px] font-black uppercase md:flex",
                scrolled ? "bg-[#f4f4f7] shadow-lg shadow-black/10" : "bg-[#f4f4f7]",
              )}
            >
              <span>Eng</span>
              <ChevronDown className="h-3 w-3" />
            </div>
            <button
              aria-label="Open menu"
              className="grid h-[54px] w-[58px] place-items-center rounded-[4px] bg-white text-navy md:hidden"
              onClick={() => setMenuOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[80] bg-navy p-5 text-white"
            initial={{ clipPath: "circle(0% at 92% 6%)" }}
            animate={{ clipPath: "circle(140% at 92% 6%)" }}
            exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="mb-14 flex items-center justify-between">
              <span className="text-xs font-black uppercase">M. V. P. trans-logistics</span>
              <button
                aria-label="Close menu"
                className="grid h-12 w-12 place-items-center rounded-[4px] bg-white text-navy"
                onClick={() => setMenuOpen(false)}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex flex-col border-t border-white/15">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="border-b border-white/15 py-6 text-5xl font-black uppercase leading-none"
                  onClick={() => setMenuOpen(false)}
                >
                  <TextHover>{link.label}</TextHover>
                </Link>
              ))}
            </div>
            <button
              className="mt-8 h-16 w-full rounded-[4px] bg-white text-xs font-black uppercase text-navy"
              onClick={() => {
                setMenuOpen(false);
                openContact();
              }}
            >
              <TextHover>Contact Us</TextHover>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
