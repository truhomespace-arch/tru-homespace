import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Compass,
  Layers,
  PhoneCall,
  ShieldCheck,
  Sparkles,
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

const WHY_CHOOSE_US = [
  {
    icon: Sparkles,
    title: "End-to-End Turnkey Execution",
    description:
      "From 3D concept visualization and civil modifications to custom carpentry, lighting, and final styling, we manage every stage under one roof.",
  },
  {
    icon: Compass,
    title: "Vastu & Spatial Harmony",
    description:
      "Layouts thoughtfully planned around natural daylight, cross-ventilation, and Vastu principles without compromising contemporary aesthetics.",
  },
  {
    icon: Layers,
    title: "Authentic Materials & Craft",
    description:
      "Moisture-resistant BWP plywood, seasoned Burma teak, natural marble, and branded hardware engineered to perform in Indian climates.",
  },
  {
    icon: Clock,
    title: "Transparent Costs & Timelines",
    description:
      "Clear itemized quotes with zero hidden surprises and milestone-tracked site schedules so you move in on time.",
  },
  {
    icon: Users,
    title: "Dedicated Design Team",
    description:
      "Direct collaboration with senior interior architects, 3D visualizers, and site supervisors from initial brief to handover.",
  },
  {
    icon: ShieldCheck,
    title: "10-Year Craft Assurance",
    description:
      "Long-term service warranty across modular kitchens, wardrobes, and custom millwork for complete peace of mind.",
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
                  className="rounded-2xl border border-[#E4DDD3] bg-[#FAF8F5] p-8 transition-shadow hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1F1D1A] text-[#C8A27A]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif-display mt-5 text-2xl font-medium text-[#1F1D1A]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C554C]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
