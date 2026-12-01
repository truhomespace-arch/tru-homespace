import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bath,
  CheckCircle2,
  Hammer,
  Home,
  LampFloor,
  Monitor,
  PenTool,
} from "lucide-react";
import { SERVICE_PAGES } from "@/lib/services-data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Tru HomeSpace services: full-home interior architecture, custom kitchens & baths, bespoke millwork, furniture curation, and turnkey renovation.",
};

const SERVICES = [
  {
    icon: Home,
    title: "Full-Home Interior Architecture",
    tag: "End-to-End",
    description:
      "Comprehensive spatial planning, elevation drawings, lighting design, and material specification for new builds and complete residential transformations.",
    deliverables: [
      "Architectural floor plans & furniture layouts",
      "Reflected ceiling & layered lighting plans",
      "Finish schedules & stone/timber curation",
    ],
  },
  {
    icon: Bath,
    title: "Bespoke Kitchens & Spa Baths",
    tag: "Signature",
    description:
      "Tailored culinary and bath sanctuaries balancing fluted cabinetry, natural marble or travertine slabs, and concealed storage.",
    deliverables: [
      "Custom cabinetry & island joinery drawings",
      "Plumbing fixture & hardware specification",
      "Tile patterns & waterproof detailing",
    ],
  },
  {
    icon: PenTool,
    title: "Custom Millwork & Built-Ins",
    tag: "Craftsmanship",
    description:
      "Bespoke bookshelves, media walls, walk-in wardrobes, and banquette seating fabricated with local master woodworkers.",
    deliverables: [
      "Detailed shop drawings & wood stain samples",
      "Integrated architectural LED lighting",
      "Artisan hardware selection",
    ],
  },
  {
    icon: LampFloor,
    title: "Furniture, Textile & Art Curation",
    tag: "Styling",
    description:
      "Thoughtfully layered furniture, custom drapery, hand-knotted rugs, and gallery-grade artworks tailored to your room proportions.",
    deliverables: [
      "Trade-exclusive furniture procurement",
      "Custom upholstery & window treatments",
      "White-glove delivery & final styling",
    ],
  },
  {
    icon: Hammer,
    title: "Turnkey Renovation Management",
    tag: "Execution",
    description:
      "Seamless site coordination between architects, general contractors, and craftspeople so design intent is preserved at every step.",
    deliverables: [
      "Contractor bid review & timeline tracking",
      "Weekly site walkthroughs & quality checks",
      "Punch-list resolution through handover",
    ],
  },
  {
    icon: Monitor,
    title: "Single-Room & Virtual Refresh",
    tag: "Flexible",
    description:
      "Focused design direction for a single living room, bedroom, or home office complete with 3D moodboards and a shoppable sourcing guide.",
    deliverables: [
      "2D layout & 3D visual concept board",
      "Paint, wallpaper & lighting palette",
      "Curated purchasing list with links",
    ],
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Brief",
    detail:
      "We tour your space, align on functional needs, aesthetic inspirations, investment range, and target move-in timeline.",
  },
  {
    step: "02",
    title: "Concept & Materiality",
    detail:
      "Our studio presents spatial floor plans, 3D perspectives, and physical stone, wood, brass, and textile sample trays.",
  },
  {
    step: "03",
    title: "Technical Detailing",
    detail:
      "Every elevation, lighting point, and millwork joint is documented into build-ready drawings and procurement schedules.",
  },
  {
    step: "04",
    title: "Build & White-Glove Reveal",
    detail:
      "We oversee site craftsmanship, receive all furnishings, style every shelf and artwork, and welcome you home.",
  },
];

