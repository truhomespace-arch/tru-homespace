import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Tru HomeSpace | Interior Design Studio",
    template: "%s | Tru HomeSpace",
  },
  description:
    "Tru HomeSpace Interior Design Studio crafts serene, bespoke living spaces with natural stone, warm timber, and timeless craftsmanship.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col overflow-x-hidden bg-[#FAF8F5] text-[#1F1D1A]">
        <Navbar />
        <main className="flex-1 overflow-x-hidden">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
