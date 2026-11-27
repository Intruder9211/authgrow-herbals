export interface CompanyProfile {
  name: string;
  legalName: string;
  tagline: string;
  establishedYear: number;
  founder: string;
  gstin: string;
  indiamartUrl: string;
  indiamartProfileUrl: string;
  certifications: {
    name: string;
    status: "verified-public-listing";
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
    officialPhone: string;
    officialEmail: string;
    officialWhatsapp: string;
    businessHours: string;
    verificationNote: string;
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
  gstin: "09BPTPT1425D1ZM",
  indiamartUrl: "https://www.indiamart.com/authgrow-herbals/",
  indiamartProfileUrl: "https://www.indiamart.com/authgrow-herbals/profile.html",
  certifications: [
    {
      name: "ISO 9001:2015",
      status: "verified-public-listing",
      note: "Quality Management System standard listed on official company trade profile. Certificate copy available upon direct request.",
    },
  ],
  address: {
    line1: "Shatrughanpuri, Kailashpur, Near Bijli Ghar",
    line2: "Dehradun Road",
    city: "Saharanpur",
    state: "Uttar Pradesh",
    postalCode: "247001",
    country: "India",
    fullFormatted:
      "Shatrughanpuri, Kailashpur, Near Bijli Ghar, Dehradun Road, Saharanpur, Uttar Pradesh 247001, India",
    coordinates: {
      lat: 29.968,
      lng: 77.5552,
    },
  },
  contact: {
    officialPhone: "+91 90277 19599",
    officialEmail: "authgrowherbal@gmail.com",
    officialWhatsapp: "919027719599",
    businessHours: "Monday – Saturday, 09:00 AM – 07:00 PM IST",
    verificationNote:
      "Verified from Authgrow Herbals official product label, facility board, and IndiaMART business profile.",
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://authgrowherbals.com",
  socialLinks: [
    {
      platform: "IndiaMART Storefront",
      href: "https://www.indiamart.com/authgrow-herbals/",
      label: "Visit Authgrow Herbals on IndiaMART",
    },
    {
      platform: "IndiaMART Profile",
      href: "https://www.indiamart.com/authgrow-herbals/profile.html",
      label: "Authgrow Herbals Company Profile on IndiaMART",
    },
  ],
};
