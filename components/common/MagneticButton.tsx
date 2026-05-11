"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { TextHover } from "@/components/common/TextHover";

type MagneticButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "light" | "dark" | "accent";
  className?: string;
};

export function MagneticButton({
  children,
  onClick,
  href,
  variant = "light",
  className,
}: MagneticButtonProps) {
  const classes = cn(
    "mvp-button group inline-flex h-16 items-center justify-center gap-4 rounded-[4px] px-8 text-[1.05rem] font-black uppercase leading-none tracking-normal",
    variant === "light" && "mvp-button--light",
    variant === "dark" && "mvp-button--dark",
    variant === "accent" && "mvp-button--accent",
    className,
  );

  const content = (
    <>
      <span className="relative z-10">
        <TextHover>{children}</TextHover>
      </span>
      <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
    </>
  );

  if (href) {
    return (
      <motion.a whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} href={href} className={classes}>
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} onClick={onClick} className={classes}>
      {content}
    </motion.button>
  );
}
