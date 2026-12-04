"use client";

import { useEffect, useState } from "react";

interface ExploreSlide {
  id: string;
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  subtitle: string;
}

const EXPLORE_SLIDES: ExploreSlide[] = [
  {
    id: "living",
    image: "/images/int_hom1.jpg",
    alt: "Open-plan Indian living and dining interior with wooden slat divider and linen sofa",
    eyebrow: "Tru HomeSpace Collection",
    title: "Curated Interiors for Every Corner of Home",
    subtitle:
      "Warm Burma teak, thoughtful space planning, and bespoke modular finishes crafted for contemporary Indian living.",
  },
  {
    id: "bedroom",
    image: "/images/int_bed.jpg",
    alt: "Modern Indian master bedroom with cove lighting, full-height wardrobe, and fluted wall paneling",
    eyebrow: "Private Suites",
    title: "Serene Bedrooms Built Around Rest & Storage",
    subtitle:
      "Floor-to-ceiling wardrobes, ambient pendant lighting, and calm neutral textures tailored for effortless comfort.",
  },
  {
    id: "kitchen",
    image: "/images/int_des4.jpg",
    alt: "Luxury Indian modular kitchen with fluted glass pantry and built-in appliances",
    eyebrow: "Modular Kitchens",
    title: "Ergonomic Kitchens Engineered for Daily Life",
    subtitle:
      "Moisture-resistant BWP cabinetry, backlit pantry towers, and stone countertops built to endure.",
  },
  {
    id: "lounge",
    image: "/images/int_des5.jpg",
    alt: "Indian TV lounge with backlit wooden partition, marble feature wall, and brass chandelier",
    eyebrow: "Living & Entertainment",
    title: "Statement Walls & Architectural Lighting",
    subtitle:
      "Backlit wooden partitions, book-matched marble backdrops, and layered cove lighting.",
  },
];

const AUTO_SCROLL_MS = 4000;

export default function ExploreBanner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % EXPLORE_SLIDES.length);
    }, AUTO_SCROLL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      aria-label="Explore Spaces Banner"
      className="relative w-full overflow-hidden bg-[#1F1D1A]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className="flex transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {EXPLORE_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            aria-hidden={idx !== activeIndex}
            className="relative h-[58vh] min-h-[380px] max-h-[620px] w-full shrink-0"
          >
            <img
              src={slide.image}
              alt={slide.alt}
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1F1D1A]/85 via-[#1F1D1A]/40 to-[#1F1D1A]/20" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1F1D1A]/75 via-[#1F1D1A]/35 to-transparent" />

            <div className="absolute inset-0 mx-auto flex max-w-7xl flex-col justify-end px-6 pb-14 lg:px-10 lg:pb-16">
              <div className="max-w-2xl text-[#FAF8F5]">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C8A27A]">
                  {slide.eyebrow}
                </span>
                <h1 className="font-serif-display mt-3 text-3xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
                  {slide.title}
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#E7E1D8] sm:text-base">
                  {slide.subtitle}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Subtle Progress Indicators */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 mx-auto flex max-w-7xl items-center px-6 pb-5 lg:px-10">
        <div
          className="pointer-events-auto flex items-center gap-2"
          role="tablist"
          aria-label="Explore banner slide selector"
        >
          {EXPLORE_SLIDES.map((slide, index) => {
            const active = index === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Show slide ${index + 1}: ${slide.title}`}
                onClick={() => setActiveIndex(index)}
                className="py-1 focus:outline-none"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    active
                      ? "w-8 bg-[#FAF8F5]"
                      : "w-2 bg-[#FAF8F5]/45 hover:bg-[#FAF8F5]/80"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
