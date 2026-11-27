import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  ShieldAlert,
  Package,
  Stethoscope,
  FileText,
  ExternalLink,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import {
  getProductBySlugFromDb,
  getPublishedProducts,
  getRelatedProductsFromDb,
} from "@/lib/data-service";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ProductSpecDownloadButton } from "@/components/products/ProductSpecPrintButton";
import { ProductGrid } from "@/components/products/ProductGrid";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlugFromDb(slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.seoTitle || `${product.name} | ${product.categoryName}`,
    description: product.seoDescription || product.shortDescription,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: product.seoTitle || `${product.name} — ${COMPANY.name}`,
      description: product.seoDescription || product.shortDescription,
      images: [
        {
          url: product.images[0].src,
          alt: product.images[0].alt,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlugFromDb(slug);

  if (!product) {
    notFound();
  }

  const [related, allPublished] = await Promise.all([
    getRelatedProductsFromDb(product, 3),
    getPublishedProducts(),
  ]);

  const productOptions = allPublished.map((p) => ({
    slug: p.slug,
    name: p.name,
    categoryName: p.categoryName,
  }));

  const leadSrc = product.images[0].src.startsWith("http")
    ? product.images[0].src
    : `${COMPANY.siteUrl}${product.images[0].src}`;

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    category: product.categoryName,
    description: product.shortDescription,
    brand: {
      "@type": "Brand",
      name: COMPANY.name,
    },
    image: leadSrc,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: COMPANY.siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: `${COMPANY.siteUrl}/products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `${COMPANY.siteUrl}/products/${product.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Top Breadcrumb Bar */}
      <div className="bg-[#FCFDF9] border-b border-[#E5EAE4]">
        <div className="container-editorial py-4">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#39483F]"
          >
            <Link href="/" className="hover:text-[#123D2B] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link
              href="/products"
              className="hover:text-[#123D2B] transition-colors"
            >
              Products
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link
              href={`/products?category=${product.category}`}
              className="hover:text-[#123D2B] transition-colors"
            >
              {product.categoryName}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-bold text-[#123D2B]">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Main Product Showcase */}
      <section className="bg-white py-12 lg:py-16 border-b border-[#E5EAE4]">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Gallery Column (sticky while right details scroll) */}
            <div className="lg:col-span-5 lg:sticky lg:top-[132px] lg:self-start">
              <ProductGallery images={product.images} />
            </div>

            {/* Technical Information Column */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <Link
                  href={`/products?category=${product.category}`}
                  className="rounded-[6px] bg-[#EDF3EA] px-3 py-1 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#174B35] hover:bg-[#E5EFE4] transition-colors"
                >
                  {product.categoryName}
                </Link>
                <span className="rounded-[6px] border border-[#D6DED5] bg-[#FCFDF9] px-3 py-1 text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#39483F]">
                  {product.form}
                </span>
              </div>

              <h1 className="type-h1 text-[#123D2B]">{product.name}</h1>

              <p className="mt-4 text-[16.5px] sm:text-[17.5px] leading-[1.7] text-[#39483F]">
                {product.introduction}
              </p>

              {/* Species tags */}
              <div className="mt-5 flex flex-wrap items-center gap-2 text-[13.5px] text-[#39483F]">
                <span className="font-bold text-[#18231D]">Target Species:</span>
                {product.targetSpecies.map((species) => (
                  <span
                    key={species}
                    className="rounded-[6px] border border-[#D6DED5] bg-[#FCFDF9] px-2.5 py-0.5 font-medium text-[#18231D]"
                  >
                    {species}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5 pb-8 border-b border-[#E5EAE4]">
                <a
                  href="#product-enquiry"
                  className="inline-flex items-center justify-center rounded-[7px] bg-[#36945D] px-6 py-3.5 text-[15px] font-bold text-white hover:bg-[#174B35] transition-colors"
                >
                  Enquire About {product.name}
                </a>
                <a
                  href={product.indiamartUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-[7px] border border-[#123D2B] bg-white px-5 py-3.5 text-[14.5px] font-bold text-[#123D2B] hover:bg-[#123D2B] hover:text-white transition-colors"
                >
                  View on IndiaMART
                  <ExternalLink className="h-4 w-4" />
                </a>
                <ProductSpecDownloadButton product={product} />
              </div>

              {/* Verification Transparency Banner */}
              <div className="mt-6 flex items-start gap-3 rounded-[10px] border border-[#D9AE55]/60 bg-[#F2E8D3]/55 p-4 text-[13.5px] leading-[1.6] text-[#18231D]">
                <ShieldAlert className="h-5 w-5 text-[#D99A36] shrink-0 mt-0.5" />
                <p>
                  <strong className="font-bold">
                    Technical Documentation Notice:
                  </strong>{" "}
                  Product title and category reflect verified public catalogue
                  listings. Exact quantitative composition, batch assay, and
                  official pack insert PDFs are furnished directly by Authgrow
                  Herbals upon technical or trade enquiry.
                </p>
              </div>

              {/* Pharmaceutical Specifications Table */}
              {product.specifications.length > 0 && (
                <div className="mt-8">
                  <h2 className="font-[family-name:var(--font-manrope)] text-[20px] font-bold text-[#18231D] mb-4">
                    Product Specifications
                  </h2>
                  <div className="overflow-hidden rounded-[12px] border border-[#D6DED5]">
                    <dl className="divide-y divide-[#E5EAE4]">
                      {product.specifications.map((spec) => (
                        <div
                          key={spec.label}
                          className="grid grid-cols-1 sm:grid-cols-12 bg-white px-5 py-3.5 gap-1 sm:gap-4"
                        >
                          <dt className="sm:col-span-4 text-[13.5px] font-bold text-[#39483F]">
                            {spec.label}
                          </dt>
                          <dd
                            className={`sm:col-span-8 text-[14.5px] ${
                              spec.isPlaceholder
                                ? "italic text-[#39483F]"
                                : "font-medium text-[#18231D]"
                            }`}
                          >
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              )}

              {/* Structured Clinical Sections */}
              <div className="mt-8 grid grid-cols-1 gap-5">
                <div className="rounded-[12px] border border-[#D6DED5] bg-[#FCFDF9] p-5">
                  <div className="flex items-center gap-2.5 text-[#123D2B] mb-2">
                    <FileText className="h-4 w-4 text-[#36945D]" />
                    <h3 className="font-[family-name:var(--font-manrope)] text-[16.5px] font-bold">
                      Composition Overview
                    </h3>
                  </div>
                  <p className="text-[15px] leading-[1.65] text-[#39483F]">
                    {product.compositionNote}
                  </p>
                </div>

                <div className="rounded-[12px] border border-[#D6DED5] bg-[#FCFDF9] p-5">
                  <div className="flex items-center gap-2.5 text-[#123D2B] mb-2">
                    <Package className="h-4 w-4 text-[#36945D]" />
                    <h3 className="font-[family-name:var(--font-manrope)] text-[16.5px] font-bold">
                      Packaging Details
                    </h3>
                  </div>
                  <p className="text-[15px] leading-[1.65] text-[#39483F]">
                    {product.packagingNote}
                  </p>
                </div>

                <div className="rounded-[12px] border border-[#D6DED5] bg-[#FCFDF9] p-5">
                  <div className="flex items-center gap-2.5 text-[#123D2B] mb-2">
                    <Stethoscope className="h-4 w-4 text-[#36945D]" />
                    <h3 className="font-[family-name:var(--font-manrope)] text-[16.5px] font-bold">
                      Usage Instructions
                    </h3>
                  </div>
                  <p className="text-[15px] leading-[1.65] text-[#39483F]">
                    {product.usageGuidanceNote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Enquiry Section */}
      <section
        id="product-enquiry"
        className="bg-[#EDF3EA] py-16 lg:py-20 border-b border-[#D6DED5]"
      >
        <div className="container-editorial">
          <div className="max-w-3xl mx-auto rounded-[12px] border border-[#BAC8BA] bg-white p-6 sm:p-10">
            <div className="mb-6 pb-4 border-b border-[#E5EAE4]">
              <span className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#36945D]">
                Product Technical &amp; Trade Enquiry
              </span>
              <h2 className="mt-1.5 font-[family-name:var(--font-manrope)] text-[26px] font-bold text-[#123D2B]">
                Request Documentation or Bulk Pricing for {product.name}
              </h2>
              <p className="mt-1.5 text-[15px] text-[#39483F]">
                Specify your farm, veterinary clinic, or distribution volume
                requirements below.
              </p>
            </div>
            <EnquiryForm
              defaultEnquiryType="Product Enquiry"
              defaultProduct={product.name}
              productOptions={productOptions}
              compact
            />
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="bg-[#FCFDF9] py-16 lg:py-20">
        <div className="container-editorial">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#36945D]">
                Explore Further
              </span>
              <h2 className="mt-1.5 type-h3 text-[#18231D]">
                Related Formulations
              </h2>
            </div>
            <Link
              href="/products"
              className="text-[14px] font-bold text-[#123D2B] hover:text-[#36945D] transition-colors"
            >
              All Products &rarr;
            </Link>
          </div>

          <ProductGrid products={related} columns={3} />
        </div>
      </section>
    </>
  );
}
