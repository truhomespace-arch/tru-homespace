import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Compass,
  Layers,
  Palette,
  PhoneCall,
  PlugZap,
  Ruler,
  Sparkles,
  Sun,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Tru HomeSpace Interior Design Studio in Hyderabad — crafting elegant, functional, and personalized residential and commercial interiors.",
};

const WORK_PROCESS = [
  {
    number: "01",
    title: "Strategy And Planning",
    description:
      "We understand your space, requirements, and vision to create a clear and practical design plan.",
  },
  {
    number: "02",
    title: "Concept Design",
    description:
      "Our team develops creative concepts with layouts, materials, and 3D visuals tailored to your style.",
  },
  {
    number: "03",
    title: "Design Development",
    description:
      "We finalize designs, select materials, and prepare detailed plans for smooth execution and delivery.",
  },
];

const STUDIO_MOMENTS = [
  {
    title: "Client Discussions",
    tag: "Collaborative Planning",
    image: "/images/about-client-discussion.jpg",
    alt: "Tru HomeSpace designer discussing floor plans and 3D interior concepts with homeowners",
    description:
      "One-on-one consultations to align on your lifestyle, room priorities, storage requirements, and budget.",
  },
  {
    title: "Colour & Finish Selection",
    tag: "Material Guidance",
    image: "/images/about-colour-selection.jpg",
    alt: "Designer guiding clients through paint shade fan decks, wood veneers, brass handles, and handloom swatches",
    description:
      "Hands-on suggestions comparing paint shades, Burma teak veneers, laminates, and handloom fabrics in natural light.",
  },
  {
    title: "Taking Home Measurements",
    tag: "Precision On-Site",
    image: "/images/about-measurements.jpg",
    alt: "Interior architect taking precise laser and tape measurements inside a sunlit Indian apartment",
    description:
      "Accurate on-site laser and tape measurements—including ergonomic heights tailored to your family—before fabrication.",
  },
];

