import ToursHero from "@/components/tours/ToursHero";
import TourPackagesGrid from "@/components/tours/TourPackagesGrid";
import WhyTravelWithUs from "@/components/tours/WhyTravelWithUs";
import TourCTA from "@/components/tours/TourCTA";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import { buildMetadata } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { tourPath } from "@/lib/tour-details";
import { packages } from "@/lib/tour-packages";
import { absoluteUrl } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Aurangabad Tours | Ajanta, Ellora, Lonar & Jyotirlinga",
  description: "Explore seven tours from Aurangabad, including city sightseeing, Ajanta and Ellora Caves, Lonar Lake, Shirdi and the three-day Maharashtra Jyotirlinga pilgrimage.",
  path: "/tour-packages",
  keywords: ["tour packages from Aurangabad", "Maharashtra tour packages", "Shirdi tour package", "Lonar Lake tour from Aurangabad"],
});

export default function ToursPage() {
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Tour packages from Chhatrapati Sambhajinagar",
          itemListElement: packages.map((pkg, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "TouristTrip",
              name: pkg.title,
              description: pkg.description,
              touristType: pkg.travelers,
              url: absoluteUrl(tourPath(i)),
              image: pkg.image.startsWith("http") ? pkg.image : absoluteUrl(pkg.image),
            },
          })),
        }}
      />
      <Navbar /> 
      <ToursHero />


      <TourPackagesGrid />

      <WhyTravelWithUs />

      <TourCTA />
       <Footer />
    </main>
  );
}
