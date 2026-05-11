import { AboutSection } from "@/components/home/AboutSection";
import { Advantages } from "@/components/home/Advantages";
import { ContactCTA } from "@/components/home/ContactCTA";
import { FooterStage } from "@/components/home/FooterStage";
import { Hero } from "@/components/home/Hero";
import { HeroStage } from "@/components/home/HeroStage";
import { Partners } from "@/components/home/Partners";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <main>
      <HeroStage>
        <Hero />
        <AboutSection />
      </HeroStage>
      <Advantages />
      <ServicesPreview />
      <FooterStage>
        <Partners />
        <ContactCTA />
        <Footer withVideo={false} />
      </FooterStage>
    </main>
  );
}