export default function ServicesPage() {
  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#E4DDD3] bg-[#F1ECE4] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6239]">
            Our Services
          </span>
          <h1 className="font-serif-display mt-3 max-w-3xl text-4xl font-medium leading-tight text-[#1F1D1A] sm:text-5xl lg:text-6xl">
            Tailored interior services from first sketch to final styling.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#5C554C] sm:text-lg">
            Whether commissioning a full architectural renovation or refining a
            single sanctuary room, our studio delivers clarity, craft, and
            calm execution.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_PAGES.map((item) => (
              <Link
                key={item.slug}
                href={item.href}
                className="group flex items-center justify-between rounded-xl border border-[#E4DDD3] bg-[#FAF8F5] px-5 py-4 transition-all hover:border-[#8C6239] hover:shadow-sm"
              >
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8C6239]">
                    Explore
                  </span>
                  <span className="font-serif-display text-lg font-medium text-[#1F1D1A] group-hover:text-[#8C6239]">
                    {item.title}
                  </span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#8C6239] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Craft Highlight */}
      <section className="bg-[#FAF8F5] py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <div className="space-y-5 lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6239]">
              Bespoke Craftsmanship
            </span>
            <h2 className="font-serif-display text-3xl font-medium text-[#1F1D1A] sm:text-4xl">
              Custom millwork &amp; architectural detailing built for your home.
            </h2>
            <p className="text-base leading-relaxed text-[#5C554C]">
              Off-the-shelf fixtures rarely unlock a room&apos;s true potential.
              Our studio designs custom fluted vanities, floating stone basins,
              integrated wardrobes, and architectural paneling down to the
              millimeter.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#1F1D1A] px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F5] transition-colors hover:bg-[#8C6239]"
            >
              Request a Proposal
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="overflow-hidden rounded-2xl border border-[#E4DDD3] lg:col-span-6">
            <img
              src="/images/service-craft.jpg"
              alt="Custom fluted oak vanity, honed travertine basin, and aged brass wall faucet"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="border-y border-[#E4DDD3] bg-[#F1ECE4] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6239]">
              What We Offer
            </span>
            <h2 className="font-serif-display mt-3 text-3xl font-medium text-[#1F1D1A] sm:text-4xl">
              Six core disciplines, tailored to your scope.
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  className="flex flex-col justify-between rounded-2xl border border-[#E4DDD3] bg-[#FAF8F5] p-8"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1F1D1A] text-[#FAF8F5]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-[#F1ECE4] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C6239]">
                        {service.tag}
                      </span>
                    </div>
                    <h3 className="font-serif-display mt-6 text-2xl font-medium text-[#1F1D1A]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#5C554C]">
                      {service.description}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2.5 border-t border-[#E4DDD3] pt-5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs text-[#5C554C]"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8C6239]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-Step Process */}
      <section className="bg-[#FAF8F5] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6239]">
              How We Work
            </span>
            <h2 className="font-serif-display mt-3 text-3xl font-medium text-[#1F1D1A] sm:text-4xl">
              A calm, structured four-stage studio process.
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((phase) => (
              <div
                key={phase.step}
                className="rounded-2xl border border-[#E4DDD3] bg-[#F1ECE4]/45 p-7"
              >
                <span className="font-serif-display text-3xl font-semibold text-[#8C6239]">
                  {phase.step}
                </span>
                <h3 className="font-serif-display mt-4 text-xl font-medium text-[#1F1D1A]">
                  {phase.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C554C]">
                  {phase.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-2xl bg-[#1F1D1A] px-8 py-12 text-[#FAF8F5] sm:flex sm:items-center sm:justify-between sm:px-12">
            <div>
              <h3 className="font-serif-display text-2xl font-medium sm:text-3xl">
                Have a floor plan or project timeline in mind?
              </h3>
              <p className="mt-2 text-sm text-[#CFC8BE]">
                Share your goals and our team will prepare a custom scope
                estimate.
              </p>
            </div>
            <Link
              href="/contact"
              className="mt-6 inline-flex shrink-0 items-center gap-2 rounded-full bg-[#FAF8F5] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#1F1D1A] transition-colors hover:bg-[#C8A27A] sm:mt-0"
            >
              Book Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
