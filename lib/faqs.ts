export type Faq = { question: string; answer: string };

type Topic = {
  id: "caves" | "tours" | "transport" | "pickups" | "bookings";
  title: string;
  link: string;
  label: string;
  questions: Faq[];
};

function qa(question: string, answer: string): Faq {
  return { question, answer };
}

export const topics: Topic[] = [
  {
    id: "caves", title: "Ajanta & Ellora",
    link: "/ajanta-ellora-tour-from-aurangabad", label: "Compare one-day and two-day cave tours",
    questions: [
      qa("Can I visit Ajanta and Ellora in one day from Aurangabad?", "Yes, on a day when both sites are open, with an early start and a short list of caves. Choose two days if you want time for the paintings at Ajanta and the temples at Ellora."),
      qa("Which caves can I visit on Monday or Tuesday?", "Visit Ellora on Monday when Ajanta is closed. Visit Ajanta on Tuesday when Ellora is closed. Check the Archaeological Survey of India notices before travelling."),
      qa("What are the opening hours for the caves?", "The Archaeological Survey of India lists Ajanta from 9 am to 5 pm and Ellora from sunrise to sunset on opening days. Allow time for entry and the walk back to your pickup point."),
      qa("Which site should I choose for a half day?", "Ellora is closer to Aurangabad. Start with the Kailasa Temple and decide how many more caves to see based on your return time."),
      qa("Which caves are better for paintings?", "Choose Ajanta for Buddhist murals. If your main interest is stone carving and rock-cut architecture, plan more time at Ellora."),
      qa("Are cave tickets and a guide included in a taxi booking?", "Tickets and guide fees are separate unless your written quote includes them. Ask for the guide language and meeting point before confirming."),
      qa("Can I add Grishneshwar to an Ellora trip?", "Yes. Share your preferred darshan time so the driver can plan the temple stop around your cave visit. Leave room for queues."),
    ],
  },
  {
    id: "tours", title: "Local tours",
    link: "/tour-packages", label: "See all seven itineraries",
    questions: [
      qa("Are Aurangabad and Chhatrapati Sambhajinagar the same city?", "Yes. You may see either name on maps or travel reservations. Send the exact hotel address or station entrance for pickup."),
      qa("What can I see on an Aurangabad city tour?", "A city route can include Bibi Ka Maqbara, Panchakki and Aurangabad Caves. If you want to climb Daulatabad Fort, reserve a separate part of the day."),
      qa("Can I visit Lonar Lake on a day trip?", "Yes. The day trip from Aurangabad includes views from the crater rim and a visit to Daitya Sudan Temple. Tell us if you also want time for a walk."),
      qa("How do I combine Shirdi with Ajanta and Ellora?", "Our three-day, two-night package includes all three. Send your arrival date first so we can arrange the cave visits around weekly closures."),
      qa("Which temples are on the Maharashtra five Jyotirlinga tour?", "The three-day itinerary covers Grishneshwar, Trimbakeshwar, Bhimashankar, Aundha Nagnath and Parli Vaijnath. Ask for the daily driving plan before choosing this pace."),
      qa("Can I customize my tour package?", "Yes. Tell us which stops are essential, where you want to stay and how much walking suits your group. We can adjust the route before you book."),
    ],
  },
  {
    id: "transport", title: "Vehicles",
    link: "/transport#fleet", label: "Compare vehicles and group transport",
    questions: [
      qa("Do you provide transportation services?", "Global Horizons Tours & Travels arranges private taxis with drivers, local sightseeing, airport and railway transfers, and outstation travel from Aurangabad."),
      qa("Should I choose an Etios, Ertiga or Innova Crysta?", "An Etios sedan suits a couple travelling light. Compare the Ertiga and Crysta for a family. Ask how much luggage fits with all the seats you need in use."),
      qa("How do I request a Toyota Innova Crysta in Aurangabad?", "Choose Toyota Innova Crysta on the transport quote form and enter your pickup date and route. Ask for written confirmation of the model if it matters to you."),
      qa("Are transport services available for groups?", "Yes. Ask about a Tempo Traveller, Force Urbania, mini bus or full-size bus. Include the number of travellers, bags and boarding points."),
      qa("What should I check before booking a Tempo Traveller?", "Confirm the seating layout, luggage space and whether the vehicle can enter your pickup lane. For a wedding, share the venue gate and the time guests need to arrive."),
      qa("Can I bring a wheelchair or stroller?", "Send the folded dimensions and say whether anyone needs step-free access. Confirm storage and boarding arrangements before choosing a vehicle."),
    ],
  },
  {
    id: "pickups", title: "Pickups",
    link: "/aurangabad-airport-transfer", label: "Plan an airport or station transfer",
    questions: [
      qa("What details do you need for an airport pickup?", "Send the flight number, arrival date, local landing time, hotel address and luggage count. Confirm where to meet the driver after baggage collection."),
      qa("Can a tour start at the railway station?", "Yes. Share your train number, arrival time and preferred exit. Mention whether you need breakfast or a hotel stop before sightseeing."),
      qa("What if my flight or train is delayed?", "Send the updated arrival time as soon as you know it. Ask the team to confirm the revised pickup and any extra waiting charge."),
      qa("Can I finish a cave tour at the airport?", "Request an airport drop when planning the route. Work backwards from your required airport arrival time and agree on a latest departure from the caves."),
      qa("How do I arrange pickups for guests at different hotels?", "Send one list with hotel names, map pins and passenger counts for each stop. Ask for the pickup order before sharing times with guests."),
      qa("Can overseas visitors arrange a pickup before reaching India?", "Yes. Send your itinerary with dates and times in India and a WhatsApp number with its country code. Save your confirmed meeting point before departure."),
    ],
  },
  {
    id: "bookings", title: "Bookings",
    link: "/request-quote", label: "Request a travel quote",
    questions: [
      qa("How can I request a travel quote?", "Use the quote form or WhatsApp. Include your dates, pickup and drop points, sightseeing stops, group size and preferred vehicle."),
      qa("How much does a private taxi in Aurangabad cost?", "The fare depends on the vehicle, itinerary and time needed. Ask for a total for your route and check which tolls, parking fees, waiting time and driver allowances are included."),
      qa("Is the quote per person or for the whole vehicle?", "Check the unit shown in your quote. Ask for a vehicle total and a separate breakdown of any per-person costs such as entry tickets."),
      qa("How do I confirm my booking?", "Review the itinerary, vehicle and total with the team. Follow the payment instructions in your quotation and request written confirmation of the pickup arrangements."),
      qa("Can you help with international travel?", "Share your destination, dates and the arrangements you need. The team will confirm which services it can provide for that itinerary."),
      qa("Do you provide 24/7 travel assistance?", "For a late arrival or early departure, confirm the contact number and support hours for your booking before travel."),
      qa("What happens if I need to change my dates?", "Contact the team with your booking reference and new dates. Ask for updated availability and any applicable charges before changing your plans."),
    ],
  },
];

export const faqs = topics.flatMap(topic => topic.questions);
