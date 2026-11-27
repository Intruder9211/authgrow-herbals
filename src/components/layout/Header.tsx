"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowRight, ExternalLink, PhoneCall } from "lucide-react";
import { BrandMark } from "./BrandMark";
import type { PublicCategory, PublicWebsiteSettings } from "@/lib/data-service";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products", hasDropdown: true },
  { label: "Quality", href: "/quality" },
  { label: "Become a Distributor", href: "/distributors" },
  { label: "Contact Us", href: "/contact" },
];

export function Header({
  settings,
  categories,
}: {
  settings: PublicWebsiteSettings;
  categories: PublicCategory[];
}) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenus = () => {
    setMobileOpen(false);
    setProductsOpen(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setProductsOpen(false);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setProductsOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleMouseEnter = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setProductsOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setProductsOpen(false);
    }, 150);
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Announcement Bar with Dynamic IndiaMART URL */}
      <div className="bg-[#123D2B] text-white h-[36px] flex items-center justify-center px-4 text-center">
        <p className="text-[12px] sm:text-[12.5px] font-medium tracking-[0.03em] text-[#EDF3EA] truncate flex items-center gap-2">
          <span>{settings.announcementText}</span>
          <span className="text-[#E8B94F]" aria-hidden="true">
            |
          </span>
          <Link
            href="/products"
            className="font-semibold text-white underline underline-offset-4 decoration-[#E8B94F] hover:text-[#E8B94F] transition-colors"
          >
            Discover Our Product Range
          </Link>
          <span className="hidden md:inline text-[#E8B94F]" aria-hidden="true">
            |
          </span>
          <a
            href={settings.indiamartUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1 font-semibold text-[#E8B94F] hover:text-white transition-colors"
          >
            IndiaMART Catalog
            <ExternalLink className="h-3 w-3" />
          </a>
          <span className="hidden lg:inline text-[#E8B94F]" aria-hidden="true">
            |
          </span>
          <a
            href={`tel:${settings.contactPhone.replace(/[^+\d]/g, "")}`}
            className="hidden lg:inline-flex items-center gap-1.5 text-[#DDE8DF] font-medium hover:text-[#E8B94F] transition-colors"
            title={`Call ${settings.contactPhone}`}
          >
            <PhoneCall className="h-3 w-3 text-[#E8B94F]" />
            Hindi &amp; English Call Support
          </a>
        </p>
      </div>

      {/* Main Navigation */}
      <div
        className={`bg-white/98 backdrop-blur-md border-b transition-all duration-200 ${
          scrolled
            ? "border-[#BAC8BA] shadow-[0_8px_28px_-10px_rgba(18,61,43,0.16)]"
            : "border-[#E5EAE4]"
        }`}
      >
        <div className="container-editorial flex h-[76px] items-center justify-between gap-4">
          <Link
            href="/"
            onClick={closeMenus}
            aria-label={`${settings.siteName} Home`}
            className="shrink-0 rounded-[6px] focus-visible:outline-offset-4"
          >
            <BrandMark variant="dark" />
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1.5"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.href}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        onClick={closeMenus}
                        className={`relative px-3 py-2 text-[14px] transition-colors duration-200 rounded-[6px] inline-flex items-center gap-1 whitespace-nowrap ${
                          active
                            ? "text-[#123D2B] font-bold"
                            : "text-[#18231D] font-semibold hover:text-[#36945D] hover:bg-[#EDF3EA]/60"
                        }`}
                      >
                        {item.label}
                        <button
                          type="button"
                          aria-label="Toggle product categories menu"
                          aria-expanded={productsOpen}
                          aria-haspopup="true"
                          onClick={(e) => {
                            e.preventDefault();
                            setProductsOpen((prev) => !prev);
                          }}
                          className="p-0.5 rounded hover:bg-[#E5EFE4] transition-colors"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              productsOpen ? "rotate-180 text-[#36945D]" : ""
                            }`}
                          />
                        </button>
                        {active && (
                          <span
                            aria-hidden="true"
                            className="absolute bottom-0 left-3 right-3 h-[2.5px] bg-[#36945D] rounded-full"
                          />
                        )}
                      </Link>
                    </div>

                    <AnimatePresence>
                      {productsOpen && (
                        <motion.div
                          role="region"
                          aria-label="Product Categories"
                          initial={
                            prefersReducedMotion
                              ? false
                              : { opacity: 0, y: 8, scale: 0.985 }
                          }
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={
                            prefersReducedMotion
                              ? undefined
                              : { opacity: 0, y: 6, scale: 0.985 }
                          }
                          transition={{
                            duration: 0.18,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[580px]"
                        >
                          <div className="rounded-[12px] border border-[#BAC8BA] bg-white p-5 shadow-[0_22px_48px_-14px_rgba(18,61,43,0.2)]">
                            <div className="flex items-center justify-between border-b border-[#E5EAE4] pb-3.5 mb-4">
                              <div>
                                <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#36945D]">
                                  Product Portfolio
                                </p>
                                <p className="text-[13.5px] font-medium text-[#39483F]">
                                  Veterinary &amp; nutritional solutions by
                                  category
                                </p>
                              </div>
                              <Link
                                href="/products"
                                onClick={closeMenus}
                                className="group inline-flex items-center gap-1.5 rounded-[6px] bg-[#EDF3EA] px-3 py-1.5 text-[13px] font-bold text-[#123D2B] hover:bg-[#36945D] hover:text-white transition-colors"
                              >
                                View All Products
                                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                              </Link>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                              {categories.map((category) => (
                                <Link
                                  key={category.slug}
                                  href={`/products?category=${category.slug}`}
                                  onClick={closeMenus}
                                  className="group flex flex-col justify-between rounded-[8px] border border-[#E5EAE4] bg-[#FCFDF9] p-3.5 hover:border-[#36945D] hover:bg-[#EDF3EA] transition-all duration-200"
                                >
                                  <div>
                                    <span className="text-[10.5px] font-bold uppercase tracking-[0.11em] text-[#36945D]">
                                      {category.shortLabel}
                                    </span>
                                    <p className="mt-1 font-[family-name:var(--font-manrope)] text-[15px] font-bold text-[#18231D] group-hover:text-[#123D2B]">
                                      {category.name}
                                    </p>
                                    <p className="mt-1 text-[13px] leading-[1.5] text-[#39483F] line-clamp-2">
                                      {category.description}
                                    </p>
                                  </div>
                                </Link>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenus}
                  className={`relative px-3 py-2 text-[14px] transition-colors duration-200 rounded-[6px] whitespace-nowrap ${
                    active
                      ? "text-[#123D2B] font-bold"
                      : "text-[#18231D] font-semibold hover:text-[#36945D] hover:bg-[#EDF3EA]/60"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-3 right-3 h-[2.5px] bg-[#36945D] rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact#enquiry-form"
              onClick={closeMenus}
              className="group hidden sm:inline-flex items-center justify-center gap-2 rounded-[7px] bg-[#36945D] px-4 py-2.5 text-[13.5px] font-bold text-white shadow-xs hover:bg-[#174B35] hover:shadow-[0_8px_18px_-6px_rgba(18,61,43,0.4)] transition-all duration-200 whitespace-nowrap"
            >
              Enquire Now
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-[7px] border border-[#BAC8BA] bg-white text-[#123D2B] hover:bg-[#EDF3EA] transition-colors"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden border-t border-[#E5EAE4] bg-white"
            >
              <nav
                aria-label="Mobile Navigation"
                className="container-editorial py-5 flex flex-col gap-1"
              >
                {NAV_ITEMS.map((item) => {
                  const active = isActive(item.href);

                  if (item.hasDropdown) {
                    return (
                      <div
                        key={item.href}
                        className="border-b border-[#E5EAE4] py-1"
                      >
                        <div className="flex items-center justify-between">
                          <Link
                            href={item.href}
                            onClick={closeMenus}
                            className={`py-2.5 text-[16px] ${
                              active
                                ? "text-[#123D2B] font-bold"
                                : "text-[#18231D] font-semibold"
                            }`}
                          >
                            {item.label}
                          </Link>
                          <button
                            type="button"
                            onClick={() => setMobileProductsOpen((p) => !p)}
                            aria-expanded={mobileProductsOpen}
                            aria-label="Expand product categories"
                            className="p-2 text-[#39483F] hover:text-[#123D2B]"
                          >
                            <ChevronDown
                              className={`h-4 w-4 transition-transform duration-200 ${
                                mobileProductsOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                        </div>
                        {mobileProductsOpen && (
                          <div className="pl-3 pb-3 flex flex-col gap-2">
                            {categories.map((cat) => (
                              <Link
                                key={cat.slug}
                                href={`/products?category=${cat.slug}`}
                                onClick={closeMenus}
                                className="py-1.5 text-[14.5px] font-medium text-[#39483F] hover:text-[#123D2B]"
                              >
                                {cat.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMenus}
                      className={`border-b border-[#E5EAE4] py-3 text-[16px] ${
                        active
                          ? "text-[#123D2B] font-bold"
                          : "text-[#18231D] font-semibold"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}

                <div className="pt-4 space-y-2.5">
                  <Link
                    href="/contact#enquiry-form"
                    onClick={closeMenus}
                    className="flex w-full items-center justify-center gap-2 rounded-[7px] bg-[#36945D] px-5 py-3.5 text-[15px] font-bold text-white hover:bg-[#174B35] transition-colors"
                  >
                    Submit Product or Business Enquiry
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={settings.indiamartUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-[7px] border border-[#123D2B] bg-white px-5 py-3 text-[14.5px] font-bold text-[#123D2B]"
                  >
                    Visit Official IndiaMART Catalog
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
