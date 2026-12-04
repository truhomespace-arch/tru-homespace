import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ExploreBanner from "@/components/ExploreBanner";

export const metadata: Metadata = {
  title: "Explore Rooms & Spaces",
  description:
    "Explore end-to-end residential interior design across every room — living rooms, modular kitchens, master bedrooms, dining spaces, and custom paneling.",
};

const ROOM_SHOWCASES = [
  {
    title: "Living Room",
    image: "/images/int_des5.jpg",
    alt: "Contemporary Indian living room with backlit wooden display partition, marble TV unit, and brass chandelier",
    href: "/services/interior-design",
  },
  {
    title: "Modular Kitchen",
    image: "/images/int_des4.jpg",
    alt: "Taupe modular kitchen with fluted glass backlit pantry, built-in appliance tower, and cove ceiling lighting",
    href: "/services/modular-furniture",
  },
  {
    title: "Master Bedroom",
    image: "/images/int_bed.jpg",
    alt: "Modern Indian bedroom with cove lighting, full-height wardrobe, and fluted wall paneling",
    href: "/services/interior-design",
  },
  {
    title: "Open Dining & Lounge",
    image: "/images/int_hom1.jpg",
    alt: "Open-plan Indian living and dining room with wooden slat partition and rattan pendant lighting",
    href: "/services/interior-design",
  },
  {
    title: "Arched Kitchen & Bar",
    image: "/images/int_des2.jpg",
    alt: "Backlit plaster archway leading into a modular kitchen with fluted wood breakfast counter",
    href: "/services/wall-and-ceiling",
  },
  {
    title: "Island & Breakfast Counter",
    image: "/images/int_Des3.jpg",
    alt: "Modern grey modular kitchen with dark granite breakfast island and bar seating",
    href: "/services/modular-furniture",
  },
];

export default function ExplorePage() {
  return (
    <div>
      {/* Scrolling Top Banner */}
      <ExploreBanner />

      {/* Sticky Split Room-by-Room Exploration Section */}
      <section className="bg-[#1F1D1A] py-16 text-[#FAF8F5] lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
          {/* Left Sticky Column */}
          <div className="min-w-0 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <h2 className="font-serif-display text-3xl font-medium leading-[1.12] tracking-tight text-[#FAF8F5] sm:text-4xl lg:text-5xl">
              Explore Interior Design For Every Room
              <span className="text-[#C8A27A]">.</span>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#CFC8BE] sm:text-base">
              Browse Through Our End To End Interior Design Services!
            </p>

            {/* Circular Stamp Link Badge */}
            <div className="mt-10">
              <Link
                href="/services"
                aria-label="View every interior service we offer"
                className="group relative inline-flex h-36 w-36 items-center justify-center rounded-full bg-[#FAF8F5] shadow-xl transition-transform duration-300 hover:scale-105"
              >
                <svg
                  viewBox="0 0 140 140"
                  className="h-full w-full p-2"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="exploreCirclePath"
                      d="M 70, 70 m -48, 0 a 48,48 0 1,1 96,0 a 48,48 0 1,1 -96,0"
                    />
                  </defs>
                  <text
                    fill="#1F1D1A"
                    fontSize="10.2"
                    fontWeight="600"
                    letterSpacing="1.6"
                  >
                    <textPath href="#exploreCirclePath" startOffset="0%">
                      VIEW EVERY INTERIOR SERVICE WE OFFER •
                    </textPath>
                  </text>
                </svg>

                <span className="absolute flex h-12 w-12 items-center justify-center rounded-full bg-[#8C6239] text-[#FAF8F5] transition-colors group-hover:bg-[#1F1D1A]">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </Link>
            </div>
          </div>

          {/* Right Vertical Stack of Room Cards */}
          <div className="flex min-w-0 flex-col gap-7 lg:col-span-7">
            {ROOM_SHOWCASES.map((room) => (
              <Link
                key={room.title}
                href={room.href}
                className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#322E29] bg-[#26231F] shadow-lg"
              >
                <img
                  src={room.image}
                  alt={room.alt}
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F1D1A]/85 via-[#1F1D1A]/20 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 sm:p-8">
                  <h3 className="font-serif-display text-2xl font-medium text-[#FAF8F5] sm:text-3xl">
                    {room.title}
                  </h3>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FAF8F5]/35 bg-[#1F1D1A]/50 text-[#FAF8F5] backdrop-blur-sm transition-colors group-hover:border-[#C8A27A] group-hover:bg-[#8C6239]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Closing Band */}
      <section className="border-t border-[#E4DDD3] bg-[#F1ECE4] py-16 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6239]">
              Start Your Project
            </span>
            <h2 className="font-serif-display mt-2 text-3xl font-medium text-[#1F1D1A] sm:text-4xl">
              Ready to design your home?
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#1F1D1A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F5] transition-colors hover:bg-[#8C6239]"
          >
            Contact Us
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
