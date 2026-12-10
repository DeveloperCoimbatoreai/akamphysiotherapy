"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, Menu, Phone, X } from "lucide-react";
import { AkamLogo } from "@/components/brand/AkamLogo";
import { BRAND } from "@/data/akam";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/doctors", label: "Our Doctors" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHeroHeader = pathname === "/" && !scrolled;

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#0A4145] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#F5F6F6]"
      >
        Skip to main content
      </a>

      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isHeroHeader
            ? "bg-[#053D42]/92 backdrop-blur-md border-b border-[#FEFFFF]/10"
            : scrolled
            ? "akam-glass border-b border-[#0A4145]/12 shadow-[0_6px_28px_-14px_rgba(20,32,31,0.16)]"
            : "bg-[#F5F6F6]/80 backdrop-blur-md border-b border-transparent"
        }`}
      >
        <div className="akam-container flex h-20 items-center justify-between gap-4">
          <Link
            href="/"
            className="group flex items-center rounded-xl focus-visible:outline-none"
            aria-label="AKAM Physiotherapy Centre Home"
          >
            <AkamLogo variant={isHeroHeader ? "light" : "dark"} />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isHeroHeader
                      ? isActive
                        ? "text-[#FEFFFF]"
                        : "text-[#E6EFEF]/80 hover:text-[#FEFFFF]"
                      : isActive
                      ? "text-[#0A4145]"
                      : "text-[#3F5B5D] hover:text-[#0A4145]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="akam-nav-indicator"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-[#A47C34]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={BRAND.phoneHref}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                isHeroHeader
                  ? "border-[#FEFFFF]/25 bg-[#023A3E]/60 text-[#FEFFFF] hover:bg-[#0A4145]"
                  : "border-[#0A4145]/20 bg-white/80 text-[#0A4145] hover:border-[#0A4145]/40 hover:bg-white"
              }`}
              aria-label={`Call AKAM Physiotherapy Centre at ${BRAND.phoneDisplay}`}
            >
              <Phone className="h-3.5 w-3.5 text-[#A47C34]" />
              <span>{BRAND.phoneDisplay}</span>
            </a>

            <Link
              href="/contact#appointment-form"
              className="inline-flex items-center gap-2 rounded-full bg-[#A47C34] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#8B6728]"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>Book Appointment</span>
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={BRAND.phoneHref}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border ${
                isHeroHeader
                  ? "border-[#FEFFFF]/25 bg-[#023A3E]/65 text-[#FEFFFF]"
                  : "border-[#0A4145]/20 bg-white text-[#0A4145]"
              }`}
              aria-label={`Call ${BRAND.phoneDisplay}`}
            >
              <Phone className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border ${
                isHeroHeader
                  ? "border-[#FEFFFF]/25 bg-[#023A3E]/65 text-[#FEFFFF]"
                  : "border-[#0A4145]/20 bg-white text-[#0A4145]"
              }`}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden border-t border-[#0A4145]/12 bg-[#F5F6F6] lg:hidden"
            >
              <div className="akam-container flex flex-col gap-2 py-5">
                {NAV_ITEMS.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`rounded-2xl px-4 py-3 text-base font-medium transition ${
                        isActive
                          ? "bg-[#E6EFEF] text-[#0A4145]"
                          : "text-[#072B2E] hover:bg-[#EBEFEF]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}

                <div className="mt-3 grid grid-cols-1 gap-2.5 border-t border-[#0A4145]/12 pt-4 sm:grid-cols-2">
                  <a
                    href={BRAND.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0A4145]/25 bg-white px-5 py-3 text-sm font-semibold text-[#0A4145]"
                  >
                    <Phone className="h-4 w-4 text-[#A47C34]" />
                    <span>Call {BRAND.phoneDisplay}</span>
                  </a>
                  <Link
                    href="/contact#appointment-form"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#A47C34] px-5 py-3 text-sm font-semibold text-white"
                  >
                    <CalendarCheck className="h-4 w-4" />
                    <span>Book Appointment</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
