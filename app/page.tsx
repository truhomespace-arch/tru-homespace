import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  CheckCircle2,
  Clock,
  Compass,
  Grid,
  Layers,
  LayoutGrid,
  Palette,
  PlugZap,
  Ruler,
  ShieldCheck,
  Sparkles,
  Sun,
  UserCheck,
  Wand2,
} from "lucide-react";
import HeroCarousel from "@/components/HeroCarousel";
import HomeServicesSection from "@/components/HomeServicesSection";

const SIGNATURE_SPACES = [
  {
    title: "Living & Lounge",
    category: "Social Spaces",
    image: "/images/hero-living.jpg",
    description:
      "Fluted teak paneling, wooden jali partitions, and handloom accents tailored for warm everyday gathering.",
  },
  {
    title: "Modular Kitchens",
    category: "Culinary Heart",
    image: "/images/hero-kitchen.jpg",
    description:
      "Ergonomic Indian modular cabinetry, tall pantry units, and quartz islands built to anchor the home.",
  },
  {
    title: "Master Suites",
    category: "Private Retreats",
    image: "/images/hero-bedroom.jpg",
    description:
      "Warm marble floors, slatted teak headboards, and handloom textiles crafted for restorative rest.",
  },
  {
    title: "Dining Rooms",
    category: "Entertaining",
    image: "/images/hero-dining.jpg",
    description:
      "Solid teak dining tables, rattan cane chairs, backlit crockery showcases, and sculptural brass lighting.",
  },
];

