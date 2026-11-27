import { prisma } from "./prisma";
import { PRODUCT_CATEGORIES } from "@/data/categories";
import { PRODUCTS, ProductSpecification } from "@/data/products";
import { COMPANY } from "@/data/company";
import { ProductStatus } from "@prisma/client";

export interface PublicWebsiteSettings {
  siteName: string;
  tagline: string;
  whatsappNumber: string;
  businessEmail: string;
  contactPhone: string;
  indiamartUrl: string;
  indiamartProfileUrl: string;
  businessAddress: string;
  businessHours: string;
  gstin: string;
  announcementText: string;
  showFloatingContact: boolean;
  showMobileBottomNav: boolean;
  adminNotificationEmail: string;
  senderName: string;
  senderEmail: string;
  emailProvider: string;
  emailNotificationsEnabled: boolean;
}

export interface PublicCategory {
  id: string;
  slug: string;
  name: string;
  shortLabel: string;
  description: string;
  editorialFocus: string;
  targetAudience: string;
  image: string;
  imageAlt: string;
  sortOrder: number;
  productCount?: number;
}

export interface PublicProduct {
  id: string;
  slug: string;
  name: string;
  category: string; // category slug
  categoryId: string;
  categoryName: string;
  form: string;
  targetSpecies: string[];
  shortDescription: string;
  introduction: string;
  compositionNote: string;
  packagingNote: string;
  usageGuidanceNote: string;
  indiamartUrl: string;
  specifications: ProductSpecification[];
  status: "PUBLISHED" | "DRAFT";
  featured: boolean;
  seoTitle: string | null;
  seoDescription: string | null;
  updatedAt: string;
  images: {
    id: string;
    src: string;
    storageKey: string | null;
    alt: string;
    caption: string;
    isOriginal: boolean;
  }[];
}

let seedPromise: Promise<void> | null = null;

/**
 * Ensures initial categories, products, and singleton WebsiteSettings exist in PostgreSQL
 * on fresh deployment. Idempotent and safe against concurrent requests.
 */
export async function ensureDatabaseSeeded(): Promise<void> {
  if (seedPromise) return seedPromise;

  seedPromise = (async () => {
    try {
      const settings = await prisma.websiteSettings.findUnique({
        where: { id: "singleton" },
      });

      if (!settings) {
        await prisma.websiteSettings.create({
          data: {
            id: "singleton",
            siteName: COMPANY.name,
            tagline: COMPANY.tagline,
            whatsappNumber: COMPANY.contact.officialWhatsapp,
            businessEmail: COMPANY.contact.officialEmail,
            contactPhone: COMPANY.contact.officialPhone,
            indiamartUrl: COMPANY.indiamartUrl,
            indiamartProfileUrl: COMPANY.indiamartProfileUrl,
            businessAddress: COMPANY.address.fullFormatted,
            businessHours: COMPANY.contact.businessHours,
            gstin: COMPANY.gstin,
          },
        });
      }

      const categoryCount = await prisma.category.count();
      if (categoryCount === 0) {
        for (let i = 0; i < PRODUCT_CATEGORIES.length; i++) {
          const cat = PRODUCT_CATEGORIES[i];
          await prisma.category.upsert({
            where: { slug: cat.slug },
            update: {},
            create: {
              slug: cat.slug,
              name: cat.name,
              shortLabel: cat.shortLabel,
              description: cat.description,
              editorialFocus: cat.editorialFocus,
              targetAudience: cat.targetAudience,
              image: cat.image,
              imageAlt: cat.imageAlt,
              sortOrder: i,
            },
          });
        }
      }

      const productCount = await prisma.product.count();
      if (productCount === 0) {
        const dbCategories = await prisma.category.findMany();
        const catMap = new Map(dbCategories.map((c) => [c.slug, c.id]));

        for (const p of PRODUCTS) {
          const categoryId = catMap.get(p.category);
          if (!categoryId) continue;

          await prisma.product.upsert({
            where: { slug: p.slug },
            update: {},
            create: {
              slug: p.slug,
              name: p.name,
              categoryId,
              form: p.form,
              targetSpecies: p.targetSpecies,
              shortDescription: p.shortDescription,
              introduction: p.introduction,
              compositionNote: p.compositionNote,
              packagingNote: p.packagingNote,
              usageGuidanceNote: p.usageGuidanceNote,
              indiamartUrl: p.indiamartUrl,
              specifications: p.specifications as unknown as object,
              status: ProductStatus.PUBLISHED,
              featured: p.featured,
              seoTitle: `${p.name} | ${p.categoryName}`,
              seoDescription: p.shortDescription,
              images: {
                create: p.images.map((img, idx) => ({
                  url: img.src,
                  alt: img.alt,
                  caption: img.caption,
                  isOriginal: Boolean(img.isOriginal),
                  sortOrder: idx,
                })),
              },
            },
          });
        }
      }
    } finally {
      seedPromise = null;
    }
  })();

  return seedPromise;
}