const WHY_CHOOSE_US = [
  {
    icon: Sparkles,
    image: "/images/int_hom1.jpg",
    alt: "Turnkey open-plan Indian living, dining, and kitchen interior by Tru HomeSpace",
    title: "End-to-End Turnkey Execution",
    description:
      "From 3D visualization and precise execution to custom carpentry and final styling, we manage every stage under one roof.",
  },
  {
    icon: Compass,
    image: "/images/int_des2.jpg",
    alt: "Vastu-aligned spatial flow with backlit archway and modular kitchen",
    title: "Space Planning & Vastu Harmony",
    description:
      "Thoughtful space planning aligned with Vastu rules, natural daylight, and cross-ventilation without compromising aesthetics.",
  },
  {
    icon: Ruler,
    image: "/images/int_des4.jpg",
    alt: "Ergonomic Indian modular kitchen platform sized for client comfort",
    title: "Custom Sizes & Client-Height Sizing",
    description:
      "Beds made in customised sizes to fit your room and ergonomic heights—such as kitchen platforms—measured to the client's height.",
  },
  {
    icon: Palette,
    image: "/images/why-theme-bedroom.jpg",
    alt: "Theme-based children's and study bedroom with custom storage and colour accents",
    title: "Themes, Colours & Matching Decor",
    description:
      "Theme-based interiors (kids, sports, car, study, modern, or traditional) with balanced colour combinations and matching home decor.",
  },
  {
    icon: Sun,
    image: "/images/why-pooja-unit.jpg",
    alt: "Carved Burma teak and backlit marble Pooja unit mandir niche",
    title: "Sacred Pooja Units",
    description:
      "Standard Pooja unit structures thoughtfully proportioned and crafted to bring warmth and positive energy into your home.",
  },
  {
    icon: PlugZap,
    image: "/images/int_Des3.jpg",
    alt: "Layered pendant, under-cabinet, and ambient lighting with planned electrical points",
    title: "Planned Electrical & Lighting Points",
    description:
      "Electrical switchboards, appliance sockets, and lighting points mapped precisely around your furniture and daily routines.",
  },
  {
    icon: Layers,
    image: "/images/why-cnc-craft.jpg",
    alt: "Custom geometric CNC jali wooden partition and modular carpentry",
    title: "Modular, Manual & CNC Craft",
    description:
      "Interiors crafted across both modular and manual carpentry segments using BWP ply, Burma teak, and intricate custom CNC designs.",
  },
  {
    icon: Clock,
    image: "/images/about-studio.jpg",
    alt: "Architectural floor plans and curated material samples for transparent execution",
    title: "Transparency & On-Time Delivery",
    description:
      "Clear itemized quotes with complete transparency, disciplined site schedules, and punctual handover.",
  },
  {
    icon: Users,
    image: "/images/int_bed.jpg",
    alt: "Designer master bedroom suite with full-height wardrobe and cove lighting",
    title: "Professional Designers & 10-Yr Support",
    description:
      "Dedicated professional designers from concept to completion, backed by our 10-year craft assurance on modular and custom work.",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* About Us Editorial Hero Model */}
      <section className="relative overflow-hidden border-b border-dashed border-[#D9CEBE] bg-[#FAF8F5] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy Column */}
            <div className="space-y-6 lg:col-span-6 lg:text-right">
              <h1 className="font-serif-display text-4xl font-semibold leading-[1.12] tracking-tight text-[#1F1D1A] sm:text-5xl">
                We Create Stunning
                <span className="mt-1 block text-[#8C6239]">
                  Interior Spaces
                </span>
              </h1>

              <div className="space-y-4 text-sm leading-relaxed text-[#5C554C] sm:text-base">
                <p>
                  Tru HomeSpace Interior Design Studio is a Hyderabad-based
                  design firm specializing in creating elegant, functional, and
                  personalized interiors for residential and commercial spaces.
                </p>
                <p>
                  From concept to completion, we deliver thoughtfully designed
                  environments using premium materials, smart planning, and
                  precise execution. Every space we design reflects your
                  lifestyle, enhances comfort, and brings your vision to life
                  with timeless style.
                </p>
              </div>

              <p className="text-sm font-bold tracking-wide text-[#1F1D1A]">
                Tru HomeSpace Design Team
              </p>

              <div className="border-t border-dashed border-[#D9CEBE] pt-6">
                <div className="inline-flex items-center gap-4 lg:flex-row">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#8C6239] text-[#FAF8F5] shadow-sm">
                    <PhoneCall className="h-5 w-5" />
                  </span>
                  <div className="text-left">
                    <p className="text-xs font-semibold text-[#1F1D1A]">
                      Have any questions?
                    </p>
                    <a
                      href="tel:+919666990933"
                      className="font-serif-display mt-0.5 block text-xl font-bold tracking-wide text-[#8C6239] transition-colors hover:text-[#1F1D1A] sm:text-2xl"
                    >
                      +91 96669 90933
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Framed Image + Overlapping Quote Card */}
            <div className="lg:col-span-6">
              <div className="relative pb-16 sm:pr-6 sm:pb-12">
                {/* Dark Espresso Architectural Backdrop Block */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 hidden h-[88%] w-[52%] bg-[#1F1D1A] sm:block"
                />

                {/* Main Interior Photo */}
                <div className="relative z-10 aspect-[4/4.3] overflow-hidden border border-[#E4DDD3] bg-[#F1ECE4] shadow-xl sm:mr-6 sm:mt-6">
                  <img
                    src="/images/int_des5.jpg"
                    alt="Luxury Indian living room designed by Tru HomeSpace with backlit wooden partition, marble TV wall, and brass chandelier"
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                {/* Overlapping Dark Quote Card */}
                <div className="relative z-20 mx-4 -mt-12 bg-[#1F1D1A] p-6 text-[#FAF8F5] shadow-2xl sm:absolute sm:bottom-0 sm:left-0 sm:mx-0 sm:mt-0 sm:max-w-sm sm:p-7">
                  <div className="border-l-2 border-[#C8A27A] pl-4">
                    <p className="text-xs leading-relaxed text-[#E7E1D8] sm:text-sm">
                      Every space tells a story &mdash; we design yours with
                      purpose, elegance, and attention to detail that truly
                      stands out.
                    </p>
                    <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-[#C8A27A]">
                      Tru HomeSpace Interiors
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Work Process Section */}
      <section className="relative overflow-hidden bg-[#1F1D1A] py-24 text-[#FAF8F5] lg:py-28">
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          {/* Background Outlined Watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex select-none items-center justify-center overflow-hidden"
          >
            <span
              className="whitespace-nowrap text-6xl font-bold uppercase tracking-[0.14em] text-transparent sm:text-8xl lg:text-[7.5rem]"
              style={{ WebkitTextStroke: "1px rgba(250, 248, 245, 0.09)" }}
            >
              Work Process
            </span>
          </div>

          <div className="relative z-10 grid gap-12 md:grid-cols-3 md:gap-10">
            {WORK_PROCESS.map((step, index) => (
              <div
                key={step.number}
                className={index === 1 ? "md:mt-14" : undefined}
              >
                <span
                  className="font-serif-display block text-5xl font-bold tracking-tight text-transparent sm:text-6xl"
                  style={{ WebkitTextStroke: "1.5px #C8A27A" }}
                >
                  {step.number}
                </span>
                <h2 className="font-serif-display mt-4 text-2xl font-semibold text-[#FAF8F5] sm:text-[1.65rem]">
                  {step.title}
                </h2>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#CFC8BE]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio In Action — Client Discussions, Colour Selection & Measurements */}
      <section className="border-b border-[#E4DDD3] bg-[#FAF8F5] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6239]">
              How We Collaborate
            </span>
            <h2 className="font-serif-display mt-3 text-3xl font-semibold leading-tight text-[#1F1D1A] sm:text-4xl">
              From personal discussions to on-site precision
              <span className="text-[#8C6239]">.</span>
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {STUDIO_MOMENTS.map((moment) => (
              <article
                key={moment.title}
                className="group overflow-hidden rounded-2xl border border-[#E4DDD3] bg-[#F1ECE4]/45 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F1ECE4]">
                  <img
                    src={moment.image}
                    alt={moment.alt}
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-7">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8C6239]">
                    {moment.tag}
                  </span>
                  <h3 className="font-serif-display mt-2 text-2xl font-medium text-[#1F1D1A]">
                    {moment.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5C554C]">
                    {moment.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="border-b border-[#E4DDD3] bg-[#F1ECE4] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6239]">
                Why Choose Us
              </span>
              <h2 className="font-serif-display mt-3 text-3xl font-semibold leading-tight text-[#1F1D1A] sm:text-4xl">
                Thoughtful design, reliable delivery, and lasting craft
                <span className="text-[#8C6239]">.</span>
              </h2>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 self-start rounded-full bg-[#1F1D1A] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F5] transition-colors hover:bg-[#8C6239] md:self-auto"
            >
              Start Your Project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="group overflow-hidden rounded-2xl border border-[#E4DDD3] bg-[#FAF8F5] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#F1ECE4]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="relative px-7 pt-0 pb-7">
                    <div className="-mt-6 mb-4 flex h-12 w-12 items-center justify-center rounded-full border-4 border-[#FAF8F5] bg-[#1F1D1A] text-[#C8A27A] shadow-sm">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-serif-display text-2xl font-medium text-[#1F1D1A]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5C554C]">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
