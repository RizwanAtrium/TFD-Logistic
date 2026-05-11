"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { usePathname } from "next/navigation";
import { Preloader } from "@/components/common/Preloader";
import { ContactProvider } from "@/components/providers/ContactProvider";
import { GsapEffects } from "@/components/providers/GsapEffects";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <ContactProvider>
      <SmoothScrollProvider>
        <GsapEffects />
        <Preloader />
        <Header />
        {children}
        {pathname === "/" ? null : <Footer />}
      </SmoothScrollProvider>
    </ContactProvider>
  );
}
