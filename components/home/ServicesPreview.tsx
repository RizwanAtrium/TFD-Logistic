'use client';

import Image from 'next/image';
import { services } from '@/lib/data';
import { MagneticButton } from '@/components/common/MagneticButton';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import { cn } from '@/lib/utils';

export function ServicesPreview() {
  return (
    <section
      id="services"
      data-services
      className="bg-white px-4 py-[clamp(4rem,9.375vw,11.25rem)] md:px-7"
    >
      <div className="container-wide grid gap-[10px] lg:h-[clamp(32rem,47.9vw,57.5rem)] lg:grid-cols-[1fr_1fr]">
        <ScrollReveal className="relative flex min-h-[34rem] flex-col justify-between overflow-hidden rounded-[10px] p-8 text-white md:min-h-[44rem] md:rounded-[20px] lg:min-h-0 lg:p-[clamp(3.75rem,6.25vw,7.5rem)_clamp(2rem,3.125vw,3.75rem)_clamp(2rem,2.865vw,3.4375rem)]">
          <Image
            className="absolute inset-0 -z-10 object-cover"
            src="/assets/services-image.png"
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
          <div className="absolute inset-0 -z-10 bg-black/20" />
          <h2 className="max-w-[45.625rem] text-[18vw] font-black uppercase leading-[0.8] text-white md:text-[clamp(5rem,10.416vw,12.5rem)]">
            Our Services
          </h2>
          <MagneticButton href="/services" className="md:hidden">
            All our services
          </MagneticButton>
          <div className="h-[2px] bg-white/15">
            <div data-services-progress className="h-full w-[10%] bg-white" />
          </div>
        </ScrollReveal>

        <div
          data-services-items
          className="relative hidden overflow-hidden rounded-[10px] md:rounded-[20px] lg:block"
        >
          {services.map((service, index) => (
            <article
              key={service.number}
              data-services-card
              className={cn(
                'group absolute inset-0 flex items-center justify-center rounded-[10px] md:rounded-[20px]',
                index % 2 === 0
                  ? 'bg-[#f4f4f7] text-navy'
                  : 'bg-navy text-[#f4f4f7]'
              )}
              style={{ zIndex: index + 1 }}
            >
              <div className="flex items-center gap-[clamp(3.25rem,5.2vw,6.25rem)]">
                <span className="min-w-[clamp(7rem,13.54vw,16.25rem)] text-[clamp(7rem,13.54vw,16.25rem)] font-black leading-none tracking-normal">
                  {service.number}
                </span>
                <div className="w-[clamp(18rem,23.95vw,28.75rem)]">
                  <h3 className="mb-[clamp(1rem,1.35vw,1.625rem)] max-w-[28rem] text-[clamp(2.5rem,3.125vw,3.75rem)] font-black uppercase leading-[0.9]">
                    {service.title}
                  </h3>
                  <p className="max-w-[15.625rem] font-[InterLocal] text-[clamp(1rem,1.04vw,1.25rem)] font-bold leading-none">
                    {service.short}
                  </p>
                </div>
              </div>
              <a
                href="/services"
                aria-label={`Open ${service.title}`}
                className={cn(
                  'group/plus absolute bottom-[clamp(2rem,2.865vw,3.4375rem)] left-1/2 grid h-[clamp(3.5rem,4.43vw,5.3125rem)] w-[clamp(3.5rem,4.43vw,5.3125rem)] -translate-x-1/2 place-items-center rounded-[5px] border transition-all duration-300 ease-out',
                  index % 2 === 0
                    ? 'border-navy bg-navy hover:bg-white'
                    : 'border-white bg-white hover:bg-navy'
                )}
              >
                <span
                  className={cn(
                    'text-[clamp(1.5rem,1.56vw,1.875rem)] font-black leading-none transition-transform duration-300 group-hover/plus:rotate-180',
                    index % 2 === 0
                      ? 'text-white group-hover/plus:text-navy'
                      : 'text-navy group-hover/plus:text-white',
                  )}
                >
                  +
                </span>
              </a>
            </article>
          ))}
        </div>

        <div className="space-y-2 lg:hidden">
          {services.map((service) => (
            <ScrollReveal key={service.number}>
              <article className="rounded-[10px] bg-[#f4f4f7] p-8 text-navy even:bg-navy even:text-white">
                <span className="text-[5rem] font-black leading-none">
                  {service.number}
                </span>
                <h3 className="mt-8 text-4xl font-black uppercase leading-[0.9]">
                  {service.title}
                </h3>
                <p className="mt-5 max-w-[16rem] font-[InterLocal] text-sm font-bold leading-tight">
                  {service.short}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
