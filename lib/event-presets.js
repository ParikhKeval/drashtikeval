export const eventPresets = {
  all: ["sangeet", "carnival", "ganesh", "wedding", "reception"],
  "reception-only": ["reception"],
  "wedding-ganesh-reception": ["wedding", "ganesh", "reception"],
  "ganesh-reception": ["ganesh", "reception"],
};

export const invitationGroups = [
  {
    id: "reception-only",
    token: "0a1e95ecdcb94b32948e1f1fd4cfc45b",
    label: "Reception only",
    dateRangeEn: "January 29, 2027",
    dateRangeGu: "૨૯ જાન્યુઆરી ૨૦૨૭",
  },
  {
    id: "wedding-ganesh-reception",
    token: "769981ee84ca4da7bf4f02bf53918446",
    label: "Wedding, Ganesh Muhurat & Reception",
    dateRangeEn: "January 27–29, 2027",
    dateRangeGu: "૨૭ થી ૨૯ જાન્યુઆરી ૨૦૨૭",
  },
  {
    id: "ganesh-reception",
    token: "682ae53aaa094bfa85ef3e67820aff87",
    label: "Ganesh Muhurat & Reception",
    dateRangeEn: "January 27–29, 2027",
    dateRangeGu: "૨૭ થી ૨૯ જાન્યુઆરી ૨૦૨૭",
  },
  {
    id: "all",
    token: "fe45c3db076848ddb333d1517b541d27",
    label: "All events",
    dateRangeEn: "January 26–29, 2027",
    dateRangeGu: "૨૬ થી ૨૯ જાન્યુઆરી ૨૦૨૭",
  },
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
