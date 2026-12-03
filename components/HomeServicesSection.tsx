"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface HomeServiceItem {
  id: string;
  label: string;
  image: string;
  alt: string;
  leadName: string;
  leadRole: string;
  leadInitials: string;
}

const HOME_SERVICES: HomeServiceItem[] = [
  {
    id: "residential",
    label: "Residential Design",
    image: "/images/int_hom1.jpg",
    alt: "Open-plan Indian residential interior with wooden slat divider, linen sofa, and dining space",
    leadName: "Ananya Reddy",
    leadRole: "Principal Designer",
    leadInitials: "AR",
  },
  {
    id: "commercial",
    label: "Commercial Spaces",
    image: "/images/int_des5.jpg",
    alt: "Contemporary lounge and reception interior with backlit teak shelving and marble feature wall",
    leadName: "Vikram Rao",
    leadRole: "Spatial Architect",
    leadInitials: "VR",
  },
  {
    id: "kitchens",
    label: "Modular Kitchens",
    image: "/images/int_des4.jpg",
    alt: "Modern Indian modular kitchen with fluted glass pantry, chimney hood, and built-in appliances",
    leadName: "Meera Nair",
    leadRole: "Kitchen Specialist",
    leadInitials: "MN",
  },
  {
    id: "consultation",
    label: "Design Consultation",
    image: "/images/about-studio.jpg",
    alt: "Interior design studio material board with Burma teak, terrazzo, marble, brass hardware, and floor plans",
    leadName: "Karthik Sharma",
    leadRole: "Design Consultant",
    leadInitials: "KS",
  },
  {
    id: "lighting",
    label: "Lighting Design",
    image: "/images/int_des2.jpg",
    alt: "Warm cove lighting, backlit archway, and glass pendant fixtures in a contemporary home",
    leadName: "Divya Menon",
    leadRole: "Lighting Designer",
    leadInitials: "DM",
  },
];

export default function HomeServicesSection() {
  const [activeId, setActiveId] = useState<string>(HOME_SERVICES[0].id);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const activeService =
    HOME_SERVICES.find((item) => item.id === activeId) ?? HOME_SERVICES[0];

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden border-b border-[#E4DDD3] bg-[#F1ECE4] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        {/* Step 1: Header Row Appears First */}
        <div
          className={`flex flex-col justify-between gap-6 transition-all duration-700 ease-out md:flex-row md:items-end ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          <div className="min-w-0">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6239]">
              Our Services
            </span>
            <h2 className="font-serif-display mt-3 text-3xl font-semibold leading-[1.1] text-[#1F1D1A] sm:text-4xl lg:text-5xl">
              Tailored interiors for
              <br />
              everyday living<span className="text-[#8C6239]">.</span>
            </h2>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 self-start rounded-full bg-[#8C6239] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F5] transition-colors hover:bg-[#1F1D1A] md:self-auto"
          >
            Explore All
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Service Selector Pills + Featured Showcase Card */}
        <div className="mt-10 grid items-center gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-10">
          {/* Step 3: Left Vertical Pill Buttons Appear One By One */}
          <div
            className="flex min-w-0 flex-col gap-3 sm:gap-3.5 lg:col-span-4"
            role="tablist"
            aria-label="Our interior design services"
          >
            {HOME_SERVICES.map((service, index) => {
              const active = service.id === activeService.id;
              return (
                <div
                  key={service.id}
                  style={{
                    transitionDelay: isVisible ? `${580 + index * 150}ms` : "0ms",
                  }}
                  className={`w-full transition-all duration-500 ease-out ${
                    isVisible
                      ? "translate-x-0 translate-y-0 opacity-100"
                      : "translate-y-3 opacity-0 lg:-translate-x-4 lg:translate-y-2"
                  }`}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveId(service.id)}
                    className={`w-full rounded-full px-5 py-3.5 text-center text-sm font-semibold tracking-wide transition-all duration-200 focus:outline-none sm:px-6 sm:py-4 ${
                      active
                        ? "bg-[#8C6239] text-[#FAF8F5] shadow-[0_4px_0_0_#1F1D1A]"
                        : "border border-[#D9CEBE] bg-[#FAF8F5] text-[#1F1D1A] hover:border-[#8C6239] hover:bg-[#E7DDD0]"
                    }`}
                  >
                    {service.label}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Step 2: Right Rounded Showcase Image Appears Second */}
          <div
            style={{ transitionDelay: isVisible ? "300ms" : "0ms" }}
            className={`min-w-0 transition-all duration-700 ease-out lg:col-span-8 ${
              isVisible
                ? "translate-y-0 scale-100 opacity-100"
                : "translate-y-6 scale-[0.98] opacity-0"
            }`}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E4DDD3] bg-[#1F1D1A] shadow-lg sm:aspect-[16/9]">
              <img
                key={activeService.id}
                src={activeService.image}
                alt={activeService.alt}
                className="h-full w-full object-cover object-center transition-opacity duration-500"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#1F1D1A]/25 via-transparent to-transparent" />

              {/* Floating Specialist Pill */}
              <div className="absolute top-3 left-3 flex max-w-[calc(100%-1.5rem)] items-center gap-2.5 rounded-full bg-[#8C6239]/95 py-1.5 pr-4 pl-1.5 text-[#FAF8F5] shadow-md backdrop-blur-sm sm:top-5 sm:left-5 sm:gap-3 sm:py-2 sm:pr-5 sm:pl-2">
                <span className="font-serif-display flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FAF8F5] text-xs font-bold text-[#8C6239] sm:h-10 sm:w-10 sm:text-sm">
                  {activeService.leadInitials}
                </span>
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-xs font-semibold text-[#FAF8F5] sm:text-sm">
                    {activeService.leadName}
                  </p>
                  <p className="truncate text-[11px] text-[#F1ECE4]/90 sm:text-xs">
                    {activeService.leadRole}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
