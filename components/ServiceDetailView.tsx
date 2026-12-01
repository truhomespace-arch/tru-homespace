import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SERVICE_PAGES, type ServicePageData } from "@/lib/services-data";

interface ServiceDetailViewProps {
  service: ServicePageData;
}

export default function ServiceDetailView({ service }: ServiceDetailViewProps) {
  const otherServices = SERVICE_PAGES.filter((item) => item.slug !== service.slug);

  return (
    <div>
      {/* Hero Banner Split */}
      <section className="border-b border-[#E4DDD3] bg-[#F1ECE4] py-16 lg:py-22">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <div className="space-y-5 lg:col-span-6">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#8C6239] transition-colors hover:text-[#1F1D1A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Services
            </Link>

            <div>
              <span className="block text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6239]">
                {service.tagline}
              </span>
              <h1 className="font-serif-display mt-2 text-4xl font-semibold leading-tight text-[#1F1D1A] sm:text-5xl lg:text-6xl">
                {service.title}
                <span className="text-[#8C6239]">.</span>
              </h1>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-[#5C554C] sm:text-lg">
              {service.subtitle}
            </p>

            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#1F1D1A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F5] transition-colors hover:bg-[#8C6239]"
              >
                Request Consultation
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative pb-4 pl-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-[92%] w-[94%] rounded-2xl border border-[#8C6239]/70"
              />
              <div className="relative z-10 aspect-[16/11] overflow-hidden rounded-2xl border border-[#E4DDD3] bg-[#FAF8F5] shadow-xl">
                <img
                  src={service.heroImage}
                  alt={service.heroAlt}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Deliverables */}
      <section className="border-b border-[#E4DDD3] bg-[#FAF8F5] py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <div className="overflow-hidden rounded-2xl border border-[#E4DDD3] lg:col-span-6">
            <img
              src={service.secondaryImage}
              alt={service.secondaryAlt}
              className="aspect-[16/11] h-full w-full object-cover"
            />
          </div>

          <div className="space-y-6 lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6239]">
              Scope &amp; Craft
            </span>
            <h2 className="font-serif-display text-3xl font-medium text-[#1F1D1A] sm:text-4xl">
              {service.overviewTitle}
            </h2>
            <p className="text-base leading-relaxed text-[#5C554C]">
              {service.overviewBody}
            </p>

            <ul className="space-y-3 border-t border-[#E4DDD3] pt-5">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-[#1F1D1A]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6239]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What's Included Grid */}
      <section className="border-b border-[#E4DDD3] bg-[#F1ECE4] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6239]">
              What We Deliver
            </span>
            <h2 className="font-serif-display mt-3 text-3xl font-medium text-[#1F1D1A] sm:text-4xl">
              Specialized {service.title} Solutions
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {service.offerings.map((offering) => (
              <article
                key={offering.title}
                className="rounded-2xl border border-[#E4DDD3] bg-[#FAF8F5] p-8 transition-shadow hover:shadow-md"
              >
                <h3 className="font-serif-display text-2xl font-medium text-[#1F1D1A]">
                  {offering.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5C554C]">
                  {offering.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Process Strip */}
      <section className="bg-[#1F1D1A] py-20 text-[#FAF8F5]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C8A27A]">
            Execution Workflow
          </span>
          <h2 className="font-serif-display mt-3 text-3xl font-medium sm:text-4xl">
            How we deliver {service.title.toLowerCase()}
          </h2>

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {service.process.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#322E29] bg-[#26231F] p-8"
              >
                <span className="font-serif-display text-3xl font-bold text-[#C8A27A]">
                  {item.step}
                </span>
                <h3 className="font-serif-display mt-4 text-2xl font-medium text-[#FAF8F5]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CFC8BE]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Other Services */}
      <section className="bg-[#FAF8F5] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6239]">
                Explore More
              </span>
              <h2 className="font-serif-display mt-2 text-3xl font-medium text-[#1F1D1A]">
                Other Tru HomeSpace Services
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#8C6239] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F5] transition-colors hover:bg-[#1F1D1A]"
            >
              Contact Us
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                href={item.href}
                className="group flex flex-col justify-between rounded-2xl border border-[#E4DDD3] bg-[#F1ECE4]/55 p-7 transition-all hover:border-[#8C6239] hover:bg-[#F1ECE4]"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8C6239]">
                    {item.tagline}
                  </span>
                  <h3 className="font-serif-display mt-2 text-2xl font-medium text-[#1F1D1A] group-hover:text-[#8C6239]">
                    {item.title}
                  </h3>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1F1D1A]">
                  Explore Service
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
