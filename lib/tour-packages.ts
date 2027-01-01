import { whatsappLink } from "@/lib/site";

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