function mapDbProduct(row: {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  category: { slug: string; name: string };
  form: string;
  targetSpecies: string[];
  shortDescription: string;
  introduction: string;
  compositionNote: string;
  packagingNote: string;
  usageGuidanceNote: string;
  indiamartUrl: string;
  specifications: unknown;
  status: ProductStatus;
  featured: boolean;
  seoTitle: string | null;
  seoDescription: string | null;
  updatedAt: Date;
  images: {
    id: string;
    url: string;
    storageKey: string | null;
    alt: string;
    caption: string;
    isOriginal: boolean;
  }[];
}): PublicProduct {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    category: row.category.slug,
    categoryId: row.categoryId,
    categoryName: row.category.name,
    form: row.form,
    targetSpecies: row.targetSpecies,
    shortDescription: row.shortDescription,
    introduction: row.introduction,
    compositionNote: row.compositionNote,
    packagingNote: row.packagingNote,
    usageGuidanceNote: row.usageGuidanceNote,
    indiamartUrl: row.indiamartUrl,
    specifications: Array.isArray(row.specifications)
      ? (row.specifications as ProductSpecification[])
      : [],
    status: row.status,
    featured: row.featured,
    seoTitle: row.seoTitle,
    seoDescription: row.seoDescription,
    updatedAt: row.updatedAt.toISOString(),
    images:
      row.images.length > 0
        ? row.images.map((img) => ({
            id: img.id,
            src: img.url,
            storageKey: img.storageKey,
            alt: img.alt,
            caption: img.caption,
            isOriginal: img.isOriginal,
          }))
        : [
            {
              id: "fallback",
              src: "/images/product-liquid.jpg",
              storageKey: null,
              alt: row.name,
              caption: row.name,
              isOriginal: false,
            },
          ],
  };
}

export async function getWebsiteSettings(): Promise<PublicWebsiteSettings> {
  await ensureDatabaseSeeded();
  const s = await prisma.websiteSettings.findUnique({
    where: { id: "singleton" },
  });

  if (!s) {
    return {
      siteName: COMPANY.name,
      tagline: COMPANY.tagline,
      whatsappNumber: COMPANY.contact.officialWhatsapp,
      businessEmail: COMPANY.contact.officialEmail,
      contactPhone: COMPANY.contact.officialPhone,
      indiamartUrl: COMPANY.indiamartUrl,
      indiamartProfileUrl: COMPANY.indiamartProfileUrl,
      businessAddress: COMPANY.address.fullFormatted,
      businessHours: COMPANY.contact.businessHours,
      gstin: COMPANY.gstin,
      announcementText: "Animal Health & Nutrition Solutions",
      showFloatingContact: true,
      showMobileBottomNav: true,
      adminNotificationEmail: COMPANY.contact.officialEmail,
      senderName: COMPANY.name,
      senderEmail: "noreply@authgrowherbals.com",
      emailProvider: "resend",
      emailNotificationsEnabled: true,
    };
  }

  return {
    siteName: s.siteName,
    tagline: s.tagline,
    whatsappNumber: s.whatsappNumber,
    businessEmail: s.businessEmail,
    contactPhone: s.contactPhone,
    indiamartUrl: s.indiamartUrl,
    indiamartProfileUrl: s.indiamartProfileUrl,
    businessAddress: s.businessAddress,
    businessHours: s.businessHours,
    gstin: s.gstin,
    announcementText: s.announcementText,
    showFloatingContact: s.showFloatingContact,
    showMobileBottomNav: s.showMobileBottomNav,
    adminNotificationEmail: s.adminNotificationEmail,
    senderName: s.senderName,
    senderEmail: s.senderEmail,
    emailProvider: s.emailProvider,
    emailNotificationsEnabled: s.emailNotificationsEnabled,
  };
}

