export const eventPresets = {
  all: ["sangeet", "carnival", "ganesh", "wedding", "reception"],
  "wedding-ganesh-sangeet": ["wedding", "ganesh", "sangeet"],
  "wedding-sangeet": ["wedding", "sangeet"],
  sangeet: ["sangeet"],
};

export const invitationGroups = [
  { id: "all", label: "All event cards" },
  { id: "wedding-ganesh-sangeet", label: "Wedding, Ganesh Muhurat & Sangeet" },
  { id: "wedding-sangeet", label: "Wedding & Sangeet" },
  { id: "sangeet", label: "Sangeet only" },
];

export const rsvpEventOptions = [
  {
    eventId: "sangeet",
    label: "Shaam Shaandar - Sangeet",
    reportLabel: "Sangeet",
  },
  {
    eventId: "carnival",
    label: "Phool, Fun and Festivities - Carnival",
    reportLabel: "Carnival",
  },
  {
    eventId: "ganesh",
    label: "Blessings & Beginnings - Grahshanti",
    reportLabel: "Ganesh Muhurat",
  },
  {
    eventId: "wedding",
    label: "The Sacred Knot - Wedding",
    reportLabel: "Wedding",
  },
  {
    eventId: "reception",
    label: "The Final Bow - Reception",
    reportLabel: "Reception",
  },
];
