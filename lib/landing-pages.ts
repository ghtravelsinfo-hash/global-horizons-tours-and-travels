/**
 * Search-focused landing pages. Each entry becomes a page at /<slug>
 * (see app/[slug]/page.tsx), is added to the sitemap and gets
 * Service + FAQ + Breadcrumb structured data.
 *
 * Content is deliberately factual and price-free. To add a page, add an
 * entry here — no other code changes are needed.
 */

export type LandingPage = {
  slug: string;
  /** Used for <title>; the site name is appended automatically */
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  h1: string;
  h1Accent: string;
  eyebrow: string;
  intro: string;
  heroImage: string;
  serviceType: "tour" | "transport";
  highlights: { title: string; text: string }[];
  sections: { heading: string; paragraphs: string[] }[];
  goodToKnow: string[];
  faqs: { question: string; answer: string }[];
  related: string[];
  whatsappText: string;
};

export const landingPages: LandingPage[] = [
  {
    slug: "ajanta-ellora-tour-from-aurangabad",
    seoTitle: "Ajanta Ellora Taxi & Tour from Aurangabad",
    metaDescription:
      "Book a private Ajanta Ellora taxi from Aurangabad or plan a one-day or two-day Ajanta Ellora tour. Request a quote for your dates and group size.",
    keywords: [
      "Ajanta Ellora Taxi",
      "Ajanta Ellora Tour",
      "Ajanta Ellora taxi from Aurangabad",
      "Ajanta Ellora taxi from Chhatrapati Sambhajinagar",
      "Ajanta Ellora tour from Chhatrapati Sambhajinagar",
      "Ajanta Ellora tour from Aurangabad",
      "Ajanta Ellora caves tour package",
      "Aurangabad to Ajanta Ellora private taxi",
      "Ajanta Ellora one day tour",
      "Ellora caves tour Chhatrapati Sambhajinagar",
    ],
    h1: "Ajanta Ellora Taxi & Tour",
    h1Accent: "from Aurangabad",
    eyebrow: "UNESCO World Heritage Tours",
    intro:
      "Start in Aurangabad (Chhatrapati Sambhajinagar) and explore the paintings of Ajanta and the rock-cut temples of Ellora. If you already have a route, book a private car with a driver. If you need help planning, we can suggest which caves to visit first and where to stop along the way.",
    heroImage: "/packages/ellora-caves-aurangabad.png",
    serviceType: "tour",
    highlights: [
      { title: "Ellora Caves", text: "A UNESCO World Heritage Site of Buddhist, Hindu and Jain rock-cut temples, including the monolithic Kailasa Temple." },
      { title: "Ajanta Caves", text: "UNESCO-listed Buddhist caves famous for ancient paintings and sculpture, set in a horseshoe-shaped gorge." },
      { title: "Private Vehicle", text: "Travel with your own family or group in a private car or larger vehicle, with a driver who knows the route." },
      { title: "Flexible Planning", text: "Combine one site or both, add Grishneshwar or Daulatabad Fort, or extend into a multi-day Maharashtra circuit." },
    ],
    sections: [
      {
        heading: "Ajanta Ellora taxi from Chhatrapati Sambhajinagar",
        paragraphs: [
          "For a taxi quote, send your pickup location, date, passenger count and preferred return time. Tell us whether you want to visit Ajanta, Ellora or both, and mention any luggage if you are checking out of your hotel.",
          "Ask for a breakdown of the fare, including any parking, tolls and waiting charges. If you have a train or flight to catch, share the departure time before confirming the route.",
        ],
      },
      {
        heading: "Ajanta Ellora tour in one or two days",
        paragraphs: [
          "For a relaxed two-day trip, dedicate one day to Ajanta and the other to Ellora. On the Ellora day, consider adding Grishneshwar or Daulatabad Fort. The order depends on opening days and your arrival time.",
          "Ellora lies roughly 30 km from Aurangabad, while Ajanta is a longer drive of around 100 km or more each way. Because of the distances, many travellers choose to see the two sites on separate days, while others combine them in a long single-day tour. We help you decide based on your time, group and fitness.",
          "Tell us your dates, group size and preferred pickup point and we will prepare a quote for a private vehicle with a driver, with sightseeing stops arranged around your interests.",
        ],
      },
      {
        heading: "Make it a longer journey",
        paragraphs: [
          "Ajanta and Ellora combine naturally with Shirdi, Grishneshwar Jyotirlinga, Daulatabad Fort and Bibi Ka Maqbara. We also build multi-day itineraries that start or end at Aurangabad, Pune, Mumbai or Shirdi.",
        ],
      },
    ],
    goodToKnow: [
      "Ajanta Caves are generally closed on Mondays and Ellora Caves on Tuesdays, so we schedule around these days.",
      "Carry comfortable footwear, water, sun protection and a valid photo ID for entry-ticket purposes.",
      "Monsoon (June to September) brings green landscapes and waterfalls near the caves but can affect road conditions.",
      "Entry tickets and guide fees are separate unless included in your confirmed quote.",
    ],
    faqs: [
      { question: "Can Ajanta and Ellora be visited in one day from Aurangabad?", answer: "It is possible but makes for a very long day because Ajanta is roughly 100 km or more from Aurangabad. Most travellers prefer two separate days. We can plan either option based on your preference." },
      { question: "Which day are Ajanta and Ellora closed?", answer: "Ajanta is typically closed on Mondays and Ellora on Tuesdays. Always confirm current timings before travel; we take this into account while planning your itinerary." },
      { question: "Do you provide a private car with driver for Ajanta Ellora?", answer: "Yes. We arrange private vehicles with professional drivers from Chhatrapati Sambhajinagar (Aurangabad) for individuals, families and groups." },
      { question: "What does an Ajanta Ellora taxi cost?", answer: "The quote depends on your pickup point, vehicle, stops and number of days. Send your route and group size on WhatsApp to compare a single-day fare with a two-day quote." },
    ],
    related: ["aurangabad-city-sightseeing-tour", "grishneshwar-jyotirlinga-tour-package", "aurangabad-to-shirdi-taxi", "family-tour-packages-from-aurangabad"],
    whatsappText: "Hello Global Horizons, please quote an Ajanta Ellora trip from Aurangabad. Service (taxi only or planned tour): __. Date(s): __. Travellers: __. Pickup: __. Return by: __.",
  },
  {
    slug: "aurangabad-to-shirdi-taxi",
    seoTitle: "Aurangabad to Shirdi Taxi – Private Cab Service",
    metaDescription:
      "Private taxi from Aurangabad (Chhatrapati Sambhajinagar) to Shirdi, one-way or round trip, with professional drivers. Get a quick quote from Global Horizons Tours & Travels.",
    keywords: [
      "Aurangabad to Shirdi taxi",
      "Aurangabad to Shirdi cab",
      "Chhatrapati Sambhajinagar to Shirdi taxi",
      "Shirdi darshan taxi from Aurangabad",
      "Aurangabad Shirdi one way cab",
    ],
    h1: "Aurangabad to Shirdi Taxi",
    h1Accent: "Private & Comfortable",
    eyebrow: "Pilgrimage Transport",
    intro:
      "Travel from Chhatrapati Sambhajinagar (Aurangabad) to Shirdi in a clean, comfortable private vehicle driven by an experienced driver. Choose one-way, round trip or a combined Shirdi–Shani Shingnapur–Ellora plan.",
    heroImage: "/shirdi.jpg",
    serviceType: "transport",
    highlights: [
      { title: "One-Way or Round Trip", text: "Pay for the journey you actually need — drop-only, return the same day, or stay overnight at Shirdi." },
      { title: "Vehicles for Every Group", text: "Sedans for couples and small families, larger vehicles for bigger groups and pilgrim parties." },
      { title: "Add Nearby Darshan", text: "Include Shani Shingnapur, Trimbakeshwar or Grishneshwar on the same trip." },
      { title: "Doorstep Pickup", text: "Pickup from your home, hotel, railway station or the airport in Aurangabad." },
    ],
    sections: [
      {
        heading: "A smooth road trip to Shirdi",
        paragraphs: [
          "The drive from Aurangabad to Shirdi usually takes around three hours depending on traffic and stops. We plan timing around your darshan slot so you are not rushing, and we can adjust pickup times to suit elderly travellers and children.",
          "Share your pickup point, date and number of passengers and we will confirm the right vehicle and quotation.",
        ],
      },
    ],
    goodToKnow: [
      "Shirdi temple darshan timings and queue times vary; check the official Sai Baba Sansthan guidance before travel.",
      "Mention luggage and the number of elderly passengers when requesting a quote so we can suggest the right vehicle.",
      "Tolls, parking and state-border charges are quoted clearly in your confirmation.",
    ],
    faqs: [
      { question: "How long does it take from Aurangabad to Shirdi by taxi?", answer: "Typically around three hours of driving, depending on traffic, road conditions and stops." },
      { question: "Can I book a one-way drop to Shirdi?", answer: "Yes. We offer one-way drops as well as round-trip and multi-stop plans." },
      { question: "Can you include Shani Shingnapur on the way?", answer: "Yes. Shani Shingnapur is commonly combined with Shirdi, and we can plan it as a stop on the same trip." },
      { question: "How do I book?", answer: "Use the transport quote form, call us or message us on WhatsApp with your date, pickup location and group size." },
    ],
    related: ["private-taxi-service-chhatrapati-sambhajinagar", "grishneshwar-jyotirlinga-tour-package", "ajanta-ellora-tour-from-aurangabad", "aurangabad-to-pune-taxi"],
    whatsappText: "Hello Global Horizons, I need a taxi from Aurangabad to Shirdi. Please share the details.",
  },
  {
    slug: "aurangabad-airport-transfer",
    seoTitle: "Aurangabad Airport Taxi & Railway Station Pickup",
    metaDescription:
      "Reliable airport and railway station transfers in Aurangabad (Chhatrapati Sambhajinagar). Private cabs with professional drivers from Global Horizons Tours & Travels.",
    keywords: [
      "Aurangabad airport taxi",
      "Chhatrapati Sambhajinagar airport transfer",
      "Aurangabad railway station cab",
      "airport pickup Aurangabad",
      "airport drop Chhatrapati Sambhajinagar",
    ],
    h1: "Airport & Railway Transfers",
    h1Accent: "in Aurangabad",
    eyebrow: "Meet · Greet · Transfer",
    intro:
      "Arrive or depart stress-free. We arrange pre-booked airport and railway station transfers in Chhatrapati Sambhajinagar (Aurangabad) for individuals, families, corporate guests and tour groups.",
    heroImage: "/sedan.jpg",
    serviceType: "transport",
    highlights: [
      { title: "Pre-Booked Pickup", text: "Share your flight or train details and your vehicle is arranged in advance." },
      { title: "Hotel & Home Drops", text: "Direct transfers to hotels, resorts, offices or residences across the city." },
      { title: "Groups & Luggage", text: "From sedans to tempo travellers, with space for family luggage and group travel." },
      { title: "Onward Journeys", text: "Continue straight to Ajanta, Ellora, Shirdi or any other destination with the same team." },
    ],
    sections: [
      {
        heading: "Local team, clear communication",
        paragraphs: [
          "Because we are based in Chhatrapati Sambhajinagar, we know the city, the airport approach and the railway station routes. Confirm your arrival details by phone or WhatsApp and we will coordinate pickup timing with you.",
        ],
      },
    ],
    goodToKnow: [
      "Share your flight or train number so we can track delays.",
      "Corporate and group transfers can be quoted together with city sightseeing or outstation travel.",
    ],
    faqs: [
      { question: "Do you provide pickup from Aurangabad railway station?", answer: "Yes. We arrange pickups and drops for both the airport and the railway station." },
      { question: "Can I pre-book a transfer for a group?", answer: "Yes. Tell us your group size and luggage and we will suggest an appropriate vehicle." },
      { question: "Can I continue to another city after the airport pickup?", answer: "Yes. Many guests go directly from the airport to Ellora, Shirdi or other destinations on the same booking." },
    ],
    related: ["private-taxi-service-chhatrapati-sambhajinagar", "aurangabad-city-sightseeing-tour", "aurangabad-to-shirdi-taxi", "aurangabad-to-mumbai-taxi"],
    whatsappText: "Hello Global Horizons, I need an airport/railway transfer in Aurangabad.",
  },
  {
    slug: "grishneshwar-jyotirlinga-tour-package",
    seoTitle: "Grishneshwar Jyotirlinga Tour Package from Aurangabad",
    metaDescription:
      "Plan a Grishneshwar Jyotirlinga darshan and Maharashtra pilgrimage tour from Aurangabad with Shirdi, Shani Shingnapur, Trimbakeshwar and Bhimashankar options.",
    keywords: [
      "Grishneshwar Jyotirlinga tour from Aurangabad",
      "Maharashtra Jyotirlinga tour package",
      "Shirdi Trimbakeshwar Bhimashankar tour",
      "Grishneshwar temple taxi",
      "Grishneshwar tour from Chhatrapati Sambhajinagar",
      "Maharashtra pilgrimage tour package",
    ],
    h1: "Grishneshwar & Maharashtra",
    h1Accent: "Pilgrimage Tours",
    eyebrow: "Spiritual Journeys",
    intro:
      "Grishneshwar, one of the twelve Jyotirlingas, is located close to Ellora near Aurangabad (Chhatrapati Sambhajinagar). We design comfortable pilgrimage tours that connect Grishneshwar with Shani Shingnapur, Shirdi, Trimbakeshwar and Bhimashankar.",
    heroImage: "/packages/ghrishneshwar-shani-shingnapur-shirdi-trimbakeshwar-bhimashankar-pune.png",
    serviceType: "tour",
    highlights: [
      { title: "Grishneshwar Jyotirlinga", text: "A short drive from Ellora Caves, easily combined with a heritage day." },
      { title: "Multi-Day Circuits", text: "Our 6-day circuit covers Grishneshwar, Shani Shingnapur, Shirdi, Trimbakeshwar and Bhimashankar." },
      { title: "Pilgrim-Friendly Pace", text: "Timing planned around darshan, with attention to senior travellers and families." },
      { title: "Private Transport", text: "Comfortable private vehicles for your family or community group." },
    ],
    sections: [
      {
        heading: "Customise your yatra",
        paragraphs: [
          "Every group is different. Tell us which temples you want to include, your travel dates and group size, and we will prepare an itinerary and quotation. Accommodation, meals and darshan arrangements can be discussed as part of your quote.",
        ],
      },
    ],
    goodToKnow: [
      "Temple timings, dress codes and queue systems can change; follow the guidance of each temple trust.",
      "Festival and weekend days can be crowded, so we recommend booking early.",
    ],
    faqs: [
      { question: "Where is Grishneshwar temple located?", answer: "Grishneshwar is located near Ellora, a short drive from Chhatrapati Sambhajinagar (Aurangabad) in Maharashtra." },
      { question: "Can you arrange a multi-day Jyotirlinga tour?", answer: "Yes. We offer a 6-day circuit and can customise the route and duration for your group." },
      { question: "Is the tour suitable for senior citizens?", answer: "Yes, we plan comfortable timings and vehicles. Please mention any mobility needs when you enquire." },
    ],
    related: ["aurangabad-to-shirdi-taxi", "ajanta-ellora-tour-from-aurangabad", "private-taxi-service-chhatrapati-sambhajinagar", "family-tour-packages-from-aurangabad"],
    whatsappText: "Hello Global Horizons, I am interested in a Grishneshwar / Jyotirlinga tour package.",
  },
  {
    slug: "aurangabad-city-sightseeing-tour",
    seoTitle: "Aurangabad City Sightseeing Tour – Bibi Ka Maqbara, Daulatabad Fort & More",
    metaDescription:
      "Private Aurangabad (Chhatrapati Sambhajinagar) sightseeing tour covering Bibi Ka Maqbara, Daulatabad Fort, Panchakki and more. Request a quote from Global Horizons Tours & Travels.",
    keywords: [
      "Aurangabad sightseeing tour",
      "Aurangabad city tour",
      "Bibi Ka Maqbara tour",
      "Daulatabad Fort tour from Aurangabad",
      "Chhatrapati Sambhajinagar tourist places",
    ],
    h1: "Aurangabad City",
    h1Accent: "Sightseeing Tour",
    eyebrow: "Local Heritage",
    intro:
      "Discover the Mughal and Deccan heritage of Aurangabad (Chhatrapati Sambhajinagar) on a half-day or full-day private tour with a local team.",
    heroImage: "/aurangabad.jpg",
    serviceType: "tour",
    highlights: [
      { title: "Bibi Ka Maqbara", text: "The 17th-century tomb often called the 'Taj of the Deccan'." },
      { title: "Daulatabad Fort", text: "A formidable hill fort on the outskirts of the city with panoramic views." },
      { title: "Panchakki & Local Sites", text: "Add Panchakki, the Aurangabad Caves and local markets as time allows." },
      { title: "Half or Full Day", text: "Choose a short city loop or combine it with Ellora and Grishneshwar." },
    ],
    sections: [
      {
        heading: "See the city at your pace",
        paragraphs: [
          "Our city tours work well as a first-day introduction before heading out to Ajanta or Ellora, or as a stand-alone plan for travellers with limited time between flights and trains.",
        ],
      },
    ],
    goodToKnow: [
      "Monument opening hours and entry fees change; we confirm the plan before your travel date.",
      "Wear comfortable shoes and carry water, especially in summer.",
    ],
    faqs: [
      { question: "How long does an Aurangabad city tour take?", answer: "A typical city tour takes a half day to a full day depending on how many sites you include." },
      { question: "Can I combine city sightseeing with Ellora Caves?", answer: "Yes. Ellora and Grishneshwar are commonly added to a full-day plan." },
      { question: "Is a guide included?", answer: "Guide services can be arranged on request and will be mentioned in your quotation." },
    ],
    related: ["ajanta-ellora-tour-from-aurangabad", "aurangabad-airport-transfer", "grishneshwar-jyotirlinga-tour-package", "bus-rental-in-aurangabad"],
    whatsappText: "Hello Global Horizons, I would like to book an Aurangabad city sightseeing tour.",
  },
  {
    slug: "private-taxi-service-chhatrapati-sambhajinagar",
    seoTitle: "Cab Service in Aurangabad (Chhatrapati Sambhajinagar)",
    metaDescription:
      "Book a private taxi or cab in Chhatrapati Sambhajinagar (Aurangabad) for local, outstation, airport and group travel. Sedans, SUVs and tempo travellers with professional drivers.",
    keywords: [
      "taxi service in Aurangabad",
      "cab service Chhatrapati Sambhajinagar",
      "outstation cab Aurangabad",
      "tempo traveller on rent Aurangabad",
      "car rental with driver Aurangabad",
    ],
    h1: "Private Taxi & Cab Service",
    h1Accent: "in Chhatrapati Sambhajinagar",
    eyebrow: "Reliable Transport",
    intro:
      "From a single airport drop to a multi-day group tour, Global Horizons Tours & Travels provides pre-booked private vehicles with professional drivers in Aurangabad (Chhatrapati Sambhajinagar) and across Maharashtra.",
    heroImage: "/tempo.jpg",
    serviceType: "transport",
    highlights: [
      { title: "Local & Outstation", text: "Point-to-point drops, day rentals and multi-day outstation trips." },
      { title: "Sedans to Tempo Travellers", text: "Choose the vehicle that fits your passengers and luggage." },
      { title: "Corporate & Group Travel", text: "Transport for company visits, weddings, events and tour groups." },
      { title: "Clear Quotations", text: "Tell us your route and dates and receive a clear quote before you confirm." },
    ],
    sections: [
      {
        heading: "Transport you can plan around",
        paragraphs: [
          "Whether you need a quick local transfer or a trip to Ajanta, Ellora, Shirdi or Pune, we match the vehicle to your group and keep communication simple over phone and WhatsApp.",
        ],
      },
    ],
    goodToKnow: [
      "Share pickup location, drop location, date, time and number of passengers for the fastest quote.",
      "Peak travel dates and festival weekends should be booked early.",
    ],
    faqs: [
      { question: "What types of vehicles do you offer?", answer: "We arrange sedans, larger cars and tempo travellers depending on group size. See our Fleet page for details." },
      { question: "Do you offer outstation taxis?", answer: "Yes — one-way, round-trip and multi-day outstation trips from Aurangabad." },
      { question: "How do I request a quote?", answer: "Use our transport quote form, call us or message us on WhatsApp." },
    ],
    related: ["aurangabad-to-shirdi-taxi", "aurangabad-airport-transfer", "ajanta-ellora-tour-from-aurangabad", "car-rental-in-aurangabad", "tempo-traveller-on-rent-in-aurangabad"],
    whatsappText: "Hello Global Horizons, I need a taxi in Chhatrapati Sambhajinagar. Please share the details.",
  },
  {
    slug: "car-rental-in-aurangabad",
    seoTitle: "Car Rental with Driver in Aurangabad",
    metaDescription: "Request a car and driver in Aurangabad for meetings, family visits or sightseeing. Compare vehicle options and check what your quote includes.",
    keywords: [
      "Car Rental with Driver in Aurangabad",
      "Car Rental with Driver in Chhatrapati Sambhajinagar"
    ],
    "h1": "Car Rental with Driver",
    "h1Accent": "in Aurangabad",
    eyebrow: "Private car hire",
    intro: "Need a car for several stops in Aurangabad (Chhatrapati Sambhajinagar)? Share your first pickup, planned stops and final drop so we can quote for the whole day.",
    heroImage: "/sedan.jpg",
    serviceType: "transport",
    highlights: [
      {
        title: "City visits",
        text: "Plan a hotel pickup, meetings and a final station drop."
      },
      {
        title: "Family travel",
        text: "Count suitcases as well as passengers when choosing a car."
      },
      {
        title: "Outstation drives",
        text: "Include overnight stays and your return date."
      },
      {
        title: "Extra time",
        text: "Ask how additional hours and kilometres are billed."
      }
    ],
    sections: [
      {
        heading: "Which rental fits your day?",
        paragraphs: [
          "For a single airport pickup, request a transfer quote. If you need the driver to wait while you attend appointments, send the full schedule and ask for a local rental quote.",
          "For example, a morning hotel pickup, two meetings and an evening train may involve very little driving but several hours of waiting. Include your train time so we can plan the last stop."
        ]
      }
    ],
    goodToKnow: [
      "Share a map pin for each pickup.",
      "Check parking, tolls and driver allowance before confirming."
    ],
    faqs: [
      {
        question: "Is this a self-drive rental?",
        answer: "This enquiry is for a car with a driver."
      },
      {
        question: "Can I add a stop during the day?",
        answer: "Check the revised timing and any extra charge with the team before changing the route."
      }
    ],
    related: [
      "private-taxi-service-chhatrapati-sambhajinagar",
      "aurangabad-airport-transfer",
      "tempo-traveller-on-rent-in-aurangabad"
    ],
    whatsappText: "Hello Global Horizons, I need a car with driver in Aurangabad. Date, hours, stops and passenger count: "
  },
  {
    slug: "family-tour-packages-from-aurangabad",
    seoTitle: "Family Tour Packages from Aurangabad",
    metaDescription: "Plan a private family tour from Aurangabad to Ajanta, Ellora or Shirdi. Explore a sample itinerary and request a quote for your travel dates.",
    keywords: [
      "Family Tour Packages from Aurangabad",
      "Family Tour Packages from Chhatrapati Sambhajinagar"
    ],
    "h1": "Family Tour Packages",
    "h1Accent": "from Aurangabad",
    eyebrow: "Private family trips",
    intro: "Build a family itinerary around the time you have in Aurangabad (Chhatrapati Sambhajinagar). Choose a short city visit, a cave excursion or a longer trip that includes Shirdi.",
    heroImage: "/packages/ellora-caves-aurangabad.png",
    serviceType: "tour",
    highlights: [
      {
        title: "First afternoon",
        text: "Choose one city landmark after check-in."
      },
      {
        title: "Ellora day",
        text: "Pair the caves with a visit to Grishneshwar if time allows."
      },
      {
        title: "Ajanta day",
        text: "Keep a separate day for the longer drive."
      },
      {
        title: "Flexible pace",
        text: "Tell us about rest breaks and walking preferences."
      }
    ],
    sections: [
      {
        heading: "A sample three-day itinerary",
        paragraphs: [
          "Day 1 begins with a relaxed visit to Bibi Ka Maqbara. If your train arrives late, move sightseeing to the following afternoon and keep the first evening free.",
          "On day 2, start with Ellora and decide whether to add Grishneshwar. Reserve day 3 for Ajanta. If you have an early departure, swap the days or choose just one cave site. Check opening days before fixing the order."
        ]
      }
    ],
    goodToKnow: [
      "Share the ages of children and any mobility needs.",
      "Confirm hotel rooms, meals, guides and entry tickets separately in your quote."
    ],
    faqs: [
      {
        question: "What works for a family with only one day?",
        answer: "Consider Ellora and one nearby stop, with time for lunch and the return drive."
      },
      {
        question: "Can we include Shirdi?",
        answer: "Share your preferred darshan date and departure details so we can suggest how much extra time to allow."
      }
    ],
    related: [
      "ajanta-ellora-tour-from-aurangabad",
      "grishneshwar-jyotirlinga-tour-package",
      "aurangabad-city-sightseeing-tour"
    ],
    whatsappText: "Hello Global Horizons, Please quote a family tour from Aurangabad. Dates, adults, children and places of interest: "
  },
  {
    slug: "tempo-traveller-on-rent-in-aurangabad",
    seoTitle: "Tempo Traveller on Rent in Aurangabad",
    metaDescription: "Request a Tempo Traveller in Aurangabad for family trips, weddings and outstation tours. Check seating, luggage space and pickup arrangements.",
    keywords: [
      "Tempo Traveller on Rent in Aurangabad",
      "Tempo Traveller on Rent in Chhatrapati Sambhajinagar"
    ],
    "h1": "Tempo Traveller on Rent",
    "h1Accent": "in Aurangabad",
    eyebrow: "Group journeys",
    intro: "Planning a group trip from Aurangabad (Chhatrapati Sambhajinagar) to Ellora or a wedding venue? Share your passenger count, bags and pickup points for a Tempo Traveller quote.",
    heroImage: "/tempo.jpg",
    serviceType: "transport",
    highlights: [
      {
        title: "Seating",
        text: "Confirm the passenger seat count for the offered vehicle."
      },
      {
        title: "Luggage",
        text: "Mention large suitcases or wedding equipment."
      },
      {
        title: "Pickup points",
        text: "Group nearby passengers at a common meeting point."
      },
      {
        title: "Return journey",
        text: "Share the expected departure time from your venue."
      }
    ],
    sections: [
      {
        heading: "Plan for passengers and bags",
        paragraphs: [
          "A sightseeing group with day bags and an airport group with full-size suitcases may need different vehicles even with the same headcount. Send both numbers with your enquiry.",
          "For a wedding, list the hotel, venue entrance and return batches. If guests leave at different times, ask for a comparison between a single return and multiple shuttle runs."
        ]
      }
    ],
    goodToKnow: [
      "Confirm air conditioning and seating layout.",
      "Check that the pickup lane can accommodate the vehicle."
    ],
    faqs: [
      {
        question: "Can we book for an Ellora day trip?",
        answer: "Send your date, group size and planned stops to check availability."
      },
      {
        question: "What if our group is too large?",
        answer: "Request a bus quote or ask about splitting the group across vehicles."
      }
    ],
    related: [
      "bus-rental-in-aurangabad",
      "ajanta-ellora-tour-from-aurangabad",
      "family-tour-packages-from-aurangabad"
    ],
    whatsappText: "Hello Global Horizons, Please check Tempo Traveller availability in Aurangabad. Passengers, bags, date and route: "
  },
  {
    slug: "bus-rental-in-aurangabad",
    seoTitle: "Bus Rental in Aurangabad",
    metaDescription: "Request a bus rental quote in Aurangabad for weddings, corporate events and tours. Plan pickup points, shuttle runs and vehicle access.",
    keywords: [
      "Bus Rental in Aurangabad",
      "Bus Rental in Chhatrapati Sambhajinagar"
    ],
    "h1": "Bus Rental",
    "h1Accent": "in Aurangabad",
    eyebrow: "Group transport",
    intro: "Planning a wedding, conference or group tour in Aurangabad (Chhatrapati Sambhajinagar)? Send your passenger count and schedule to check bus availability.",
    heroImage: "/aurangabad.jpg",
    serviceType: "transport",
    highlights: [
      {
        title: "Guest transfers",
        text: "Group arrivals by hotel and time."
      },
      {
        title: "Corporate events",
        text: "Work back from the required arrival time."
      },
      {
        title: "Group sightseeing",
        text: "Allow time for boarding at each stop."
      },
      {
        title: "Venue access",
        text: "Ask the venue where buses can wait."
      }
    ],
    sections: [
      {
        heading: "How to prepare a shuttle schedule",
        paragraphs: [
          "For each run, list the departure point, number of guests, destination and required arrival time. A return after dinner should appear as a separate run.",
          "If two groups need to arrive at different venues at the same time, flag that in your enquiry. Ask for the proposed vehicle count and seating capacity before confirming."
        ]
      }
    ],
    goodToKnow: [
      "Nominate a coordinator for each boarding point.",
      "Confirm parking fees, waiting charges and the final return time."
    ],
    faqs: [
      {
        question: "Can I request a particular bus size?",
        answer: "Include the required capacity and luggage count. The team will check available options for your date."
      },
      {
        question: "Would a Tempo Traveller be enough?",
        answer: "For a smaller group, compare the available seats and luggage space against your final headcount."
      }
    ],
    related: [
      "tempo-traveller-on-rent-in-aurangabad",
      "aurangabad-city-sightseeing-tour",
      "aurangabad-airport-transfer"
    ],
    whatsappText: "Hello Global Horizons, Please quote bus hire in Aurangabad. Date, guests, boarding points and number of runs: "
  },
  {
    slug: "aurangabad-to-mumbai-taxi",
    seoTitle: "Aurangabad to Mumbai Taxi Service",
    metaDescription: "Request a private Aurangabad to Mumbai taxi quote for airport, hotel or home drop. Share your destination, flight details and luggage count.",
    keywords: [
      "Aurangabad to Mumbai Taxi Service",
      "Chhatrapati Sambhajinagar to Mumbai Taxi Service"
    ],
    "h1": "Aurangabad to Mumbai",
    "h1Accent": "Taxi Service",
    eyebrow: "Private intercity travel",
    intro: "Heading to Mumbai for a flight, hotel check-in or family visit? Share your exact destination and arrival deadline when requesting a private cab from Aurangabad (Chhatrapati Sambhajinagar).",
    heroImage: "/sedan.jpg",
    serviceType: "transport",
    highlights: [
      {
        title: "Airport drop",
        text: "Include the terminal and flight departure time."
      },
      {
        title: "City drop",
        text: "Send your suburb and exact building location."
      },
      {
        title: "Travel breaks",
        text: "Discuss meal stops before departure."
      },
      {
        title: "Return pickup",
        text: "Mention a separate return address if needed."
      }
    ],
    sections: [
      {
        heading: "Planning a Mumbai airport drop",
        paragraphs: [
          "Start with the time you need to reach the terminal. Include your travel date and airline details so the pickup plan can allow for breaks and possible traffic delays.",
          "For a late-night flight, double-check the calendar date on your ticket. A flight just after midnight may require leaving Aurangabad on the previous day."
        ]
      }
    ],
    goodToKnow: [
      "Confirm the terminal with your airline.",
      "Ask whether tolls, parking and night charges are included."
    ],
    faqs: [
      {
        question: "Can I request a one-way fare to Mumbai?",
        answer: "Yes. Give the exact drop address and specify one-way travel when asking for the fare."
      },
      {
        question: "Can I drop a passenger before the airport?",
        answer: "Share the extra stop in advance so the team can review the timing and quote."
      }
    ],
    related: [
      "aurangabad-airport-transfer",
      "car-rental-in-aurangabad",
      "aurangabad-to-pune-taxi"
    ],
    whatsappText: "Hello Global Horizons, Please quote an Aurangabad to Mumbai cab. Date, pickup, drop, arrival deadline and passengers: "
  },
  {
    slug: "aurangabad-to-pune-taxi",
    seoTitle: "Aurangabad to Pune Taxi Service",
    metaDescription: "Get an Aurangabad to Pune cab quote for a one-way trip or return journey. Plan office stops, campus visits and pickup times with a driver.",
    keywords: [
      "Aurangabad to Pune Taxi Service",
      "Chhatrapati Sambhajinagar to Pune Taxi Service"
    ],
    "h1": "Aurangabad to Pune",
    "h1Accent": "Taxi Service",
    eyebrow: "Business and family travel",
    intro: "Plan a private cab from Aurangabad (Chhatrapati Sambhajinagar) to Pune for a meeting, campus visit or family stay. Tell us where in Pune you need to arrive and by what time.",
    heroImage: "/sedan.jpg",
    serviceType: "transport",
    highlights: [
      {
        title: "Office visits",
        text: "Include the business park and gate number."
      },
      {
        title: "Campus visits",
        text: "Share your reporting time and campus entrance."
      },
      {
        title: "Family stays",
        text: "Mention extra bags when moving between cities."
      },
      {
        title: "Same-day return",
        text: "Estimate how long the driver may need to wait."
      }
    ],
    sections: [
      {
        heading: "One-way drop or a return after your meeting?",
        paragraphs: [
          "For a stay in Pune, request a one-way quote with the exact neighbourhood. For a meeting followed by a return journey, include the expected finish time and any second appointment.",
          "If you are visiting two campuses, send both map pins in order. Ask for the revised schedule before adding a third stop or changing the return pickup."
        ]
      }
    ],
    goodToKnow: [
      "Check waiting charges if your meeting runs late.",
      "Confirm tolls and any overnight driver allowance for multi-day trips."
    ],
    faqs: [
      {
        question: "Can I request pickup from my hotel in Aurangabad?",
        answer: "Include the hotel name, address and preferred time in your enquiry."
      },
      {
        question: "What details help with a Pune return quote?",
        answer: "Send both travel dates, the Pune pickup point and any local visits you want included."
      }
    ],
    related: [
      "car-rental-in-aurangabad",
      "tempo-traveller-on-rent-in-aurangabad",
      "aurangabad-to-mumbai-taxi"
    ],
    whatsappText: "Hello Global Horizons, Please quote an Aurangabad to Pune taxi. Date, destination, passengers and return plan: "
  },
];

export const getLandingPage = (slug: string) =>
  landingPages.find((page) => page.slug === slug);
