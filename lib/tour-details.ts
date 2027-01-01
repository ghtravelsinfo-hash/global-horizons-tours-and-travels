export const tourDetails = [
  {
    "slug": "ajanta-ellora-private-day-tour",
    "keyword": "Ajanta Ellora private day tour",
    "places": [
      "Ajanta Caves",
      "Ellora Caves"
    ],
    "days": [
      "Day 1: Early pickup in Aurangabad, visit Ajanta and then Ellora if opening hours and travel time permit. Return to Aurangabad."
    ],
    "note": "Ajanta closes Monday and Ellora closes Tuesday. A combined day is rushed; two days are preferable for a thorough visit.",
    "question": "Can both caves be visited in one day?",
    "answer": "Only on compatible opening days with an early start and sufficient travel time; confirm feasibility before booking.",
    "related": "/ajanta-ellora-tour-from-aurangabad"
  },
  {
    "slug": "shirdi-grishneshwar-temple-tour",
    "keyword": "Shirdi Grishneshwar temple tour",
    "places": [
      "Grishneshwar",
      "Shirdi",
      "Shani Shingnapur",
      "Trimbakeshwar",
      "Bhimashankar"
    ],
    "days": [
      "Day 1: Grishneshwar and Shirdi. ",
      "Day 2: Shani Shingnapur and onward travel towards Nashik. ",
      "Day 3: Trimbakeshwar and Bhimashankar, subject to road and darshan conditions."
    ],
    "note": "This is an indicative route; temple queues and long drives may require additional time.",
    "question": "Is darshan guaranteed?",
    "answer": "No. Temple access and waiting times depend on local conditions.",
    "related": "/grishneshwar-jyotirlinga-tour-package"
  },
  {
    "slug": "shirdi-ajanta-ellora-tour",
    "keyword": "Shirdi Ajanta Ellora three day tour",
    "places": [
      "Ajanta Caves",
      "Ellora Caves",
      "Shirdi"
    ],
    "days": [
      "Day 1: Ajanta Caves. ",
      "Day 2: Ellora Caves and onward travel as agreed. ",
      "Day 3: Shirdi darshan and return or agreed drop."
    ],
    "note": "The day order must accommodate Monday and Tuesday cave closures.",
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
      "Bibi Ka Maqbara",
      "Panchakki",
      "Aurangabad Caves",
      "Daulatabad Fort",
      "Historic city gates"
    ],
    "days": [
      "Day 1: Visit Bibi Ka Maqbara and Panchakki, continue to Aurangabad Caves and Daulatabad Fort, then return to the agreed drop point."
    ],
    "note": "Fort climbing involves steps and uneven surfaces. Sightseeing order depends on opening hours.",
    "question": "Can families customize stops?",
    "answer": "Yes, discuss preferred stops and mobility needs before booking.",
    "related": "/aurangabad-city-sightseeing-tour"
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
