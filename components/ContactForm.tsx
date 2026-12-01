"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

const PROJECT_TYPES = [
  "Full-Home Interior Design",
  "Kitchen & Bath Remodel",
  "Custom Millwork & Built-Ins",
  "Furniture & Styling Curation",
  "Single-Room Consultation",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#E4DDD3] bg-[#FAF8F5] p-10 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1F1D1A] text-[#C8A27A]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="font-serif-display mt-5 text-3xl font-medium text-[#1F1D1A]">
          Thank you, {name || "friend"}.
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#5C554C]">
          We&apos;ve received your inquiry for{" "}
          <span className="font-medium text-[#1F1D1A]">{projectType}</span>. A
          senior Tru HomeSpace designer will reach out to{" "}
          <span className="font-medium text-[#1F1D1A]">{email}</span> within one
          business day to schedule your consultation.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setPhone("");
            setMessage("");
          }}
          className="mt-7 rounded-full border border-[#1F1D1A] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1F1D1A] transition-colors hover:bg-[#1F1D1A] hover:text-[#FAF8F5]"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-2xl border border-[#E4DDD3] bg-[#FAF8F5] p-8 sm:p-10"
    >
      <div>
        <h2 className="font-serif-display text-2xl font-medium text-[#1F1D1A] sm:text-3xl">
          Request a Design Consultation
        </h2>
        <p className="mt-1.5 text-sm text-[#5C554C]">
          Tell us about your residence, timeline, and design goals.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#1F1D1A]"
          >
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Morgan"
            className="mt-2 w-full rounded-xl border border-[#E4DDD3] bg-white px-4 py-3 text-sm text-[#1F1D1A] placeholder:text-[#9E968B] focus:border-[#8C6239] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#1F1D1A]"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@example.com"
            className="mt-2 w-full rounded-xl border border-[#E4DDD3] bg-white px-4 py-3 text-sm text-[#1F1D1A] placeholder:text-[#9E968B] focus:border-[#8C6239] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#1F1D1A]"
          >
            Phone Number
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (555) 012-3456"
            className="mt-2 w-full rounded-xl border border-[#E4DDD3] bg-white px-4 py-3 text-sm text-[#1F1D1A] placeholder:text-[#9E968B] focus:border-[#8C6239] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#1F1D1A]"
          >
            Service Interest
          </label>
          <select
            id="contact-service"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="mt-2 w-full rounded-xl border border-[#E4DDD3] bg-white px-4 py-3 text-sm text-[#1F1D1A] focus:border-[#8C6239] focus:outline-none"
          >
            {PROJECT_TYPES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#1F1D1A]"
        >
          Project Details *
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your home size, rooms involved, target move-in window, or inspiration..."
          className="mt-2 w-full rounded-xl border border-[#E4DDD3] bg-white px-4 py-3 text-sm text-[#1F1D1A] placeholder:text-[#9E968B] focus:border-[#8C6239] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1F1D1A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#FAF8F5] transition-colors hover:bg-[#8C6239] sm:w-auto"
      >
        Submit Inquiry
        <Send className="h-3.5 w-3.5" />
      </button>
    </form>
  );
}
