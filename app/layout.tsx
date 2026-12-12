import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";

export const metadata: Metadata = {
  title: {
    default: "Tru HomeSpace | Interior Design Studio",
    template: "%s | Tru HomeSpace",
  },
  description:
    "Tru HomeSpace Interior Design Studio crafts serene, bespoke living spaces with natural stone, warm timber, and timeless craftsmanship.",
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem('truhome-theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col overflow-x-clip bg-[#FAF8F5] text-[#1F1D1A]">
        <Navbar />
        <main className="flex-1 overflow-x-clip">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
