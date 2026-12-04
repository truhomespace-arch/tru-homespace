import Link from "next/link";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#322E29] bg-[#1F1D1A] text-[#FAF8F5]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Studio Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/Tru_home_logo.jpeg"
                alt="Tru HomeSpace logo"
                className="h-12 w-auto rounded-lg bg-white p-0.5 object-contain"
              />
              <div>
                <span className="font-serif-display text-xl font-semibold tracking-wide">
                  Tru HomeSpace
                </span>
                <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#C8A27A]">
                  Interior Design Studio
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#CFC8BE]">
              Crafting warm, tactile residences rooted in natural stone,
              bespoke millwork, and quiet architectural balance.
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A27A]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CFC8BE]">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-white"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="transition-colors hover:text-white"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-white"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Overview */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A27A]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CFC8BE]">
              <li>
                <Link
                  href="/services/interior-design"
                  className="transition-colors hover:text-white"
                >
                  Interior Design
                </Link>
              </li>
              <li>
                <Link
                  href="/services/modular-furniture"
                  className="transition-colors hover:text-white"
                >
                  Modular Furniture
                </Link>
              </li>
              <li>
                <Link
                  href="/services/wall-and-ceiling"
                  className="transition-colors hover:text-white"
                >
                  Wall &amp; Ceiling
                </Link>
              </li>
              <li>
                <Link
                  href="/services/architectural-services"
                  className="transition-colors hover:text-white"
                >
                  Architectural Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Studio Info */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A27A]">
              Studio
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#CFC8BE]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A27A]" />
                <address className="not-italic leading-relaxed">
                  Flat301, floor 3<br />
                  Sriven square building<br />
                  Road.no 7, Vasanthnagar<br />
                  Kphb 500085, Hyderabad
                </address>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C8A27A]" />
                <a
                  href="tel:9666990933"
                  className="transition-colors hover:text-white"
                >
                  9666990933
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C8A27A]" />
                <a
                  href="mailto:truhomespace@gmail.com"
                  className="transition-colors hover:text-white"
                >
                  truhomespace@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Instagram className="h-4 w-4 shrink-0 text-[#C8A27A]" />
                <a
                  href="https://www.instagram.com/truhomespace"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  @truhomespace
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-[#322E29] pt-8 text-center text-xs text-[#9E968B] sm:text-left">
          <p>&copy; {new Date().getFullYear()} Tru HomeSpace Interior Design Studio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
