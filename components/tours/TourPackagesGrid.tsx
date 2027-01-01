import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink } from "@/lib/site";
import {
  Clock3,
  MapPin,
  Users,
  Sparkles,
} from "lucide-react";

export const packages = [
  {
    title: "Ajanta & Ellora Caves Private Tour from Aurangabad",
    location: "Aurangabad, Maharashtra",
    duration: "1 Day",
    category: "Heritage",
    travelers: "Private Group (Up to 3)",
    image: "/packages/ellora-caves-aurangabad.png",
    description: "Explore the painted Buddhist caves at Ajanta and the rock-cut Kailasa Temple at Ellora on a private day trip from Aurangabad.",
  },
  {
    title: "Shirdi, Grishneshwar & Maharashtra Temple Tour",
    location: "Maharashtra, India",
    duration: "3 Days / 2 Nights",
    category: "Spiritual",
    travelers: "Pilgrims & Families",
    image: "/packages/ghrishneshwar-shani-shingnapur-shirdi-trimbakeshwar-bhimashankar-pune.png",
    description: "Travel from Aurangabad to Shirdi and Grishneshwar, with visits to Shani Shingnapur, Trimbakeshwar and Bhimashankar over three days.",
  },
  {
    title: "Shirdi, Ajanta & Ellora Tour Package",
    location: "Aurangabad, Maharashtra",
    duration: "3 Days / 2 Nights",
    category: "Heritage & Spiritual",
    travelers: "Private Group (Up to 3)",
    image: "/packages/shirdi-ajanta-ellora-3-day.png",
    description: "Combine a visit to Shirdi Sai Baba Temple with time to explore the murals of Ajanta and the stone carvings of Ellora.",
  },
  {
    title: "Aurangabad to Lonar Crater Lake Tour",
    location: "Lonar, Maharashtra",
    duration: "1 Day",
    category: "Nature & Heritage",
    travelers: "Nature Lovers & Photographers",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/05/Lonar_Lake_view.jpg",
    description: "Take a day trip from Aurangabad to see Lonar Lake from the crater rim and visit the carved stone Daitya Sudan Temple.",
  },
  {
    title: "Aurangabad City Sightseeing Tour by Private Cab",
    location: "Chhatrapati Sambhajinagar, Maharashtra",
    duration: "1 Day",
    category: "Sightseeing",
    travelers: "Families & Private Groups",
    image: "/aurangabad.jpg",
    description: "Explore Bibi Ka Maqbara, Panchakki and Aurangabad Caves by private cab. Continue to Daulatabad Fort and discover the historic city gates.",
  },
  {
    title: "Aurangabad to Ajanta Caves Private Day Tour",
    location: "Ajanta, Maharashtra",
    duration: "1 Day",
    category: "Heritage",
    travelers: "Art & History Lovers",
    image: "/destinations/ajanta1.png",
    description: "Spend the day at Ajanta Caves with a private taxi from Aurangabad. Take your time with the Buddhist murals, sculptures and views over the Waghora River.",
  },
  {
    title: "Maharashtra 5 Jyotirlinga Pilgrimage Tour",
    location: "Maharashtra, India",
    duration: "3 Days / 2 Nights",
    category: "Spiritual",
    travelers: "Pilgrims & Families",
    image: "/packages/ghrishneshwar-shani-shingnapur-shirdi-trimbakeshwar-bhimashankar-pune.png",
    description: "Plan a three-day pilgrimage from Aurangabad to Grishneshwar, Trimbakeshwar, Bhimashankar, Aundha Nagnath and Parli Vaijnath. Ask us about pickup times and vehicle options.",
  },
];

export function bookingUrl(tour: (typeof packages)[number]) {
  return whatsappLink(
    `Hi Global Horizons, I am interested in the ${tour.title} (${tour.duration}). Please share the itinerary and pricing.`
  );
}

export default function TourPackagesGrid() {
  return (
    <section className="bg-[#f7f5f1] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">

        {/* Header */}

        <div className="mx-auto mb-14 max-w-3xl text-center">
          <div className="flex items-center justify-center gap-3">
            <Sparkles size={13} className="text-[#e7ae3c]" />

            <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#14596a]">
              Featured Packages
            </span>
          </div>

          <h2 className="mt-5 font-serif text-[38px] font-bold text-[#123f55] sm:text-5xl">
            Journeys Worth

            <span className="italic font-medium text-[#d9a737]">
              Remembering.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-[#687276]">
            Explore thoughtfully designed travel experiences created for
            unforgettable moments and extraordinary destinations.
          </p>
        </div>

        {/* Grid */}

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {packages.map((tour, index) => (
            <article
              key={tour.title}
              className="group flex flex-col overflow-hidden rounded-[28px] border border-[#e2ddd5] bg-white shadow-[0_15px_45px_rgba(18,63,85,0.06)] transition-all duration-500 hover:-translate-y-2 hover:border-[#e7ae3c]/50 hover:shadow-[0_30px_70px_rgba(18,63,85,0.14)]"
            >
              {/* Image */}

              <div className="relative h-[250px] overflow-hidden">
                <img
                  src={tour.image}
                  loading="lazy"
                  alt={tour.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0e4655]/70 via-transparent to-transparent" />

                <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-[#0e4655]/70 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.15em] text-white backdrop-blur-md">
                  0{index + 1}
                </span>

                <span className="absolute bottom-5 left-5 rounded-full bg-[#e7ae3c] px-4 py-2 text-[9px] font-bold uppercase tracking-[0.16em] text-[#0e4655]">
                  {tour.category}
                </span>
              </div>

              {/* Content */}

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="font-serif text-[27px] font-bold leading-tight text-[#123f55]">
                  {tour.title}
                </h3>
                <p className="mt-3 text-[15px] leading-6 text-[#465b63]">
                  {tour.description}
                </p>

                <div className="mt-5 space-y-3">
                  <InfoRow
                    icon={<MapPin size={15} />}
                    text={tour.location}
                  />

                  <InfoRow
                    icon={<Clock3 size={15} />}
                    text={tour.duration}
                  />

                  <InfoRow
                    icon={<Users size={15} />}
                    text={tour.travelers}
                  />
                </div>

                <div className="mt-auto pt-7">
                  <a
                    href={bookingUrl(tour)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Book on WhatsApp — ${tour.title} (opens in a new tab)`}
                    className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#087843] px-3 py-3 text-center text-xs font-bold tracking-wide text-white transition-colors hover:bg-[#065e35] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087843]"
                  >
                    <FaWhatsapp size={21} aria-hidden="true" />
                    BOOK ON WHATSAPP
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: string;
}) {
  return (
    <div className="flex items-center gap-3 text-[13px] text-[#6d777a]">
      <span className="text-[#d9a737]">
        {icon}
      </span>

      {text}
    </div>
  );
}
