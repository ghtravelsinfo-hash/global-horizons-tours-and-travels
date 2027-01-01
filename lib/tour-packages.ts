import { whatsappLink } from "@/lib/site";
export const packages = [
  {
    "title": "Ajanta & Ellora Tour",
    "location": "Aurangabad, Maharashtra",
    "duration": "2 Days",
    "category": "Heritage",
    "travelers": "Private Group (Up to 3)",
    "image": "/packages/ellora-caves-aurangabad.png",
    "description": "Explore Ajanta’s ancient Buddhist murals and Ellora’s magnificent Kailasa Temple over two days with a private taxi."
  },
  {
    "title": "Ajanta Caves Tour",
    "location": "Ajanta, Maharashtra",
    "duration": "1 Day",
    "category": "Heritage",
    "travelers": "Art & History Lovers",
    "image": "/destinations/ajanta1.png",
    "description": "Spend the day at Ajanta Caves with a private taxi from Aurangabad. Take your time with the Buddhist murals, sculptures and views over the Waghora River."
  },
  {
    "title": "Ellora Caves Tour",
    "location": "Aurangabad, Maharashtra",
    "duration": "1 Day",
    "category": "Heritage",
    "travelers": "Private Group (Up to 3)",
    "image": "/packages/ellora-caves-aurangabad.png",
    "description": "Discover Ellora’s rock-cut Buddhist, Hindu and Jain caves, including the magnificent Kailasa Temple."
  },
  {
    "title": "Shirdi Sai Baba Tour",
    "location": "Aurangabad, Maharashtra",
    "duration": "1 Day",
    "category": "Heritage & Spiritual",
    "travelers": "Private Group (Up to 3)",
    "image": "/packages/shirdi-ajanta-ellora-3-day.png",
    "description": "Travel by private taxi from Aurangabad to Shirdi for Sai Baba darshan."
  },
  {
    "title": "Lonar Meteorite Crater Tour",
    "location": "Lonar, Maharashtra",
    "duration": "1 Day",
    "category": "Nature & Heritage",
    "travelers": "Nature Lovers & Photographers",
    "image": "https://upload.wikimedia.org/wikipedia/commons/0/05/Lonar_Lake_view.jpg",
    "description": "Take a day trip from Aurangabad to see Lonar Lake from the crater rim and visit the carved stone Daitya Sudan Temple."
  },
  {
    "title": "Aurangabad City Tour",
    "location": "Chhatrapati Sambhajinagar, Maharashtra",
    "duration": "1 Day",
    "category": "Sightseeing",
    "travelers": "Families & Private Groups",
    "image": "/Symmetrical White Marble Mausoleum Reflection.png",
    "description": "Discover Aurangabad Caves, Bibi Ka Maqbara, Soneri Mahal and Chhatrapati Shivaji Maharaj Museum."
  },
  {
    "title": "Jyotirlinga & Pilgrimage Taxi Service",
    "location": "Maharashtra, India",
    "duration": "Custom itinerary",
    "category": "Spiritual",
    "travelers": "Pilgrims & Families",
    "image": "/packages/ghrishneshwar-shani-shingnapur-shirdi-trimbakeshwar-bhimashankar-pune.png",
    "description": "Book a private taxi for Grishneshwar, Bhimashankar, Trimbakeshwar, Shirdi, Shani Shingnapur, Parli Vaijnath and Aundha Nagnath."
  },
  {
    "title": "Maharashtra 5 Jyotirlinga Pilgrimage Tour",
    "location": "Maharashtra, India",
    "duration": "3 Days / 2 Nights",
    "category": "Spiritual",
    "travelers": "Pilgrims & Families",
    "image": "/packages/ghrishneshwar-shani-shingnapur-shirdi-trimbakeshwar-bhimashankar-pune.png",
    "description": "Plan a three-day pilgrimage from Aurangabad to Grishneshwar, Trimbakeshwar, Bhimashankar, Aundha Nagnath and Parli Vaijnath. Ask us about pickup times and vehicle options."
  }
];
export function bookingUrl(tour: (typeof packages)[number]) {
  return whatsappLink(
    `Hi Global Horizons, I am interested in the ${tour.title} (${tour.duration}). Please share the itinerary and pricing.`
  );
}
