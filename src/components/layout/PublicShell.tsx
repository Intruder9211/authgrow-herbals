"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { FloatingContactBar } from "./FloatingContactBar";
import { MobileBottomNav } from "./MobileBottomNav";
import type { PublicCategory, PublicWebsiteSettings } from "@/lib/data-service";

interface PublicShellProps {
  children: React.ReactNode;
  settings: PublicWebsiteSettings;
  categories: PublicCategory[];
}

export function PublicShell({
  children,
  settings,
  categories,
}: PublicShellProps) {
  const pathname = usePathname();
  const isAdminRoute = pathname === "/admin" || pathname?.startsWith("/admin/");

  if (isAdminRoute) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-full flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-[6px] focus:bg-[#123D2B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <Header settings={settings} categories={categories} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <div className="pb-[68px] md:pb-0">
        <Footer settings={settings} categories={categories} />
      </div>
      <FloatingContactBar settings={settings} />
      <MobileBottomNav settings={settings} />
    </div>
  );
}