const WE_DO_POINTS = [
  {
    icon: Sparkles,
    image: "/images/hero-living.jpg",
    alt: "Warm Indian living room styled with harmonized home decor elements and dhurrie rug",
    title: "Element-Matched Home Decor",
    description: "We suggest home decors that match your home elements.",
  },
  {
    icon: BedDouble,
    image: "/images/hero-bedroom.jpg",
    alt: "Customised upholstered bed sized perfectly for a contemporary master suite",
    title: "Customised Bed Sizes",
    description: "We make beds in customised sizes to fit in your room.",
  },
  {
    icon: LayoutGrid,
    image: "/images/int_hom1.jpg",
    alt: "Thoughtful open-plan space planning connecting living, dining, and kitchen zones",
    title: "Thoughtful Space Planning",
    description: "We do smart space planning for effortless flow and utility.",
  },
  {
    icon: Compass,
    image: "/images/int_des2.jpg",
    alt: "Vastu-aligned interior spatial layout with sunlit archways",
    title: "Vastu-Aligned Layouts",
    description: "We follow Vastu rules across rooms, entries, and zoning.",
  },
  {
    icon: Wand2,
    image: "/images/why-theme-bedroom.jpg",
    alt: "Theme-based children's and study bedroom with custom storage and sports accents",
    title: "Theme-Based Interiors",
    description:
      "Children's bedroom, sports, car-based, study-based, modern, traditional, or mixed themes.",
  },
  {
    icon: PlugZap,
    image: "/images/int_Des3.jpg",
    alt: "Layered ambient, pendant, and under-cabinet lighting with planned electrical points",
    title: "Planned Electrical Points",
    description: "We suggest electrical points as per your home design.",
  },
  {
    icon: Ruler,
    image: "/images/hero-kitchen.jpg",
    alt: "Ergonomic modular kitchen platform sized accurately to client height",
    title: "Client-Height Ergonomics",
    description:
      "We prefer measurements based on the client's height (e.g., kitchen platform height).",
  },
  {
    icon: Sun,
    image: "/images/why-pooja-unit.jpg",
    alt: "Standard Pooja unit structure crafted in Burma teak and backlit marble",
    title: "Sacred Pooja Units",
    description:
      "We follow standard structures for Pooja units that bring positive energy into the home.",
  },
  {
    icon: ShieldCheck,
    image: "/images/about-client-discussion.jpg",
    alt: "Transparent client discussions reviewing floor plans, 3D visuals, and samples",
    title: "Complete Transparency",
    description: "We maintain clear transparency in materials, scope, and pricing.",
  },
  {
    icon: CheckCircle2,
    image: "/images/about-measurements.jpg",
    alt: "Precise on-site laser and tape measurements before execution",
    title: "Precise Execution",
    description: "Accurate detailing and disciplined on-site craftsmanship.",
  },
  {
    icon: UserCheck,
    image: "/images/about-studio.jpg",
    alt: "Professional interior designer moodboard with timber, marble, brass, and blueprints",
    title: "Professional Designers",
    description: "A professional designer will design your home interiors.",
  },
  {
    icon: Palette,
    image: "/images/about-colour-selection.jpg",
    alt: "Curated colour combinations using paint shade fan decks, veneers, and handloom swatches",
    title: "Curated Colour Palettes",
    description: "We choose perfect colour combinations for every space.",
  },
  {
    icon: Clock,
    image: "/images/hero-dining.jpg",
    alt: "Handover-ready dining and entertaining space delivered on schedule",
    title: "On-Time Delivery",
    description: "Committed project timelines with dependable handover.",
  },
  {
    icon: Layers,
    image: "/images/int_des4.jpg",
    alt: "Interiors crafted across both modular cabinetry and manual custom carpentry",
    title: "Modular & Manual Craft",
    description:
      "We do home interiors in both segments—modular as well as manual.",
  },
  {
    icon: Grid,
    image: "/images/why-cnc-craft.jpg",
    alt: "Custom geometric CNC-cut teakwood jali partition and wall craftsmanship",
    title: "Custom CNC Designs",
    description: "Intricate CNC designs for jali partitions, doors, and walls.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Auto-Scrolling Banner Carousel */}
      <HeroCarousel />

      {/* About Tru HomeSpace Section */}
      <section className="overflow-hidden border-b border-[#E4DDD3] bg-[#FAF8F5] py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          {/* Left Framed Image */}
          <div className="min-w-0 lg:col-span-6">
            <div className="relative pb-3 pl-3 sm:pb-4 sm:pl-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-[92%] w-[94%] rounded-2xl border border-[#8C6239]/75"
              />
              <div className="relative z-10 aspect-[4/3] overflow-hidden rounded-2xl border border-[#E4DDD3] bg-[#F1ECE4] shadow-lg">
                <img
                  src="/images/about-studio.jpg"
                  alt="Tru HomeSpace studio material board with Burma teak, terrazzo, marble, brass hardware, and handloom swatches"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Studio Story & Stats */}
          <div className="min-w-0 space-y-6 lg:col-span-6">
            <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#8C6239]">
              About Tru HomeSpace
            </h2>

            <p className="text-base leading-relaxed text-[#5C554C]">
              At Tru HomeSpace, we design warm, grounded residences across
              Hyderabad and beyond—balancing timeless Indian craftsmanship with
              clean contemporary architecture. From modular kitchens and custom
              Burma teak millwork to Vastu-conscious layouts, natural marble, and
              handloom styling, every detail is thoughtfully tailored around how
              your family lives.
            </p>

            <div className="grid grid-cols-3 gap-6 py-2">
              <div>
                <p className="font-serif-display text-3xl font-bold text-[#8C6239] sm:text-4xl">
                  12+
                </p>
                <p className="mt-1 text-xs font-medium text-[#1F1D1A] sm:text-sm">
                  Years Experience
                </p>
              </div>
              <div>
                <p className="font-serif-display text-3xl font-bold text-[#8C6239] sm:text-4xl">
                  120+
                </p>
                <p className="mt-1 text-xs font-medium text-[#1F1D1A] sm:text-sm">
                  Homes Designed
                </p>
              </div>
              <div>
                <p className="font-serif-display text-3xl font-bold text-[#8C6239] sm:text-4xl">
                  18+
                </p>
                <p className="mt-1 text-xs font-medium text-[#1F1D1A] sm:text-sm">
                  Awards Won
                </p>
              </div>
            </div>

            <div className="pt-1">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-[#8C6239] px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F5] transition-colors hover:bg-[#1F1D1A]"
              >
                Read More
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Interactive Section */}
      <HomeServicesSection />

      {/* Signature Spaces Grid */}
      <section className="bg-[#FAF8F5] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6239]">
                Curated Portfolio
              </span>
              <h2 className="font-serif-display mt-3 text-3xl font-medium text-[#1F1D1A] sm:text-4xl">
                Signature Spaces We Transform
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#1F1D1A] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1F1D1A] transition-colors hover:bg-[#1F1D1A] hover:text-[#FAF8F5] md:self-auto"
            >
              View All Services
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {SIGNATURE_SPACES.map((space) => (
              <article
                key={space.title}
                className="group overflow-hidden rounded-2xl border border-[#E4DDD3] bg-[#F1ECE4]/45 transition-shadow hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={space.image}
                    alt={space.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-7">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8C6239]">
                    {space.category}
                  </span>
                  <h3 className="font-serif-display mt-2 text-2xl font-medium text-[#1F1D1A]">
                    {space.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5C554C]">
                    {space.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Tru HomeSpace — We Do Section */}
      <section className="border-t border-[#E4DDD3] bg-[#F1ECE4] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6239]">
                Why Tru HomeSpace
              </span>
              <h2 className="font-serif-display mt-3 text-3xl font-medium text-[#1F1D1A] sm:text-4xl">
                What We Do for Your Home<span className="text-[#8C6239]">.</span>
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 self-start rounded-full bg-[#1F1D1A] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F5] transition-colors hover:bg-[#8C6239] md:self-auto"
            >
              Discuss Your Home
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {WE_DO_POINTS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="group overflow-hidden rounded-2xl border border-[#E4DDD3] bg-[#FAF8F5] transition-all duration-300 hover:-translate-y-1 hover:border-[#8C6239]/55 hover:shadow-lg"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#F1ECE4]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="relative px-6 pt-0 pb-6">
                    <div className="-mt-6 mb-3.5 flex h-11 w-11 items-center justify-center rounded-full border-4 border-[#FAF8F5] bg-[#1F1D1A] text-[#C8A27A] shadow-sm transition-colors duration-300 group-hover:bg-[#8C6239] group-hover:text-[#FAF8F5]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-serif-display text-xl font-medium text-[#1F1D1A]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#5C554C]">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Consultation Call to Action */}
      <section className="border-t border-[#E4DDD3] bg-[#FAF8F5] py-20">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6239]">
            Start Your Project
          </span>
          <h2 className="font-serif-display mt-3 text-3xl font-medium text-[#1F1D1A] sm:text-5xl">
            Ready to reimagine your home?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#5C554C]">
            Book an introductory consultation with our lead designers to discuss
            your floor plan, timeline, and material vision.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#1F1D1A] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#FAF8F5] transition-colors hover:bg-[#8C6239]"
            >
              Contact Us Today
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-[#1F1D1A] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#1F1D1A] transition-colors hover:bg-[#1F1D1A] hover:text-[#FAF8F5]"
            >
              Meet the Studio
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
