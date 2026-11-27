export interface CompanyProfile {
  name: string;
  legalName: string;
  tagline: string;
  establishedYear: number;
  founder: string;
  certifications: {
    name: string;
    status: "verified-public-listing" | "pending-document-upload";
    note: string;
  }[];
  address: {
    line1: string;
    line2: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    fullFormatted: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  contact: {
    /** Official direct phone number — null until explicitly confirmed by company management */
    officialPhone: string | null;
    /** Official corporate email — null until explicitly confirmed by company management */
    officialEmail: string | null;
    /** Official WhatsApp business number — null until explicitly confirmed */
    officialWhatsapp: string | null;
    /** Confirmed business hours — null until explicitly confirmed */
    businessHours: string | null;
    pendingVerificationNotice: string;
  };
  siteUrl: string;
  socialLinks: {
    platform: string;
    href: string | null;
    label: string;
  }[];
}

export const COMPANY: CompanyProfile = {
  name: "Authgrow Herbals",
  legalName: "Authgrow Herbals",
  tagline: "Growing Health. Nurturing Life.",
  establishedYear: 2006,
  founder: "Mr. Vinod Tyagi",
  certifications: [
    {
      name: "ISO 9001:2015",
      status: "verified-public-listing",
      note: "Quality Management System standard listed on official company trade profile. Certificate copy available upon direct request.",
    },
  ],
  address: {
    line1: "Kailashpur, Near Bijli Ghar (Power House)",
    line2: "Dehradun Road",
    city: "Saharanpur",
    state: "Uttar Pradesh",
    postalCode: "247001",
    country: "India",
    fullFormatted:
      "Kailashpur, Near Bijli Ghar, Dehradun Road, Saharanpur, Uttar Pradesh 247001, India",
    coordinates: {
      lat: 29.968,
      lng: 77.5552,
    },
  },
  contact: {
    officialPhone: null,
    officialEmail: null,
    officialWhatsapp: null,
    businessHours: null,
    pendingVerificationNotice:
      "Direct phone, official corporate email, and business hours are awaiting final confirmation from Authgrow Herbals management. Please use the verified corporate enquiry form for direct response.",
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://authgrowherbals.com",
  socialLinks: [
    {
      platform: "LinkedIn",
      href: null,
      label: "LinkedIn profile pending verification",
    },
    {
      platform: "Trade Directory",
      href: "https://www.indiamart.com/authgrow-herbals/",
      label: "Authgrow Herbals on IndiaMART",
    },
  ],
};
