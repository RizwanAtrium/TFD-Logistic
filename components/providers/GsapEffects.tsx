"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

export function GsapEffects() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const heroStage = document.querySelector<HTMLElement>("[data-hero-stage]");
      const heroVideo = document.querySelector<HTMLElement>("[data-hero-video-wrapper]");

      if (heroStage && heroVideo) {
        ScrollTrigger.create({
          trigger: heroVideo,
          endTrigger: heroStage,
          start: "top top",
          end: "bottom top",
          scrub: true,
          pin: true,
          pinSpacing: false,
          invalidateOnRefresh: true,
        });
      }

      gsap.utils.toArray<HTMLElement>("[data-gsap-scale]").forEach((item) => {
        gsap.fromTo(
          item,
          { scale: 0.88 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: item,
              start: "top bottom",
              end: "center center",
              scrub: true,
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-gsap-reveal]").forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 88%",
            },
          },
        );
      });

      const media = gsap.matchMedia();

      media.add("(min-width: 1025px)", () => {
        const timelines: gsap.core.Timeline[] = [];
        const section = document.querySelector<HTMLElement>("[data-advantages]");
        const scrollbox = document.querySelector<HTMLElement>("[data-advantages-scrollbox]");
        const item = document.querySelector<HTMLElement>("[data-advantages-item]");
        const progress = document.querySelector<HTMLElement>("[data-advantages-progress]");

        if (section && scrollbox && item && progress) {
          const getDistance = () => Math.max(0, scrollbox.scrollHeight - item.offsetHeight * 2);

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom+=100% top",
              scrub: true,
              pin: true,
              invalidateOnRefresh: true,
            },
          });

          timeline.to(scrollbox, { y: () => -getDistance(), ease: "none" }, 0);
          timeline.to(progress, { width: "100%", ease: "none" }, 0);
          timelines.push(timeline);
        }

        const servicesSection = document.querySelector<HTMLElement>("[data-services]");
        const servicesProgress = document.querySelector<HTMLElement>("[data-services-progress]");
        const serviceCards = gsap.utils.toArray<HTMLElement>("[data-services-card]");

        if (servicesSection && servicesProgress && serviceCards.length > 1) {
          gsap.set(serviceCards, {
            yPercent: 100,
            scale: 1,
            transformOrigin: "center center",
            force3D: true,
          });
          gsap.set(serviceCards[0], { yPercent: 0 });

          const servicesTimeline = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: servicesSection,
              start: "center center",
              end: "bottom+=400% bottom",
              scrub: true,
              pin: true,
              invalidateOnRefresh: true,
            },
          });

          serviceCards.slice(0, -1).forEach((card, index) => {
            servicesTimeline.to(card, { scale: 0.8 }, index);
            servicesTimeline.to(serviceCards[index + 1], { yPercent: 0 }, index);
          });
          servicesTimeline.to(
            servicesProgress,
            { width: "100%", duration: serviceCards.length - 1 },
            0,
          );
          timelines.push(servicesTimeline);
        }

        return () => timelines.forEach((timeline) => timeline.kill());
      });
    });

    return () => ctx.revert();
  }, []);

  return null;
}
