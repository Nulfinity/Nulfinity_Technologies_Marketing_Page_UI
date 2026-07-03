"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { track } from "@/lib/analytics";

const NAV_LINKS = [
  { label: "Resources", href: "/blog" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  // Lock body scroll while the full-screen mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" aria-label="Nulfinity home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/NULFINITY.svg" alt="Nulfinity" className="w-[268.8px] md:w-[308.92px] h-auto" />
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => track.clickCTA(item.label, "navbar_desktop")}
                className="px-3 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors font-medium"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link href="/" className="px-4 py-2 text-sm font-semibold text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Home
            </Link>
            <a href="mailto:info@nulfinity.com" className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
              Contact Us
            </a>
          </div>

          <button
            className="md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            onClick={() => setOpen((p) => !p)}
            aria-label="Toggle navigation"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Full-screen mobile overlay menu */}
      {open && (
        <div className="fixed inset-x-0 top-16 bottom-0 z-40 md:hidden bg-white flex flex-col overflow-y-auto">
          <nav className="flex flex-col px-4 sm:px-6 py-6">
            <Link
              href="/"
              onClick={() => {
                setOpen(false);
                track.clickCTA("Home", "navbar_mobile");
              }}
              className="py-4 border-b border-gray-100 text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors"
            >
              Home
            </Link>
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => {
                  setOpen(false);
                  track.clickCTA(item.label, "navbar_mobile");
                }}
                className="py-4 border-b border-gray-100 text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto px-4 sm:px-6 py-6 border-t border-gray-200">
            <a
              href="mailto:info@nulfinity.com"
              onClick={() => {
                setOpen(false);
                track.clickCTA("Contact Us", "navbar_mobile");
              }}
              className="block w-full px-4 py-3.5 text-base font-semibold text-white bg-blue-600 rounded-lg text-center hover:bg-blue-700 transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
