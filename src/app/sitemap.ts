import type { MetadataRoute } from "next";
import { COMPANY } from "@/data/company";
import { getPublishedProducts } from "@/lib/data-service";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = COMPANY.siteUrl;
  const now = new Date();
  const products = await getPublishedProducts();

  const staticRoutes = [
    "",
    "/about",
    "/products",
    "/gallery",
    "/quality",
    "/distributors",
    "/contact",
    "/privacy-policy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: (route === "/products" ? "weekly" : "monthly") as
      | "weekly"
      | "monthly",
    priority: route === "" ? 1 : route === "/products" ? 0.9 : 0.8,
  }));

  const productRoutes = products.map((product) => ({
    url: `${baseUrl}/products/${product.slug}`,
    lastModified: new Date(product.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...productRoutes];
}
