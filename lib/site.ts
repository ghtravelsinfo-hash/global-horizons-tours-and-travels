/** Shared business details for metadata, JSON-LD, sitemap and analytics. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.globalhorizonstravels.in"
).replace(/\/$/, "");

export const SITE = {
  name: "Global Horizons Tours & Travels",
  shortName: "Global Horizons",
  tagline: "Tours, Car Rental & Private Taxis in Aurangabad (Chhatrapati Sambhajinagar)",
  description:
    "Explore Ajanta and Ellora from Aurangabad (Chhatrapati Sambhajinagar). Book private taxis, airport transfers, cars with drivers, Tempo Travellers and buses.",
  phone: "+91 77700 69004",
  phoneHref: "+917770069004",
  whatsapp: "917770069004",
  email: "ghtravelsinfo@gmail.com",
  address: {
    street: "Collector Office Road, Ganesh Colony",
    locality: "Chhatrapati Sambhajinagar (Aurangabad)",
    region: "Maharashtra",
    postalCode: "431001",
    country: "IN",
  },
  socials: [
    "https://www.facebook.com/people/Global-Horizons-Tours-Travels/61598304570778/",
    "https://www.instagram.com/global_horizons_tours",
    "https://www.tripadvisor.com/Attraction_Review-g297649-d34896048-Reviews-Global_Horizons_Tours_Travels-Chhatrapati_Sambhaji_Nagar_Aurangabad_District_Mah.html",
  ],
  googleBusinessUrl: process.env.NEXT_PUBLIC_GOOGLE_BUSINESS_URL || "https://www.google.com/maps/place/Global+Horizons+Tours+%26+Travels/@19.8952399,75.3417461,17z/data=!4m6!3m5!1s0x3bdba374bb326abd:0x5f2b5c4379249b21!8m2!3d19.8952399!4d75.3417461",
  ogImage: "/og-image.jpg",
} as const;

export const ANALYTICS = {
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
  googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  bingVerification: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || "",
};

export const whatsappLink = (text?: string) =>
  `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const absoluteUrl = (path = "/") =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
