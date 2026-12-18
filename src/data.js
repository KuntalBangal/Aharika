export const BUSINESS = {
  name: "Aharika Caterers",
  tagline: "Good Food · Good Mood · Made With Care",
  whatsappDisplay: "9593601337",
  whatsappNumber: "919593601337",
  phoneDisplay: "7063419307",
  phoneNumber: "+917063419307",
  location: "Jashar, Kolaghat, Purba Medinipur",
};

export const WHATSAPP_URL = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
  "Hello Aharika Caterers, I would like a quote for my event."
)}`;

export const SERVICES = [
  "Skilled chefs for all events",
  "Coffee machine & phuchka stall",
  "Ice cream & live counters",
  "Complete catering & essentials",
];

export const MENUS = [
  {
    id: "classic-bengali",
    category: "Family programs",
    title: "Classic Bengali",
    items: [
      "Luchi & cholar dal",
      "Steamed rice & kosha chicken",
      "Chutney & papad",
      "Mishti doi",
    ],
  },
  {
    id: "party-buffet",
    category: "Birthdays & parties",
    title: "Party Buffet",
    items: [
      "Phuchka counter",
      "Veg fried rice & chilli chicken",
      "Paneer curry",
      "Ice cream",
    ],
  },
  {
    id: "wedding-feast",
    category: "Weddings & receptions",
    title: "Wedding Feast",
    items: [
      "Fish fry & kasundi",
      "Basanti pulao & mutton kosha",
      "Seasonal vegetable sides",
      "Rosogolla & mishti",
    ],
  },
];
