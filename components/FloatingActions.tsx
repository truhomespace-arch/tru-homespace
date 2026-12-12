"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export default function FloatingActions() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("truhome-theme", nextDark ? "dark" : "light");
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  };

  return (
    <>
      {/* Bottom-Left Sticky Stack: Theme Switcher Above Phone Button */}
      <div className="fixed bottom-5 left-4 z-40 flex flex-col items-center gap-3 sm:left-6">
        {/* Sticky Light / Dark Theme Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
          title={isDark ? "Switch to Light Theme" : "Switch to Dark Theme"}
          className={`flex h-11 w-11 items-center justify-center rounded-full border shadow-lg transition-all duration-200 hover:scale-110 focus:outline-none sm:h-12 sm:w-12 ${
            isDark
              ? "border-[#D2A97E] bg-[#FAF8F5] text-[#1F1D1A]"
              : "border-[#322C26] bg-[#1F1D1A] text-[#C8A27A]"
          }`}
        >
          {isDark ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </button>

        {/* Sticky Phone Button */}
        <a
          href="tel:+919666990933"
          aria-label="Call Tru HomeSpace at 9666990933"
          title="Call +91 96669 90933"
          className="flex h-12 w-12 items-center justify-center rounded-full shadow-lg transition-transform duration-200 hover:scale-110 sm:h-13 sm:w-13"
        >
          <svg
            viewBox="0 0 64 64"
            className="h-full w-full rounded-full"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="phoneBlueGrad" cx="35%" cy="28%" r="72%">
                <stop offset="0%" stopColor="#4FC3F7" />
                <stop offset="55%" stopColor="#0288D1" />
                <stop offset="100%" stopColor="#01579B" />
              </radialGradient>
            </defs>
            <circle cx="32" cy="32" r="32" fill="url(#phoneBlueGrad)" />
            <path
              d="M44.2 39.8l-5.6-2.4a2.4 2.4 0 0 0-2.8.7l-2.5 3a18.2 18.2 0 0 1-8.7-8.7l3-2.5a2.4 2.4 0 0 0 .7-2.8l-2.4-5.6a2.4 2.4 0 0 0-2.8-1.4l-5.2 1.2a2.4 2.4 0 0 0-1.9 2.4c0 13.7 11.1 24.8 24.8 24.8a2.4 2.4 0 0 0 2.4-1.9l1.2-5.2a2.4 2.4 0 0 0-1.2-2.6z"
              fill="#FFFFFF"
            />
          </svg>
        </a>
      </div>

      {/* Sticky WhatsApp Button - Bottom Right */}
      <a
        href="https://wa.me/919666990933?text=Hello%20Tru%20HomeSpace%2C%20I%20would%20like%20to%20inquire%20about%20interior%20design%20services."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Tru HomeSpace"
        title="WhatsApp Tru HomeSpace"
        className="fixed right-4 bottom-5 z-40 flex h-12 w-12 items-center justify-center rounded-full shadow-lg transition-transform duration-200 hover:scale-110 sm:right-6 sm:h-13 sm:w-13"
      >
        <svg
          viewBox="0 0 64 64"
          className="h-full w-full rounded-full"
          aria-hidden="true"
        >
          <circle cx="32" cy="32" r="32" fill="#25D366" />
          <path
            d="M32 14.5c-9.6 0-17.5 7.8-17.5 17.4 0 3.1.8 6.1 2.4 8.8l-2.5 9.1 9.4-2.5a17.6 17.6 0 0 0 8.2 2c9.7 0 17.5-7.8 17.5-17.4S41.7 14.5 32 14.5zm0 31.8a14.4 14.4 0 0 1-7.4-2l-.5-.3-5.6 1.5 1.5-5.4-.3-.6a14.3 14.3 0 0 1-2.2-7.6c0-7.9 6.5-14.4 14.5-14.4s14.5 6.5 14.5 14.4-6.5 14.4-14.5 14.4zm8-10.8c-.4-.2-2.6-1.3-3-1.4-.4-.1-.7-.2-1 .2s-1.1 1.4-1.4 1.7c-.3.3-.5.3-.9.1a11.9 11.9 0 0 1-3.5-2.2 13 13 0 0 1-2.4-3c-.3-.4 0-.7.2-.9l.7-.8c.2-.3.3-.5.4-.8.1-.3 0-.6 0-.8-.1-.2-1-2.4-1.4-3.3-.4-.9-.7-.8-1-.8h-.9c-.3 0-.8.1-1.2.6-.4.4-1.6 1.5-1.6 3.7s1.6 4.3 1.8 4.6c.2.3 3.2 4.9 7.8 6.8 1.1.5 1.9.7 2.6.9 1.1.3 2.1.3 2.9.2.9-.1 2.6-1.1 3-2.1.4-1 .4-1.9.3-2.1-.1-.2-.4-.3-.9-.5z"
            fill="#FFFFFF"
          />
        </svg>
      </a>

      {/* Sticky Instagram & Facebook Buttons - Right Edge Middle */}
      <div className="fixed top-1/2 right-2.5 z-40 flex -translate-y-1/2 flex-col gap-3 sm:right-4">
        <a
          href="https://www.instagram.com/truhomespace"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow Tru HomeSpace on Instagram"
          title="Instagram"
          className="flex h-10 w-10 items-center justify-center rounded-xl shadow-lg transition-transform duration-200 hover:scale-110 sm:h-11 sm:w-11"
        >
          <svg
            viewBox="0 0 64 64"
            className="h-full w-full rounded-xl"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="igGrad" cx="28%" cy="95%" r="120%">
                <stop offset="0%" stopColor="#FDF497" />
                <stop offset="10%" stopColor="#FDF497" />
                <stop offset="45%" stopColor="#FD5949" />
                <stop offset="65%" stopColor="#D6249F" />
                <stop offset="95%" stopColor="#285AEB" />
              </radialGradient>
            </defs>
            <rect width="64" height="64" rx="15" fill="url(#igGrad)" />
            <rect
              x="14"
              y="14"
              width="36"
              height="36"
              rx="10"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="4.2"
            />
            <circle
              cx="32"
              cy="32"
              r="8.5"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="4.2"
            />
            <circle cx="43.5" cy="20.5" r="2.6" fill="#FFFFFF" />
          </svg>
        </a>

        <a
          href="https://www.facebook.com/truhomespace"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow Tru HomeSpace on Facebook"
          title="Facebook"
          className="flex h-10 w-10 items-center justify-center rounded-full shadow-lg transition-transform duration-200 hover:scale-110 sm:h-11 sm:w-11"
        >
          <svg
            viewBox="0 0 64 64"
            className="h-full w-full rounded-full"
            aria-hidden="true"
          >
            <circle cx="32" cy="32" r="32" fill="#1877F2" />
            <path
              d="M41.3 40.9l1.4-9.1h-8.7v-5.9c0-2.5 1.2-4.9 5.1-4.9H43v-7.7s-3.6-.6-7-.6c-7.1 0-11.8 4.3-11.8 12.1v7H16.3v9.1h7.9V62c1.6.3 3.2.4 4.8.4s3.3-.1 4.9-.4V40.9h7.4z"
              fill="#FFFFFF"
            />
          </svg>
        </a>
      </div>
    </>
  );
}
