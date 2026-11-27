import React from "react";
import type { Metadata } from "next";
import { getAdminSession } from "@/lib/auth";
import {
  getAllProductsAdmin,
  getCategories,
  getDashboardStats,
  getWebsiteSettings,
} from "@/lib/data-service";
import { prisma } from "@/lib/prisma";
import { AdminLoginClient } from "@/components/admin/AdminLoginClient";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Portal | Authgrow Herbals",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const session = await getAdminSession();

  if (!session) {
    return <AdminLoginClient />;
  }

  const [products, categories, stats, settings, recentEnquiries, newEnquiriesCount] =
    await Promise.all([
      getAllProductsAdmin(),
      getCategories(true),
      getDashboardStats(),
      getWebsiteSettings(),
      prisma.enquirySubmission.findMany({
        orderBy: { createdAt: "desc" },
        take: 100,
      }),
      prisma.enquirySubmission.count({
        where: { status: "NEW" },
      }),
    ]);

  const serializedEnquiries = recentEnquiries.map((e) => ({
    ...e,
    createdAt: e.createdAt.toISOString(),
    updatedAt: e.updatedAt.toISOString(),
  }));

  return (
    <AdminDashboardClient
      user={session.user}
      csrfToken={session.csrfToken}
      initialProducts={products}
      initialCategories={categories}
      initialStats={stats}
      initialSettings={settings}
      initialEnquiries={serializedEnquiries}
      initialNewEnquiriesCount={newEnquiriesCount}
    />
  );
}
