import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import TripTools from "@/components/TripTools";
import SmartTravelAssistant from "@/components/SmartTravelAssistant";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HomeWhyChooseUs from "@/components/HomeWhyChooseUs";
import HappyClients from "@/components/HappyClients";
import HomeServices from "@/components/HomeServices";
import FeaturedTourPackages from "@/components/FeaturedTourPackages";
import HomeFleet from "@/components/HomeFleet";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const homeTitle = "Tours, Travels & Taxi Service in Aurangabad | Global Horizons";

export const metadata: Metadata = {
  ...buildMetadata({
    title: homeTitle,
    description: "Book private Ajanta Ellora tours, taxi service and car rental in Aurangabad (Chhatrapati Sambhajinagar). Explore heritage sites, Shirdi and Jyotirlinga temples.",
    path: "/",
  }),
  title: { absolute: homeTitle },
};

const travelGroups = [
  {
    title: "Tours & sightseeing",
    links: [
      ["Travel Agency & Tour Planning", "/travel-agency-in-aurangabad"],
      ["Ajanta Ellora Taxi & Tour", "/ajanta-ellora-tour-from-aurangabad"],
      ["Aurangabad City Sightseeing", "/aurangabad-city-sightseeing-tour"],
      ["Grishneshwar Jyotirlinga Tour", "/grishneshwar-jyotirlinga-tour-package"],
      ["Aurangabad Travel FAQ", "/faq"],
      ["Family Tour Packages", "/family-tour-packages-from-aurangabad"],
    ],
  },
  {
    title: "Cabs, transfers & rentals",
    links: [
      ["Private Cab Service", "/private-taxi-service-chhatrapati-sambhajinagar"],
      ["Aurangabad Airport Taxi & Station Pickup", "/aurangabad-airport-transfer"],
      ["Car Rental with Driver", "/car-rental-in-aurangabad"],
      ["Tempo Traveller Rental", "/tempo-traveller-on-rent-in-aurangabad"],
      ["Bus Rental", "/bus-rental-in-aurangabad"],
    ],
  },
  {
    title: "Outstation taxis",
    links: [
      ["Aurangabad to Ajanta Caves Taxi", "/aurangabad-to-ajanta-caves-taxi"],
      ["Aurangabad to Ellora Caves Taxi", "/aurangabad-to-ellora-caves-taxi"],
      ["Aurangabad to Shirdi Taxi", "/aurangabad-to-shirdi-taxi"],
      ["Aurangabad to Mumbai Taxi", "/aurangabad-to-mumbai-taxi"],
      ["Aurangabad to Pune Taxi", "/aurangabad-to-pune-taxi"],
    ],
  },
  {
    title: "Vehicles with drivers",
    links: [
      ["Toyota Etios Sedan", "/sedan-taxi-in-aurangabad"],
      ["Toyota Innova Crysta", "/innova-crysta-rental-in-aurangabad"],
      ["Maruti Suzuki Ertiga", "/ertiga-rental-in-aurangabad"],
      ["Tempo Traveller", "/tempo-traveller-on-rent-in-aurangabad"],
      ["Force Urbania", "/transport#force-urbania"],
      ["Mini Bus", "/transport#mini-bus"],
      ["Big Bus", "/transport#big-bus"],
    ],
  },
] as const;

function TravelDirectory() {
  return (
    <nav aria-labelledby="aurangabad-travel-title" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#14596a]">
          <span aria-hidden="true" className="h-px w-10 bg-[#d9a737]" />
          Chhatrapati Sambhajinagar
        </p>
        <h2 id="aurangabad-travel-title" className="mt-4 font-serif text-3xl font-bold leading-tight text-[#123f55] sm:text-5xl">
          Tours &amp; taxis in Aurangabad
        </h2>
        <p className="mt-4 max-w-3xl leading-7 text-[#40565c]">Global Horizons Tours &amp; Travels offers private taxi services in Aurangabad (Chhatrapati Sambhajinagar), including Ajanta and Ellora cave tours, airport transfers, local sightseeing and customized pilgrimage journeys. Choose a vehicle with driver for your family, solo trip or group, and request an itinerary and quote before booking.</p>
        <div className="mt-9 grid gap-8 md:grid-cols-2 xl:grid-cols-4 lg:gap-10">
          {travelGroups.map(({ title, links }) => (
            <div key={title}>
              <h3 className="mb-2 font-serif text-xl font-bold text-[#123f55]">{title}</h3>
              <ul className="divide-y divide-[#123f55]/15">
                {links.map(([label, href]) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="group flex min-h-12 items-center justify-between gap-3 py-3 text-sm font-medium leading-6 text-[#14596a] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14596a]"
                    >
                      {label}
                      <span aria-hidden="true" className="text-lg motion-safe:transition-transform motion-safe:group-hover:translate-x-1">→</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturedTourPackages />
        <HomeFleet />
        <TripTools />
        <SmartTravelAssistant />
        <HomeServices />
        <HomeWhyChooseUs />
        <TravelDirectory />
        <HappyClients />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