export async function getCategories(includeCounts = true): Promise<PublicCategory[]> {
  await ensureDatabaseSeeded();
  const rows = await prisma.category.findMany({
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    include: includeCounts
      ? {
          _count: {
            select: {
              products: {
                where: { status: ProductStatus.PUBLISHED },
              },
            },
          },
        }
      : undefined,
  });

  return rows.map((row) => ({
    id: row.id,
    slug: row.slug,
    name: row.name,
    shortLabel: row.shortLabel,
    description: row.description,
    editorialFocus: row.editorialFocus,
    targetAudience: row.targetAudience,
    image: row.image,
    imageAlt: row.imageAlt,
    sortOrder: row.sortOrder,
    productCount:
      "_count" in row && row._count
        ? (row._count as { products: number }).products
        : undefined,
  }));
}

export async function getPublishedProducts(): Promise<PublicProduct[]> {
  await ensureDatabaseSeeded();
  const rows = await prisma.product.findMany({
    where: { status: ProductStatus.PUBLISHED },
    include: {
      category: { select: { slug: true, name: true } },
      images: { orderBy: { sortOrder: "asc" } },
    },
    orderBy: [{ featured: "desc" }, { updatedAt: "desc" }],
  });

  return rows.map(mapDbProduct);
}

export async function getAllProductsAdmin(): Promise<PublicProduct[]> {
  await ensureDatabaseSeeded();
  const rows = await prisma.product.findMany({
    include: {
      category: { select: { slug: true, name: true } },
      images: { orderBy: { sortOrder: "asc" } },
    },
    orderBy: [{ updatedAt: "desc" }],
  });

  return rows.map(mapDbProduct);
}

export async function getProductBySlugFromDb(
  slug: string,
  includeDraft = false
): Promise<PublicProduct | null> {
  await ensureDatabaseSeeded();
  const row = await prisma.product.findFirst({
    where: {
      slug,
      ...(includeDraft ? {} : { status: ProductStatus.PUBLISHED }),
    },
    include: {
      category: { select: { slug: true, name: true } },
      images: { orderBy: { sortOrder: "asc" } },
    },
  });

  return row ? mapDbProduct(row) : null;
}

export async function getRelatedProductsFromDb(
  product: PublicProduct,
  limit = 3
): Promise<PublicProduct[]> {
  const all = await getPublishedProducts();
  const sameCategory = all.filter(
    (p) => p.slug !== product.slug && p.category === product.category
  );
  const others = all.filter(
    (p) => p.slug !== product.slug && p.category !== product.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export async function getDashboardStats() {
  await ensureDatabaseSeeded();
  const [totalProducts, publishedProducts, draftProducts, totalCategories, totalEnquiries] =
    await Promise.all([
      prisma.product.count(),
      prisma.product.count({ where: { status: ProductStatus.PUBLISHED } }),
      prisma.product.count({ where: { status: ProductStatus.DRAFT } }),
      prisma.category.count(),
      prisma.enquirySubmission.count(),
    ]);

  return {
    totalProducts,
    publishedProducts,
    draftProducts,
    totalCategories,
    totalEnquiries,
  };
}
