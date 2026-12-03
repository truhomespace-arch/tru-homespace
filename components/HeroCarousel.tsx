"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

export interface BannerSlide {
  id: string;
  image: string;
  alt: string;
}

const SLIDES: BannerSlide[] = [
  {
    id: "open-living",
    image: "/images/int_hom1.jpg",
    alt: "Open-plan Indian home interior with wooden slat divider, linen sectional sofa, rattan pendant light, and warm kitchen",
  },
  {
    id: "tv-lounge",
    image: "/images/int_des5.jpg",
    alt: "Luxury Indian living room featuring a backlit wooden display partition, marble TV unit, brass chandelier, and plush seating",
  },
  {
    id: "arched-kitchen",
    image: "/images/int_des2.jpg",
    alt: "Contemporary Indian modular kitchen framed by a backlit archway, fluted wood breakfast counter, and glass pendant lights",
  },
  {
    id: "pantry-kitchen",
    image: "/images/int_des4.jpg",
    alt: "Modern taupe modular kitchen with fluted glass backlit pantry, built-in appliance tower, and cove ceiling lighting",
  },
  {
    id: "island-kitchen",
    image: "/images/int_Des3.jpg",
    alt: "Sleek grey Indian modular kitchen with dark granite breakfast counter, upholstered bar stools, and warm shelf lighting",
  },
];

const AUTO_SCROLL_INTERVAL_MS = 4500;

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showButtons, setShowButtons] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowButtons(window.scrollY > 30);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, AUTO_SCROLL_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      aria-label="Featured Interior Design Showcase"
      className="overflow-hidden border-b border-[#E4DDD3] bg-[#F1ECE4] py-12 sm:py-14 lg:py-20"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* Left Content Column */}
        <div className="min-w-0 lg:col-span-5">
          <h1 className="font-serif-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#1F1D1A] sm:text-5xl lg:text-[3.4rem]">
            Interiors crafted for everyday living
            <span className="text-[#8C6239]">.</span>
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-[#5C554C]">
            Warm Burma teak, handwoven textiles, and timeless stone finishes
            tailored around how your family gathers, rests, and lives every day.
          </p>

          <div
            className={`mt-8 flex flex-wrap items-center gap-4 transition-all duration-700 ease-out ${
              showButtons
                ? "pointer-events-auto translate-y-0 opacity-100"
                : "pointer-events-none translate-y-4 opacity-0"
            }`}
          >
            <Link
              href="/services"
              tabIndex={showButtons ? 0 : -1}
              className="inline-flex items-center gap-2 rounded-full bg-[#1F1D1A] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F5] transition-colors hover:bg-[#8C6239]"
            >
              Explore More
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/about"
              tabIndex={showButtons ? 0 : -1}
              className="inline-flex items-center gap-2 rounded-full border border-[#8C6239] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#8C6239] transition-colors hover:bg-[#8C6239] hover:text-[#FAF8F5]"
            >
              Read More
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Right Auto-Scrolling Banner Showcase */}
        <div className="relative min-w-0 lg:col-span-7 lg:pl-6">
          <div className="relative mx-auto max-w-2xl p-2.5 sm:p-0">
            {/* Offset Architectural Frame Lines Behind Main Image */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 h-[90%] w-[88%] rounded-2xl border border-[#8C6239]/55 sm:-top-4 sm:-right-4"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 h-[88%] w-[86%] rounded-2xl border border-[#C8A27A] sm:-bottom-4 sm:-left-4"
            />

            {/* Main Auto-Scrolling Photo Frame */}
            <div className="relative overflow-hidden rounded-2xl bg-[#1F1D1A] shadow-xl">
              <div
                className="flex transition-transform duration-700 ease-out"
                style={{ transform: `translateX(-${activeIndex * 100}%)` }}
              >
                {SLIDES.map((slide, idx) => (
                  <div
                    key={slide.id}
                    aria-hidden={idx !== activeIndex}
                    className="aspect-[16/11] w-full shrink-0"
                  >
                    <img
                      src={slide.image}
                      alt={slide.alt}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Slide Progress Dots Below Banner */}
          <div
            className="mt-7 flex items-center justify-center gap-2"
            role="tablist"
            aria-label="Banner slide selector"
          >
            {SLIDES.map((slide, index) => {
              const active = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show slide ${index + 1}`}
                  onClick={() => setActiveIndex(index)}
                  className="py-1 focus:outline-none"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      active
                        ? "w-6 bg-[#8C6239]"
                        : "w-1.5 bg-[#C8A27A]/60 hover:bg-[#8C6239]/80"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
