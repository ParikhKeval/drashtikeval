export const eventPresets = {
  all: ["sangeet", "carnival", "ganesh", "wedding", "reception"],
  "wedding-ganesh-sangeet": ["wedding", "ganesh", "sangeet"],
  "wedding-sangeet": ["wedding", "sangeet"],
  sangeet: ["sangeet"],
};

export const invitationGroups = [
  { id: "all", token: "fe45c3db076848ddb333d1517b541d27", label: "All event cards" },
  {
    id: "wedding-ganesh-sangeet",
    token: "769981ee84ca4da7bf4f02bf53918446",
    label: "Wedding, Ganesh Muhurat & Sangeet",
  },
  {
    id: "wedding-sangeet",
    token: "682ae53aaa094bfa85ef3e67820aff87",
    label: "Wedding & Sangeet",
  },
  { id: "sangeet", token: "0a1e95ecdcb94b32948e1f1fd4cfc45b", label: "Sangeet only" },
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
    label: "Blessings & Beginnings - Ganesh Muhurat",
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
