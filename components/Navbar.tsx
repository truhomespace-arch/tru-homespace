"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SERVICE_PAGES } from "@/lib/services-data";

const PRIMARY_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement | null>(null);

  const normalizedPath =
    pathname === "/" ? "/" : pathname.replace(/\/+$/, "");

  const isActive = (href: string) => normalizedPath === href;
  const isServicesActive =
    normalizedPath === "/services" || normalizedPath.startsWith("/services/");

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E4DDD3] bg-[#FAF8F5]/95 backdrop-blur-md">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10"
      >
        {/* Brand Logo */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none"
          onClick={() => setMobileOpen(false)}
        >
          <img
            src="/images/Tru_home_logo.jpeg"
            alt="Tru HomeSpace Interior Design Studio logo"
            className="h-12 w-auto rounded-lg border border-[#E4DDD3] bg-white object-contain p-0.5"
          />
          <div className="leading-tight">
            <span className="font-serif-display block text-xl font-semibold tracking-wide text-[#1F1D1A]">
              Tru HomeSpace
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#8C6239]">
              Interior Design Studio
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-9 md:flex">
          {PRIMARY_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-1.5 text-sm font-medium tracking-wide transition-colors ${
                    active
                      ? "text-[#1F1D1A]"
                      : "text-[#5C554C] hover:text-[#1F1D1A]"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-[#8C6239] transition-all duration-300 ${
                      active ? "w-full" : "w-0"
                    }`}
                  />
                </Link>
              </li>
            );
          })}

          {/* Services Dropdown */}
          <li
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <div className="flex items-center gap-1">
              <Link
                href="/services"
                aria-current={isServicesActive ? "page" : undefined}
                className={`relative py-1.5 text-sm font-medium tracking-wide transition-colors ${
                  isServicesActive
                    ? "text-[#8C6239]"
                    : "text-[#5C554C] hover:text-[#1F1D1A]"
                }`}
              >
                Services
                <span
                  className={`absolute bottom-0 left-0 h-[2px] bg-[#8C6239] transition-all duration-300 ${
                    isServicesActive ? "w-full" : "w-0"
                  }`}
                />
              </Link>
              <button
                type="button"
                aria-label="Toggle Services submenu"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`p-1 transition-colors focus:outline-none ${
                  isServicesActive || servicesOpen
                    ? "text-[#8C6239]"
                    : "text-[#5C554C] hover:text-[#1F1D1A]"
                }`}
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            {servicesOpen && (
              <div className="absolute top-full left-0 z-50 pt-3">
                <div className="w-60 rounded-md border border-[#E4DDD3] bg-white py-2 shadow-xl">
                  {SERVICE_PAGES.map((item) => {
                    const itemActive = isActive(item.href);
                    return (
                      <Link
                        key={item.slug}
                        href={item.href}
                        onClick={() => setServicesOpen(false)}
                        className={`block px-6 py-3 text-sm font-medium transition-colors ${
                          itemActive
                            ? "bg-[#F1ECE4] text-[#8C6239]"
                            : "text-[#5C554C] hover:bg-[#FAF8F5] hover:text-[#1F1D1A]"
                        }`}
                      >
                        {item.title}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </li>
        </ul>

        {/* Desktop Contact Us Button */}
        <div className="hidden md:block">
          <Link
            href="/contact"
            aria-current={isActive("/contact") ? "page" : undefined}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF8F5] transition-all ${
              isActive("/contact")
                ? "bg-[#8C6239]"
                : "bg-[#1F1D1A] hover:bg-[#8C6239]"
            }`}
          >
            Contact Us
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E4DDD3] text-[#1F1D1A] transition-colors hover:bg-[#F1ECE4] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E4DDD3] bg-[#FAF8F5] px-6 py-6 md:hidden">
          <ul className="flex flex-col gap-3">
            {PRIMARY_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      active
                        ? "bg-[#F1ECE4] text-[#1F1D1A]"
                        : "text-[#5C554C] hover:bg-[#F1ECE4]/60 hover:text-[#1F1D1A]"
                    }`}
                  >
                    <span>{link.label}</span>
                    {active && (
                      <span className="h-2 w-2 rounded-full bg-[#8C6239]" />
                    )}
                  </Link>
                </li>
              );
            })}

            {/* Mobile Services Expandable Menu */}
            <li>
              <div
                className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                  isServicesActive
                    ? "bg-[#F1ECE4] text-[#1F1D1A]"
                    : "text-[#5C554C]"
                }`}
              >
                <Link
                  href="/services"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1"
                >
                  Services
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  aria-expanded={mobileServicesOpen}
                  aria-label="Expand Services submenu"
                  className="p-1 text-[#8C6239]"
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileServicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>

              {mobileServicesOpen && (
                <ul className="mt-2 ml-4 space-y-1 border-l border-[#E4DDD3] pl-4">
                  {SERVICE_PAGES.map((item) => {
                    const itemActive = isActive(item.href);
                    return (
                      <li key={item.slug}>
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                            itemActive
                              ? "bg-[#F1ECE4] text-[#8C6239]"
                              : "text-[#5C554C] hover:text-[#1F1D1A]"
                          }`}
                        >
                          {item.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          </ul>

          <div className="mt-5 border-t border-[#E4DDD3] pt-5">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              aria-current={isActive("/contact") ? "page" : undefined}
              className={`flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF8F5] transition-colors ${
                isActive("/contact")
                  ? "bg-[#8C6239]"
                  : "bg-[#1F1D1A] hover:bg-[#8C6239]"
              }`}
            >
              Contact Us
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
