import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Connect with Tru HomeSpace Interior Design Studio in Vasanth Nagar, KPHB, Hyderabad to schedule an in-studio or virtual consultation.",
};

const STUDIO_MAP_URL =
  "https://www.google.com/maps/search/130%2C%20Vasanth%20Nagar/@17.495174407958984,78.386962890625,17z?hl=en";

const STUDIO_MAP_EMBED_URL =
  "https://maps.google.com/maps?q=17.495174407958984,78.386962890625&z=17&output=embed";

const STUDIO_DETAILS = [
  {
    icon: MapPin,
    label: "Design Studio",
    value:
      "Flat301, floor 3, Sriven square building, Road.no 7, Vasanthnagar, Kphb 500085, Hyderabad",
    href: STUDIO_MAP_URL,
    external: true,
  },
  {
    icon: Phone,
    label: "Mobile",
    value: "9666990933",
    href: "tel:9666990933",
    external: false,
  },
  {
    icon: Mail,
    label: "Email",
    value: "truhomespace@gmail.com",
    href: "mailto:truhomespace@gmail.com",
    external: false,
  },
  {
    icon: Clock,
    label: "Studio Hours",
    value: "Mon – Sat, 9:30 AM – 6:30 PM (By Appointment)",
  },
];

export default function ContactPage() {
  return (
    <div>
      {/* Top Banner Image with Centered Text */}
      <section className="relative flex min-h-[340px] items-center justify-center overflow-hidden bg-[#1F1D1A] py-20 sm:min-h-[400px] lg:min-h-[440px]">
        <img
          src="/images/int_des4.jpg"
          alt="Tru HomeSpace modular interior studio showcase"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#1F1D1A]/65" />

        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center text-[#FAF8F5]">
          <h1 className="font-serif-display text-4xl font-medium tracking-tight sm:text-5xl lg:text-6xl">
            Contact Us
          </h1>
          <div className="mx-auto my-5 h-[2px] w-14 bg-[#C8A27A]" />
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[#E7E1D8] sm:text-base">
            Have Questions Or Need Assistance? Contact Us Today &mdash;
            We&apos;re Here To Help With Expert Support, Personalized
            Solutions, And Prompt Responses.
          </p>
        </div>
      </section>

      {/* Enquiry Form & Contact Details */}
      <section className="border-b border-[#E4DDD3] bg-[#FAF8F5] py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:px-10">
          {/* Left Info Column */}
          <div className="min-w-0 space-y-8 lg:col-span-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6239]">
                Visit &amp; Connect
              </span>
              <h2 className="font-serif-display mt-3 text-3xl font-medium text-[#1F1D1A]">
                Tru HomeSpace Material Library &amp; Atelier
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C554C]">
                Our studio houses curated stone slabs, timber samples, and
                artisan textiles so you can experience every finish in person
                before fabrication begins.
              </p>
            </div>

            <div className="space-y-4">
              {STUDIO_DETAILS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-4 rounded-2xl border border-[#E4DDD3] bg-[#F1ECE4]/55 p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1F1D1A] text-[#FAF8F5]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8C6239]">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noopener noreferrer" : undefined}
                          className="mt-1 block text-sm font-medium text-[#1F1D1A] transition-colors hover:text-[#8C6239]"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="mt-1 text-sm font-medium text-[#1F1D1A]">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Enquiry Form Column */}
          <div className="min-w-0 lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Map & Experience Center Card Section */}
      <section className="bg-[#1F1D1A] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
          <div className="rounded-2xl border border-[#322E29] bg-[#F1ECE4] p-6 shadow-2xl sm:p-10 lg:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Map Frame */}
              <div className="min-w-0 lg:col-span-6">
                <div className="overflow-hidden rounded-xl border border-[#D9CEBE] bg-[#FAF8F5] shadow-sm">
                  <iframe
                    title="Tru HomeSpace Studio Location — 130, Vasanth Nagar, KPHB, Hyderabad"
                    src={STUDIO_MAP_EMBED_URL}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-[320px] w-full border-0 sm:h-[380px]"
                  />
                </div>
              </div>

              {/* Right Studio Experience Details */}
              <div className="min-w-0 space-y-5 lg:col-span-6">
                <h2 className="font-serif-display text-3xl font-medium leading-tight text-[#1F1D1A] sm:text-4xl">
                  Experience Our Designs In Vasanth Nagar
                </h2>

                <p className="text-sm font-semibold text-[#8C6239]">
                  Tru HomeSpace &mdash; KPHB, Hyderabad Interior Design Studio
                </p>

                <p className="text-sm leading-relaxed text-[#5C554C]">
                  Flat301, floor 3, Sriven square building, Road.no 7,
                  Vasanthnagar, Kphb 500085, Hyderabad
                </p>

                <div className="border-l-4 border-[#1F1D1A] bg-[#FAF8F5] px-5 py-4 shadow-sm">
                  <p className="text-xs font-semibold uppercase leading-relaxed tracking-[0.1em] text-[#1F1D1A]">
                    Explore Modular Kitchens, Living Spaces, Custom Wardrobes,
                    Wall Paneling &amp; More...
                  </p>
                </div>

                <div className="pt-1">
                  <a
                    href={STUDIO_MAP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1F1D1A] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F5] transition-colors hover:bg-[#8C6239]"
                  >
                    Open in Google Maps
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
