import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import { PublicShell } from "@/components/layout/PublicShell";
import { COMPANY } from "@/data/company";
import { getCategories, getWebsiteSettings } from "@/lib/data-service";

export const dynamic = "force-dynamic";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.siteUrl),
  title: {
    default: `${COMPANY.name} | Animal & Feed Supplement Manufacture`,
    template: `%s | ${COMPANY.name}`,
  },
  description:
    "Authgrow Herbals develops veterinary formulations, cattle nutrition, poultry feed supplements, and mineral solutions. Growing Health. Nurturing Life.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: COMPANY.name,
    title: `${COMPANY.name} | Growing Health. Nurturing Life.`,
    description:
      "Veterinary and animal nutrition solutions for dairy farmers, poultry operations, veterinary professionals, and distributors.",
    images: [
      {
        url: "/images/hero-cattle.jpg",
        width: 1280,
        height: 720,
        alt: "Authgrow Herbals Dairy and Animal Nutrition",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY.name} | Animal & Feed Supplement Manufacture`,
    description:
      "Growing Health. Nurturing Life. Thoughtfully developed veterinary and animal nutrition solutions.",
    images: ["/images/hero-cattle.jpg"],
  },
  icons: {
    icon: [
      { url: "/images/authgrow-logo.jpg", type: "image/jpeg" },
    ],
    shortcut: "/images/authgrow-logo.jpg",
    apple: "/images/authgrow-logo.jpg",
  },
  alternates: {
    canonical: "/",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [settings, categories] = await Promise.all([
    getWebsiteSettings(),
    getCategories(false),
  ]);

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.siteName,
    url: COMPANY.siteUrl,
    foundingDate: String(COMPANY.establishedYear),
    founder: {
      "@type": "Person",
      name: COMPANY.founder,
    },
    email: settings.businessEmail,
    telephone: settings.contactPhone,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.businessAddress,
      addressLocality: COMPANY.address.city,
      addressRegion: COMPANY.address.state,
      postalCode: COMPANY.address.postalCode,
      addressCountry: "IN",
    },
  };

  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FCFDF9] text-[#18231D]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <PublicShell settings={settings} categories={categories}>
          {children}
        </PublicShell>
      </body>
    </html>
  );
}
