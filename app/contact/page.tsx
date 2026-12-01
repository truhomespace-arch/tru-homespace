import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Connect with Tru HomeSpace Interior Design Studio in Hyderabad to schedule an in-studio or virtual home interior design consultation.",
};

const STUDIO_DETAILS = [
  {
    icon: MapPin,
    label: "Design Studio",
    value:
      "Flat301, floor 3, Sriven square building, Road.no 7, Vasanthnagar, Kphb 500085, Hyderabad",
  },
  {
    icon: Phone,
    label: "Mobile",
    value: "9666990933",
  },
  {
    icon: Mail,
    label: "Email",
    value: "truhomespace@gmail.com",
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
      {/* Header */}
      <section className="border-b border-[#E4DDD3] bg-[#F1ECE4] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6239]">
            Contact Us
          </span>
          <h1 className="font-serif-display mt-3 max-w-3xl text-4xl font-medium leading-tight text-[#1F1D1A] sm:text-5xl lg:text-6xl">
            Let&apos;s begin shaping your home.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#5C554C] sm:text-lg">
            Whether you&apos;re breaking ground on a new residence or refreshing a
            single room, reach out to schedule a complimentary discovery call.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="bg-[#F1ECE4]/40 py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:px-10">
          {/* Left Info Column */}
          <div className="space-y-8 lg:col-span-5">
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
                    className="flex items-start gap-4 rounded-2xl border border-[#E4DDD3] bg-[#FAF8F5] p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1F1D1A] text-[#FAF8F5]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8C6239]">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#1F1D1A]">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
