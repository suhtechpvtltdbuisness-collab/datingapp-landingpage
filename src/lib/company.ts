/**
 * Legal entity and contact details, shown on /about, /terms, /privacy and in every footer.
 * Fields marked TODO must be replaced with the real registered details before deploying.
 * Any link set to null (store URLs, socials) is simply not rendered.
 */
export const company = {
  legalName: "Suh Tech Private Limited", // as registered with the MCA
  cin: "U70200UP2024PTC197468",
  gstin: null as string | null, // TODO: set if registered, otherwise leave null
  registeredOffice: "D-052/GF, Sector-32 PI, Eldeco Residency, Noida, Gautam Buddha Nagar, Uttar Pradesh - 201301",
  supportEmail: "suhtechpvtltdbuisness@gmail.com",
  supportPhone: "+91 75968 18126",
  domain: "vellora.my",
  // Grievance Officer named in the Privacy Policy (required under India's IT Rules and DPDP Act).
  grievanceOfficer: {
    name: null as string | null, // TODO: full name of the person responsible
    email: "suhtechpvtltdbuisness@gmail.com",
  },
} as const;

export const storeLinks = {
  appStore: null as string | null, // TODO: App Store listing URL
  googlePlay:
    "https://play.google.com/store/apps/details?id=com.suhtech.datingapp&pcampaignid=web_share",
};

export const socialLinks = {
  instagram: "https://www.instagram.com/velloradatingapp/" as string | null,
  facebook: "https://www.facebook.com/people/Vellora/61595252135094/" as string | null,
  youtube: null as string | null, // TODO
  x: "https://x.com/vellorapp" as string | null,
  telegram: "https://t.me/velloradatingapp" as string | null,
};

export const copyrightLine = `© 2026 ${company.legalName}. All rights reserved.`;
