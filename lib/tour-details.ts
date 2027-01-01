export const tourDetails = [
  {
    "slug": "ajanta-ellora-private-day-tour",
    "keyword": "Ajanta Ellora two day tour",
    "places": [
      "Ajanta Caves",
      "Ellora Caves"
    ],
    "days": [
      "Day 1: Ajanta Caves and return to Aurangabad.",
      "Day 2: Ellora Caves and return or agreed drop."
    ],
    "note": "Ajanta closes Monday and Ellora closes Tuesday. Day order may be adjusted.",
    "question": "Can the day order change?",
    "answer": "Yes, subject to opening days.",
    "related": "/ajanta-ellora-tour-from-aurangabad"
  },
  {
    "slug": "ajanta-caves-private-day-tour",
    "keyword": "Ajanta Caves private day tour",
    "places": [
      "Ajanta Caves",
      "Waghora valley viewpoints"
    ],
    "days": [
      "Day 1: Pickup in Aurangabad, travel to Ajanta, explore accessible caves and murals, then return."
    ],
    "note": "Ajanta closes Monday. Local shuttle arrangements and cave access should be checked before departure.",
    "question": "Is a guide included?",
    "answer": "Confirm guide arrangements in the written quote; do not assume guide fees are included.",
    "related": "/aurangabad-to-ajanta-caves-taxi"
  },
  {
    "slug": "ellora-caves-private-day-tour",
    "keyword": "Ellora Caves private day tour",
    "places": [
      "Ellora Caves",
      "Kailasa Temple"
    ],
    "days": [
      "Day 1: Pickup, visit Ellora Caves and return."
    ],
    "note": "Ellora closes Tuesday.",
    "question": "Is a guide included?",
    "answer": "Confirm guide arrangements in your quote.",
    "related": "/ajanta-ellora-tour-from-aurangabad"
  },
  {
    "slug": "shirdi-sai-baba-tour",
    "keyword": "Shirdi Sai Baba taxi tour",
    "places": [
      "Shirdi"
    ],
    "days": [
      "Day 1: Pickup, Shirdi darshan and agreed drop."
    ],
    "note": "Darshan and travel times vary.",
    "question": "Can the itinerary be rearranged?",
    "answer": "Yes, subject to availability and opening days.",
    "related": "/aurangabad-to-shirdi-taxi"
  },
  {
    "slug": "lonar-crater-lake-tour",
    "keyword": "Lonar Lake day tour from Aurangabad",
    "places": [
      "Lonar crater rim",
      "Daitya Sudan Temple"
    ],
    "days": [
      "Day 1: Pickup in Aurangabad, drive to Lonar, explore accessible crater viewpoints and Daitya Sudan Temple, then return."
    ],
    "note": "Trail access depends on weather and local restrictions. Wear suitable footwear.",
    "question": "Is trekking compulsory?",
    "answer": "No. Accessible viewpoints can be prioritized; confirm mobility requirements.",
    "related": "/tour-packages"
  },
  {
    "slug": "aurangabad-city-private-tour",
    "keyword": "Aurangabad city sightseeing private cab",
    "places": [
      "Aurangabad Caves",
      "Bibi Ka Maqbara",
      "Soneri Mahal",
      "Chhatrapati Shivaji Maharaj Museum"
    ],
    "days": [
      "Day 1: Visit the four listed attractions subject to opening hours."
    ],
    "note": "Confirm museum opening hours before departure.",
    "question": "Can families customize stops?",
    "answer": "Yes, discuss preferred stops and mobility needs before booking.",
    "related": "/aurangabad-city-sightseeing-tour"
  },
  {
    "slug": "jyotirlinga-pilgrimage-taxi-service",
    "keyword": "Jyotirlinga pilgrimage taxi service",
    "places": [
      "Grishneshwar",
      "Bhimashankar",
      "Trimbakeshwar",
      "Shirdi",
      "Shani Shingnapur",
      "Parli Vaijnath",
      "Aundha Nagnath"
    ],
    "days": [
      "Custom itinerary: Select temples, pickup and drop points and travel dates for a personalized quote."
    ],
    "note": "This is an indicative route; temple queues and long drives may require additional time.",
    "question": "Is darshan guaranteed?",
    "answer": "No. Temple access and waiting times depend on local conditions.",
    "related": "/grishneshwar-jyotirlinga-tour-package"
  },
  {
    "slug": "maharashtra-five-jyotirlinga-tour",
    "keyword": "Maharashtra five Jyotirlinga pilgrimage",
    "places": [
      "Grishneshwar",
      "Trimbakeshwar",
      "Bhimashankar",
      "Aundha Nagnath",
      "Parli Vaijnath"
    ],
    "days": [
      "Day 1: Grishneshwar and travel towards Trimbakeshwar. ",
      "Day 2: Trimbakeshwar and Bhimashankar, then onward travel. ",
      "Day 3: Aundha Nagnath and Parli Vaijnath only if feasible; agree an extended itinerary when needed."
    ],
    "note": "Five temples in three days is ambitious and may be impractical. Confirm a safe driving schedule and overnight stops before booking.",
    "question": "Can all five temples be covered in three days?",
    "answer": "It depends on road conditions and darshan queues; additional days may be necessary.",
    "related": "/grishneshwar-jyotirlinga-tour-package"
  }
];
export const tourPath = (index: number) => `/tour-packages/${tourDetails[index].slug}`;
