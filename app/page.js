"use client";

import { useEffect, useRef, useState } from "react";
import ScratchCard from "./components/ScratchCard";
import { supabase } from "../lib/supabase";
import { eventPresets, invitationGroups, rsvpEventOptions } from "../lib/event-presets";

const content = {
  gu: {
    langLabel: "ગુજરાતી",
    towerTheme: "A Tale Written in Golden Light",
    towerCouple: "Drashti & Keval",
    shloka: "॥ श्री गणेशाय नमः ॥  ✦  ॥ श्रीनाथजी बावा प्रसन्नोस्तु ॥",
    themeSubhead: "A Tale Written in Golden Light",
    heroTitle: "ના શુભ લગ્ન પ્રસંગે આપને હાર્દિક આમંત્રણ છે",
    couple: "Drashti & Keval",
    vishnuShloka: "मङ्गलम् भगवान् विष्णुः, मङ्गलम् गरुडध्वजः ।\nमङ्गलम् पुण्डरीकाक्षः, मङ्गलाय तनो हरिः ॥",
    vishnuMeaning: "ભગવાન વિષ્ણુ મંગલમય છે, ગરુડધ્વજ મંગલમય છે, કમળનયન શ્રીહરિ મંગલમય છે — તે સૌનું સર્વદા કલ્યાણ કરે.",
    countdownLabel: "✨ કાઉન્ટડાઉન આરંભ ✨",
    daysLabel: "દિવસ (Days)",
    hoursLabel: "કલાક (Hours)",
    minsLabel: "મિનિટ (Mins)",
    secsLabel: "સેકન્ડ (Secs)",
    countdownSub: "૨૬ જાન્યુઆરી ૨૦૨૭ • શામ શાનદાર આરંભ",

    // Families
    famKicker: "Two families, one sacred promise",
    famTitle: "પરિવાર પરિચય ও સ્નેહ આશીર્વાદ",
    brideName: "Drashti",
    brideBadge: "THE BRIDE • કન્યા 👑",
    brideRel: "",
    brideParents: "અ.સૌ. પ્રાપ્‍તિ તથા ચિ. નિમિષ રજનિકાંત શાહની લાડકી દિકરી",
    brideParentsSub: "(Mrs. Prapti & Mr. Nimish Rajnikant Shah)",
    brideQuote: "“સદા સ્મિત વેરતી, સંસ્કારોથી શોભતી • પ્રભુની પવિત્ર કૃપા”",
    groomName: "Keval",
    groomBadge: "THE GROOM • વરરાજા 👑",
    groomRel: "",
    groomParents: "અ.સૌ. સ્મિતા તથા શ્રી કેતન બિપિનચંદ્ર પરીખના સુપુત્ર",
    groomParentsSub: "(Mrs. Smita & Mr. Ketan Bipinbhai Parikh)",
    groomQuote: "“ગંભીર, સ્નેહી અને કર્તવ્યનિષ્ઠ • સાચા પ્રેમનો સંકલ્પ”",
    equationTitle: "Two Souls, One Sacred Bond",
    equationDesc: "લગ્ન એ બે દિલના પવિત્ર બંધનનો પ્રસંગ છે જે સ્વર્ગમાં નક્કી થાય છે અને પૃથ્વી પર ઉજવાય છે.\nઆ પવિત્ર સુવર્ણ સંધિને આપના સાંનિધ્યથી સ્મરણીય બનાવવા અને\nઅક્ષત પુષ્પથી વધાવવા આપને પધારવા અમારું સ્નેહ ભર્યું આમંત્રણ છે.",
    equationTags: "૨૬ થી ૨૯ જાન્યુઆરી ૨૦૨૭ • અમદાવાદ",

    // Events
    eventsHeaderTitle: "માંગલિક પ્રસંગો",
    eventsHeaderSub: "Four Days of Enchanted Celebrations",
    cardsHint: "વધુ વિગતો માટે કાર્ડ ખોલો • Tap card to open",
    tapToOpenDetails: "View Details",
    viewMapBtn: "Google Maps પર જુઓ",
    tapReturn: "Flip to Artwork",

    day1: {
      badge: "DAY 1",
      title: "શામ શાનદાર",
      date: "તા. ૨૬ જાન્યુઆરી ૨૦૨૭, મંગળવાર",
      venueLabel: "શુભ સ્થળ",
      venueName: "સર્જક ફાર્મ (નીલકંઠ ફાર્મની અંદર), હાથીજણ સર્કલ, અમદાવાદ",
      mapUrl: "https://maps.google.com/?q=Sarjak+Farm+Hathijan+Circle+Ahmedabad",
      timeline: [
        { name: "પ્રસંગનો પ્રારંભ", time: "સાંજે ૬.૦૦ વાગ્યે", highlight: false },
        { name: "ભોજન સમારંભ", time: "રાત્રે ૮.૦૦ વાગ્યાથી", highlight: false },
      ],
      backTitle: "શામ શાનદાર",
      backDesc: "A night of swirling golden starlight, music, garba, and floating lanterns under the twilight sky.",
    },

    day2: {
      badge: "DAY 2",
      title: "બ્લેસિંગ્સ & બિગિનિંગ્સ",
      date: "૨૭ જાન્યુઆરી ૨૦૨૭, બુધવાર",
      venueLabel: "શુભ સ્થળ",
      venueName: "અમારા નિવાસસ્થાને: સરોવર લેન્ડમાર્ક, ગોરધનવાડી ચાર રસ્તા, કાંકરિયા",
      mapUrl: "https://maps.google.com/?q=Sarovar+Landmark+Gordhanwadi+Char+Rasta+Kankaria+Ahmedabad",
      timeline: [
        { name: "ગણેશ સ્થાપના", time: "બપોરે ૩.૪૫ કલાકે", highlight: true },
        { name: "મંડપ મુર્હૂત", time: "બપોરે ૪.૧૫ કલાકે", highlight: false },
        { name: "ગણેશ માટલી", time: "સાંજે ૪.૪૫ કલાકે", highlight: false },
        { name: "ભોજન સમારંભ", time: "સાંજે ૭.૦૦ કલાકે", highlight: true },
      ],
      backTitle: "બ્લેસિંગ્સ & બિગિનિંગ્સ",
      backDesc: "Auspicious beginnings blessed with golden turmeric glow, holy mantras, and heavenly lanterns.",
    },

    carnival: {
      badge: "DAY 2",
      title: "ફૂલ, ફન અને ફેસ્ટિવિટીઝ",
      date: "૨૭ જાન્યુઆરી ૨૦૨૭, બુધવાર",
      venueLabel: "શુભ સ્થળ",
      venueName: "પૃથ્વી હોટેલ લોન, મણિનગર, અમદાવાદ",
      mapUrl: "https://maps.google.com/?q=Prithvi+Hotel+Maninagar+Ahmedabad",
      timeline: [
        { name: "પ્રસંગનો પ્રારંભ", time: "સવારે ૯.૩૦ વાગ્યે", highlight: false },
        { name: "ભોજન સમારંભ", time: "સવારે ૧૧.૩૦ વાગ્યાથી", highlight: false },
      ],
      backTitle: "ફૂલ, ફન અને ફેસ્ટિવિટીઝ",
      backDesc: "A vibrant morning of playful games, music, stalls, and joyful family memories.",
    },

    day3: {
      badge: "DAY 3",
      title: "ધ સેક્રેડ નોટ",
      date: "૨૮ જાન્યુઆરી ૨૦૨૭, ગુરુવાર",
      venueLabel: "શુભ સ્થળ",
      venueName: "વિવા-૨ ફાર્મ, હાથીજણ સર્કલ, અમદાવાદ",
      mapUrl: "https://maps.google.com/?q=Viva+2+Party+Plot+Hathijan+Circle+Ahmedabad",
      timeline: [
        { name: "જાન આગમન", time: "બપોરે ૩.૦૦ કલાકે", highlight: false },
        { name: "હસ્તમેળાપ", time: "સાંજે ૬.૦૦ કલાકે", highlight: true },
        { name: "ભોજન સમારંભ", time: "સાંજે ૭.૦૦ કલાકે", highlight: false },
      ],
      backTitle: "ધ સેક્રેડ નોટ",
      backDesc: "Two souls united forever in a golden glow under a sky filled with thousands of floating lanterns.",
    },

    reception: {
      badge: "DAY 4",
      title: "ધ ફાઇનલ બો",
      date: "૨૯ જાન્યુઆરી ૨૦૨૭, શુક્રવાર",
      venueLabel: "શુભ સ્થળ",
      venueName: "શ્રીકુંજ મંડપમ, આંબાવાડી, અમદાવાદ",
      mapUrl: "https://maps.google.com/?q=Shreekunj+Mandapam+Shreyas+Tekra+Ambawadi+Ahmedabad",
      timeline: [
        { name: "પ્રસંગનો પ્રારંભ", time: "સાંજે ૭.૦૦ વાગ્યે", highlight: false },
        { name: "ભોજન સમારંભ", time: "સાંજે ૭.૩૦ વાગ્યાથી", highlight: false },
      ],
      backTitle: "ધ ફાઇનલ બો",
      backDesc: "An unforgettable evening of love, laughter, delicious food, and cherished memories as we celebrate the newlyweds.",
    },

    // Venues section
    locTitle: "શુભ સ્થળ",
    locSub: "Event Venues & Directions",
    loc1Name: "સર્જક ફાર્મ",
    loc1Event: "સંગીત",
    loc1Addr: "સર્જક ફાર્મ (નીલકંઠ ફાર્મની અંદર), હાથીજણ સર્કલ, અમદાવાદ",
    loc2Name: "અમારા નિવાસસ્થાને",
    loc2Event: "ગણેશ મુહૂર્ત",
    loc2Addr: "સરોવર લેન્ડમાર્ક, ગોરધનવાડી ચાર રસ્તા, કાંકરિયા, અમદાવાદ",
    locCarnivalName: "પૃથ્વી હોટેલ લોન",
    locCarnivalEvent: "કાર્નિવલ",
    locCarnivalAddr: "પૃથ્વી હોટેલ લોન, મણિનગર, અમદાવાદ",
    loc3Name: "વિવા-૨ ફાર્મ",
    loc3Event: "લગ્ન",
    loc3Addr: "વિવા-૨ ફાર્મ, હાથીજણ સર્કલ, અમદાવાદ",
    locReceptionName: "શ્રીકુંજ મંડપમ",
    locReceptionEvent: "રિસેપ્શન",
    locReceptionAddr: "શ્રીકુંજ મંડપમ, ઇન્દ્રપ્રસ્થ-૨ ની સામે, શ્રેયસ ટેકરા, આંબાવાડી, અમદાવાદ-૩૮૦૦૧૫",

    // Lantern widget
    lwTitle: "આકાશદીપ પ્રગટાવો • Release Your Golden Lantern",
    lwDesc: "વર-વધુના સુખી દાંપત્યજીવન માટે આપનો શુભકામના સંદેશ લખીને આકાશમાં દિવ્ય ફાનસ પ્રગટાવો.",
    lwPlaceholder: "તમારો હાર્દિક શુભેચ્છા સંદેશ અહીં લખો...",
    lwBtn: "✨ આકાશદીપ પ્રગટાવો • Release Lantern ✨",
    lwBtnSuccess: "✨ આકાશદીપ પ્રગટાવવામાં આવ્યો! ✨",
    lwCounterSuffix: "આકાશદીપ પ્રગટાવાયા છે (Lanterns Released)",

    // RSVP
    rsvpTitle: "R S V P",
    rsvpSub: "આપની ઉપસ્થિતિની પુષ્ટિ કરો • Confirm Your Presence",
    rsvpNameLabel: "આપનું પૂરું નામ (Full Name) *",
    rsvpNamePlaceholder: "દા.ત. શ્રી હિતેશભાઈ પટેલ",
    rsvpAttendLabel: "શું આપ ઉપસ્થિત રહેશો? (Will you attend?)",
    rsvpAttendYes: "હર્ષપૂર્વક પધારીશું (Joyfully Accept)",
    rsvpAttendNo: "દિલગીરીપૂર્વક (Decline)",
    rsvpGuestsLabel: "આવનાર સભ્યોની સંખ્યા (Number of Guests)",
    rsvpSubmit: "હાજરીનો જવાબ મોકલો • Submit RSVP",
    rsvpSubmitting: "સંદેશ મોકલી રહ્યા છીએ...",
    rsvpSuccessTitle: "હાર્દિક આભાર! Thank You!",
    rsvpSuccessDesc: "આપની હાજરીનો જવાબ નોંધાઈ ગયો છે. આપના આગમનની રાહ જોઈશું.",

    // Footer
    footShloka: "॥ कुर्यात् सदा मङ्गलम् ॥",
    footNames: "Drashti & Keval",
    footCopy: "૨૬ થી ૨૯ જાન્યુઆરી ૨૦૨૭ • અમદાવાદ, ગુજરાત",
    footTheme: "A Tale Written in Golden Light ✨",

    // Music
    musicPlaying: "Music Playing",
    musicPaused: "Music Paused",
    musicDefault: "Music",
  },

  en: {
    langLabel: "English",
    towerTheme: "A Tale Written in Golden Light",
    towerCouple: "Drashti & Keval",
    shloka: "॥ श्री गणेशाय नमः ॥  ✦  ॥ श्रीनाथजी बावा प्रसन्नोस्तु ॥",
    themeSubhead: "A Tale Written in Golden Light",
    heroTitle: "We cordially invite you to celebrate the wedding festivities of",
    couple: "Drashti & Keval",
    vishnuShloka: "मङ्गलम् भगवान् विष्णुः, मङ्गलम् गरुडध्वजः ।\nमङ्गलम् पुण्डरीकाक्षः, मङ्गलाय तनो हरिः ॥",
    vishnuMeaning: "Auspicious is Lord Vishnu, auspicious is the One with Garuda on His banner, auspicious is the Lotus-Eyed One — may Lord Hari bestow eternal grace and blessings upon all.",
    countdownLabel: "✨ THE AUSPICIOUS COUNTDOWN BEGINS ✨",
    daysLabel: "Days",
    hoursLabel: "Hours",
    minsLabel: "Mins",
    secsLabel: "Secs",
    countdownSub: "January 26, 2027 • Shaam Shaandar begins",

    // Families
    famKicker: "Two families, one sacred promise",
    famTitle: "Family Introduction & Loving Blessings",
    brideName: "Drashti",
    brideBadge: "THE BRIDE 👑",
    brideRel: "Daughter of",
    brideParents: "Mrs. Prapti & Mr. Nimish Rajnikant Shah",
    brideParentsSub: "(Mrs. Prapti & Mr. Nimish Rajnikant Shah)",
    brideQuote: "“Ever radiant with a joyful smile and grace • A blessed divine gift”",
    groomName: "Keval",
    groomBadge: "THE GROOM 👑",
    groomRel: "Son of",
    groomParents: "Mrs. Smita & Mr. Ketan Bipinbhai Parikh",
    groomParentsSub: "(Mrs. Smita & Mr. Ketan Bipinbhai Parikh)",
    groomQuote: "“Dignified, caring, and devoted • A promise of enduring love”",
    equationTitle: "Two Souls, One Sacred Bond",
    equationDesc: "Marriage is the sacred bond of two hearts, made in heaven and celebrated on earth.\nWe warmly invite you to grace this golden occasion with your presence\nand shower the couple with your blessings and flowers.",
    equationTags: "26 to 29 January 2027 • Ahmedabad",

    // Events
    eventsHeaderTitle: "Wedding Events Schedule",
    eventsHeaderSub: "Four Days of Enchanted Celebrations",
    cardsHint: "Tap the fairytale card to reveal ceremony details",
    tapToOpenDetails: "View Details",
    viewMapBtn: "View on Google Maps",
    tapReturn: "Flip to View Artwork",

    day1: {
      badge: "DAY 1",
      title: "Shaam Shaandar",
      date: "Tuesday, 26 January 2027",
      venueLabel: "Celebration Venue",
      venueName: "Sarjak Farm (inside Nilkanth Farm), Hathijan Circle, Ahmedabad",
      mapUrl: "https://maps.google.com/?q=Sarjak+Farm+Hathijan+Circle+Ahmedabad",
      timeline: [
        { name: "Event Commences", time: "6:00 PM", highlight: false },
        { name: "Dinner", time: "8:00 PM onwards", highlight: false },
      ],
      backTitle: "Shaam Shaandar",
      backDesc: "A night of swirling golden starlight, music, garba, and floating lanterns under the twilight sky.",
    },

    day2: {
      badge: "DAY 2",
      title: "Blessings & Beginnings",
      date: "Wednesday, 27 January 2027",
      venueLabel: "Auspicious Venue",
      venueName: "At Our Residence: Sarovar Landmark, Gordhanwadi Cross Road, Kankaria",
      mapUrl: "https://maps.google.com/?q=Sarovar+Landmark+Gordhanwadi+Char+Rasta+Kankaria+Ahmedabad",
      timeline: [
        { name: "Ganesh Sthapana", time: "3:45 PM", highlight: true },
        { name: "Mandap Muhurat", time: "4:15 PM", highlight: false },
        { name: "Ganesh Matli", time: "4:45 PM", highlight: false },
        { name: "Dinner", time: "7:00 PM", highlight: true },
      ],
      backTitle: "Blessings & Beginnings",
      backDesc: "Auspicious beginnings blessed with golden turmeric glow, holy mantras, and heavenly lanterns.",
    },

    carnival: {
      badge: "DAY 2",
      title: "Phool, Fun and Festivities",
      date: "Wednesday, 27 January 2027",
      venueLabel: "Celebration Venue",
      venueName: "Prithvi Hotel Lawn, Maninagar, Ahmedabad",
      mapUrl: "https://maps.google.com/?q=Prithvi+Hotel+Maninagar+Ahmedabad",
      timeline: [
        { name: "Event Commences", time: "9:30 AM", highlight: false },
        { name: "Lunch", time: "11:30 AM onwards", highlight: false },
      ],
      backTitle: "Phool, Fun and Festivities",
      backDesc: "A vibrant morning of playful games, music, stalls, and joyful family memories.",
    },

    day3: {
      badge: "DAY 3",
      title: "The Sacred Knot",
      date: "Thursday, 28 January 2027",
      venueLabel: "Auspicious Venue",
      venueName: "Viva-2 Farm, Hathijan Circle, Ahmedabad",
      mapUrl: "https://maps.google.com/?q=Viva+2+Party+Plot+Hathijan+Circle+Ahmedabad",
      timeline: [
        { name: "Jaan Aagaman (Baraat)", time: "3:00 PM", highlight: false },
        { name: "Hastamelap (Sacred Knot)", time: "6:00 PM", highlight: true },
        { name: "Dinner", time: "7:00 PM", highlight: false },
      ],
      backTitle: "The Sacred Knot",
      backDesc: "Two souls united forever in a golden glow under a sky filled with thousands of floating lanterns.",
    },

    reception: {
      badge: "DAY 4",
      title: "The Final Bow",
      date: "Friday, 29 January 2027",
      venueLabel: "Reception Venue",
      venueName: "Shreekunj Mandapam, Ambawadi, Ahmedabad",
      mapUrl: "https://maps.google.com/?q=Shreekunj+Mandapam+Shreyas+Tekra+Ambawadi+Ahmedabad",
      timeline: [
        { name: "Event Commences", time: "7:00 PM", highlight: false },
        { name: "Dinner", time: "7:30 PM onwards", highlight: false },
      ],
      backTitle: "The Final Bow",
      backDesc: "An unforgettable evening of love, laughter, delicious food, and cherished memories as we celebrate the newlyweds.",
    },

    // Venues section
    locTitle: "Event Venues & Directions",
    locSub: "Easy Google Maps Navigation for all celebrations",
    loc1Name: "Sarjak Farm",
    loc1Event: "Sangeet",
    loc1Addr: "Sarjak Farm (inside Nilkanth Farm), Hathijan Circle, Ahmedabad",
    loc2Name: "At Our Residence",
    loc2Event: "Ganesh Muhurat",
    loc2Addr: "Sarovar Landmark, Gordhanwadi Cross Road, Kankaria, Ahmedabad",
    locCarnivalName: "Prithvi Hotel Lawn",
    locCarnivalEvent: "Carnival",
    locCarnivalAddr: "Prithvi Hotel Lawn, Maninagar, Ahmedabad",
    loc3Name: "Viva-2 Farm",
    loc3Event: "Wedding",
    loc3Addr: "Viva-2 Farm, Hathijan Circle, Ahmedabad",
    locReceptionName: "Shreekunj Mandapam",
    locReceptionEvent: "Reception",
    locReceptionAddr: "Shreekunj Mandapam, Opp. Indraprastha-2, Shreyas Tekra, Ambawadi, Ahmedabad-380015",

    // Lantern widget
    lwTitle: "Release Your Golden Lantern",
    lwDesc: "Type your warm wish and launch an illuminated golden lantern into the starry twilight sky for Drashti & Keval.",
    lwPlaceholder: "Write your heartfelt wish for the couple...",
    lwBtn: "✨ Release Golden Lantern ✨",
    lwBtnSuccess: "✨ Lantern Released into the Sky! ✨",
    lwCounterSuffix: "Golden Lanterns Released",

    // RSVP
    rsvpTitle: "R S V P",
    rsvpSub: "Confirm Your Presence",
    rsvpNameLabel: "Your Full Name *",
    rsvpNamePlaceholder: "e.g. Mr. Nimish Shah",
    rsvpAttendLabel: "Will you attend?",
    rsvpAttendYes: "Joyfully Accept",
    rsvpAttendNo: "Regretfully Decline",
    rsvpGuestsLabel: "Number of Guests",
    rsvpSubmit: "Submit RSVP",
    rsvpSubmitting: "Submitting RSVP...",
    rsvpSuccessTitle: "Thank You! Heartfelt Gratitude!",
    rsvpSuccessDesc: "Your RSVP has been recorded. We look forward to celebrating together!",

    // Footer
    footShloka: "॥ कुर्यात् सदा मङ्गलम् ॥",
    footNames: "Drashti & Keval",
    footCopy: "26 to 29 January 2027 • Ahmedabad, Gujarat",
    footTheme: "A Tale Written in Golden Light ✨",

    // Music
    musicPlaying: "Music Playing",
    musicPaused: "Music Paused",
    musicDefault: "Music",
  },
};

export default function Home() {
  const [lang, setLang] = useState("en");
  const [assetsReady, setAssetsReady] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const [isOpened, setIsOpened] = useState(false);
  const [showEnvelopeModal, setShowEnvelopeModal] = useState(true);
  const [isZooming, setIsZooming] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasScrolledToEvents, setHasScrolledToEvents] = useState(false);
  const [countdown, setCountdown] = useState({
    days: "00",
    hours: "00",
    mins: "00",
    secs: "00",
  });
  const [guestCountsByEvent, setGuestCountsByEvent] = useState(() =>
    Object.fromEntries(rsvpEventOptions.map(({ eventId }) => [eventId, 1]))
  );
  const [invitedGuestName, setInvitedGuestName] = useState("");
  const [rsvpName, setRsvpName] = useState("");
  const [rsvpSubmitting, setRsvpSubmitting] = useState(false);
  const [rsvpError, setRsvpError] = useState("");
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [eventGroup, setEventGroup] = useState(null);
  const [lanternCount, setLanternCount] = useState(142);
  const [lanternWish, setLanternWish] = useState("");
  const [lanternReleasedFeedback, setLanternReleasedFeedback] = useState(false);
  const [showLanternBurst, setShowLanternBurst] = useState(false);
  const lanternBurstFiredRef = useRef(false);
  const [flippedCards, setFlippedCards] = useState({
    day1: false,
    day2: false,
    carnival: false,
    day3: false,
    reception: false,
  });

  const skyCanvasRef = useRef(null);
  const confettiCanvasRef = useRef(null);
  const audioRef = useRef(null);
  const synthGenRef = useRef(null);
  const eventsSectionRef = useRef(null);
  const lanternsRef = useRef([]);
  const sparklesRef = useRef([]);

  const t = content[lang];

  // Convert number to Gujarati numerals
  const toGujaratiNum = (n) => {
    const gujDigits = ["૦", "૧", "૨", "૩", "૪", "૫", "૬", "૭", "૮", "૯"];
    return String(n)
      .split("")
      .map((d) => gujDigits[+d] || d)
      .join("");
  };

  // Web Audio API Synthesized Disney Harp Glissando / Chime
  const playPascalChime = () => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const freqs = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98, 2093.0];
      freqs.forEach((f, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, audioCtx.currentTime + idx * 0.045);
        gain.gain.setValueAtTime(0.0001, audioCtx.currentTime + idx * 0.045);
        gain.gain.exponentialRampToValueAtTime(0.24, audioCtx.currentTime + idx * 0.045 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + idx * 0.045 + 0.55);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(audioCtx.currentTime + idx * 0.045);
        osc.stop(audioCtx.currentTime + idx * 0.045 + 0.6);
      });
    } catch (err) {
      // Audio context might require user interaction first
    }
  };

  // Generative Fairytale Chimes Synthesizer Fallback
  const createFairytaleSynth = () => {
    let ac;
    let master;
    let interval;
    let step = 0;
    const notes = [62, 65, 69, 72, 74, 77, 81];
    const freq = (m) => 440 * Math.pow(2, (m - 69) / 12);

    const playNote = (midi, time, dur, gain) => {
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = "sine";
      osc.frequency.value = freq(midi);
      g.gain.setValueAtTime(0, time);
      g.gain.linearRampToValueAtTime(gain, time + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
      osc.connect(g);
      g.connect(master);
      osc.start(time);
      osc.stop(time + dur + 0.1);
    };

    return {
      start() {
        ac = ac || new (window.AudioContext || window.webkitAudioContext)();
        ac.resume();
        master = ac.createGain();
        master.gain.value = 0.25;
        master.connect(ac.destination);
        const tick = () => {
          const now = ac.currentTime;
          const n = notes[Math.floor(Math.random() * notes.length)];
          playNote(n, now, 2.5, 0.22);
          if (step % 3 === 0) playNote(notes[0] - 12, now, 4.0, 0.28);
          step++;
        };
        tick();
        interval = setInterval(tick, 900);
      },
      stop() {
        if (interval) clearInterval(interval);
        if (master) master.disconnect();
      },
    };
  };

  const playMusic = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio("/assets/wedding_music.mp3");
      audioRef.current.loop = true;
      audioRef.current.volume = 0.55;
    }
    audioRef.current
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch(() => {
        if (!synthGenRef.current) {
          synthGenRef.current = createFairytaleSynth();
        }
        synthGenRef.current.start();
        setIsPlaying(true);
      });
  };

  const pauseMusic = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (synthGenRef.current) {
      synthGenRef.current.stop();
    }
    setIsPlaying(false);
  };

  const toggleMusic = () => {
    if (isPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  };

  // Confetti Celebration
  const celebrateOpen = () => {
    const c = confettiCanvasRef.current;
    if (!c) return;
    const x = c.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = window.innerWidth * dpr;
    c.height = window.innerHeight * dpr;
    x.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cols = ["#F8C96A", "#D9AD62", "#B69ACD", "#E5D5F0", "#FFF1CC", "#E9BFCB"];
    const ps = Array.from({ length: 90 }, () => ({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      vx: (Math.random() - 0.5) * 14,
      vy: (Math.random() - 0.7) * 14,
      r: Math.random() * 6.28,
      vr: (Math.random() - 0.5) * 0.25,
      w: 6 + Math.random() * 6,
      h: 4 + Math.random() * 5,
      c: cols[Math.floor(Math.random() * cols.length)],
    }));

    const t0 = performance.now();
    const frame = (t) => {
      x.clearRect(0, 0, window.innerWidth, window.innerHeight);
      let alive = 0;
      ps.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.35;
        p.r += p.vr;
        if (p.y < window.innerHeight + 20) alive++;
        x.save();
        x.translate(p.x, p.y);
        x.rotate(p.r);
        x.fillStyle = p.c;
        x.globalAlpha = 0.9;
        x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        x.restore();
      });
      if (alive && t - t0 < 4500) {
        requestAnimationFrame(frame);
      } else {
        x.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    };
    requestAnimationFrame(frame);
  };

  // Trigger rising golden sky lanterns celebration when envelope opens
  const triggerLanternBurst = () => {
    if (lanternBurstFiredRef.current) return;
    lanternBurstFiredRef.current = true;
    setShowLanternBurst(true);
    setTimeout(() => {
      setShowLanternBurst(false);
    }, 4000);
  };

  // Preload critical envelope backdrop & lantern WebP images for instant smooth animations
  useEffect(() => {
    if (typeof window === "undefined") return;
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      setAssetsReady(true);
      setTimeout(() => setShowLoader(false), 550);
    };

    const isMobile = window.matchMedia("(max-width: 768px), (orientation: portrait)").matches;
    const criticalUrls = [
      isMobile
        ? "/assets/royal_twilight_palace_backdrop.webp"
        : "/assets/royal_twilight_palace_backdrop_landscape.webp",
      "/assets/tangled_lantern.webp",
    ];

    let loaded = 0;
    const onLoad = () => {
      loaded++;
      if (loaded >= criticalUrls.length) finish();
    };

    criticalUrls.forEach((src) => {
      const img = new Image();
      img.onload = onLoad;
      img.onerror = onLoad;
      img.src = src;
    });

    // Safety fallback so slow connections never get stuck on loader
    const safety = setTimeout(finish, 2600);
    return () => clearTimeout(safety);
  }, []);

  // Lock page scrolling while the envelope modal is displayed & always start at top (hero section)
  useEffect(() => {
    if (typeof window === "undefined") return;
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    const html = document.documentElement;
    const body = document.body;

    if (showEnvelopeModal) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      html.classList.add("envelope-locked");
      body.classList.add("envelope-locked");
    } else {
      html.classList.remove("envelope-locked");
      body.classList.remove("envelope-locked");
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }

    return () => {
      html.classList.remove("envelope-locked");
      body.classList.remove("envelope-locked");
    };
  }, [showEnvelopeModal]);

  // Direct Opening Controller (soft bottom-to-top reveal synced 1:1 with rising lanterns)
  const openFullInvitationDirect = () => {
    if (isOpened) return;
    setIsOpened(true);
    document.body.classList.add("invitation-open");
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    triggerLanternBurst();
    celebrateOpen();
    playMusic();
    setTimeout(() => {
      setShowEnvelopeModal(false);
    }, 3700);
  };

  // Trigger Envelope Opening (Clicking anywhere on envelope or seal)
  const triggerTowerZoom = () => {
    if (isZooming || isOpened) return;
    setIsZooming(true);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    triggerLanternBurst();
    playPascalChime();
    playMusic();

    // Open in exact lockstep with the rising wave of lanterns
    setTimeout(() => {
      openFullInvitationDirect();
    }, 120);
  };

  // Spawn lantern helper
  const spawnLanternAt = (x, y) => {
    if (!skyCanvasRef.current) return;
    lanternsRef.current.push({
      x,
      y,
      isInteractive: true,
      depth: Math.random() * 0.3 + 0.8,
      baseSize: 42 * (Math.random() * 0.3 + 0.8),
      speedY: -(Math.random() * 2.2 + 2.4),
      swaySpeed: Math.random() * 0.015 + 0.008,
      swayAmp: 0.6,
      angle: Math.random() * Math.PI * 2,
      flickerSpeed: Math.random() * 0.07 + 0.03,
      flickerAngle: Math.random() * Math.PI * 2,
      opacity: 0.9,
      sparkleTimer: 0,
      alive: true,
    });
    for (let i = 0; i < 8; i++) {
      sparklesRef.current.push({
        x: x + (Math.random() - 0.5) * 8,
        y: y,
        vx: (Math.random() - 0.5) * 0.6,
        vy: Math.random() * 0.8 + 0.4,
        life: 1.0,
        decay: Math.random() * 0.03 + 0.02,
        size: Math.random() * 2 + 1,
      });
    }
  };

  // Interactive Release Lantern button
  const handleReleaseLantern = async () => {
    setLanternCount((prev) => prev + 1);
    const startX = window.innerWidth / 2 + (Math.random() - 0.5) * 120;
    spawnLanternAt(startX, window.innerHeight * 0.85);
    setTimeout(() => spawnLanternAt(startX - 50, window.innerHeight * 0.88), 250);
    setTimeout(() => spawnLanternAt(startX + 50, window.innerHeight * 0.88), 450);

    const wishToSave =
      lanternWish.trim() || (lang === "gu" ? "શુભેચ્છા આકાશદીપ ✨" : "Golden Lantern Blessing ✨");
    const authorName = invitedGuestName || rsvpName.trim() || "";

    setLanternWish("");
    setLanternReleasedFeedback(true);
    setTimeout(() => {
      setLanternReleasedFeedback(false);
    }, 2800);

    try {
      await supabase.from("lantern_wishes").insert([
        {
          wish_text: wishToSave,
          guest_name: authorName,
        },
      ]);
    } catch (err) {
      console.error("Failed to save lantern wish:", err);
    }
  };

  // Flip Card toggle
  const toggleFlip = (cardKey) => {
    // Immediately clear tease animation so the card turns smoothly every time without interruption
    setHasScrolledToEvents(false);
    setFlippedCards((prev) => ({
      ...prev,
      [cardKey]: !prev[cardKey],
    }));
  };

  const [rsvpAttending, setRsvpAttending] = useState("yes");
  const [selectedEvents, setSelectedEvents] = useState(
    rsvpEventOptions.map(({ label }) => label)
  );
  const visibleEventIds = eventGroup ? eventPresets[eventGroup] || [] : [];
  const isEventVisible = (eventId) => visibleEventIds.includes(eventId);
  const isSangeetOnly = eventGroup === "sangeet";
  const sangeetDateLabel = lang === "gu" ? "૨૬ જાન્યુઆરી" : "26th of January";
  const isTwoOrThreeEventWeddingPreset =
    eventGroup === "wedding-ganesh-sangeet" || eventGroup === "wedding-sangeet";
  const weddingPresetDayCount = isTwoOrThreeEventWeddingPreset ? visibleEventIds.length : null;
  const weddingPresetDayWord =
    weddingPresetDayCount === 3
      ? (lang === "gu" ? "ત્રણ" : "Three")
      : (lang === "gu" ? "બે" : "Two");
  const weddingPresetDateRange =
    lang === "gu" ? "૨૬ – ૨૮ જાન્યુઆરી ૨૦૨૭" : "Jan 26 – 28, 2027";
  const weddingPresetEquationTags =
    lang === "gu" ? "૨૬ થી ૨૮ જાન્યુઆરી ૨૦૨૭ • Ahmedabad" : "26 to 28 January 2027 • Ahmedabad";
  const weddingPresetEventsHeaderSub =
    lang === "gu"
      ? weddingPresetDayCount === 3
        ? "ત્રણ દિવસના મનોહર લગ્ન પ્રસંગો"
        : "બે દિવસના મનોહર લગ્ન પ્રસંગો"
      : `${weddingPresetDayWord} Days of Enchanted Celebrations`;
  const weddingPresetFootCopy =
    lang === "gu"
      ? "૨૬ થી ૨૮ જાન્યુઆરી ૨૦૨૭ • Ahmedabad, Gujarat"
      : "26 to 28 January 2027 • Ahmedabad, Gujarat";
  const weddingPresetBadge =
    weddingPresetDayCount === 2 ? "DAY 2" : "DAY 3";

  useEffect(() => {
    const requestedToken = new URLSearchParams(window.location.search).get("invite");
    const requestedGroup = invitationGroups.find(({ token }) => token === requestedToken)?.id;
    if (!requestedGroup) return;

    setEventGroup(requestedGroup);
    setSelectedEvents(
      rsvpEventOptions
        .filter(({ eventId }) => eventPresets[requestedGroup].includes(eventId))
        .map(({ label }) => label)
    );
  }, []);

  const toggleRsvpEvent = (eventName) => {
    setSelectedEvents((prev) =>
      prev.includes(eventName) ? prev.filter((e) => e !== eventName) : [...prev, eventName]
    );
  };

  const adjustEventGuestCount = (eventId, adjustment) => {
    setGuestCountsByEvent((prev) => ({
      ...prev,
      [eventId]: Math.min(10, Math.max(1, (prev[eventId] || 1) + adjustment)),
    }));
  };

  // RSVP submit
  const handleRsvpSubmit = async (e) => {
    e.preventDefault();
    setRsvpError("");
    const nameInput = e.target.elements.guestName;
    const cleanName = rsvpName.trim() || (nameInput ? nameInput.value.trim() : "");
    if (!cleanName) {
      if (nameInput) nameInput.focus();
      return;
    }

    const attendingVal = rsvpAttending === "no" ? "no" : "yes";
    const eventsSummary =
      attendingVal === "yes" && selectedEvents.length > 0
        ? `[Events: ${selectedEvents.join(", ")}]`
        : "";
    const eventGuestCounts =
      attendingVal === "yes"
        ? Object.fromEntries(
            rsvpEventOptions
              .filter(({ label }) => selectedEvents.includes(label))
              .map(({ eventId }) => [eventId, guestCountsByEvent[eventId] || 1])
          )
        : {};
    const guestsCount = Math.max(0, ...Object.values(eventGuestCounts));

    setRsvpSubmitting(true);
    try {
      const { error } = await supabase.from("rsvps").insert([
        {
          guest_name: cleanName,
          attending: attendingVal,
          guests_count: guestsCount,
          event_guest_counts: eventGuestCounts,
          blessing_message: eventsSummary,
        },
      ]);

      if (error) throw error;

      celebrateOpen();
      setRsvpSubmitted(true);
    } catch (err) {
      console.error("RSVP error:", err);
      setRsvpError(
        lang === "gu"
          ? "સંદેશ મોકલવામાં ભૂલ આવી. કૃપા કરીને ફરી પ્રયાસ કરો."
          : "Could not submit RSVP. Please try again."
      );
    } finally {
      setRsvpSubmitting(false);
    }
  };

  // Load personalized ?guest= & ?lang= URL params + live lantern count from Supabase
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const guestParam = params.get("guest");
      const langParam = params.get("lang");
      if (guestParam && guestParam.trim()) {
        const cleanGuest = guestParam.trim();
        setInvitedGuestName(cleanGuest);
        setRsvpName(cleanGuest);
      }
      if (langParam === "gu" || langParam === "en") {
        setLang(langParam);
      }
    }

    supabase
      .from("lantern_wishes")
      .select("*", { count: "exact", head: true })
      .then(({ count, error }) => {
        if (!error && typeof count === "number") {
          setLanternCount(142 + count);
        }
      });
  }, []);

  // Effect: Sky Canvas (Stars & Tangled Lanterns), Scroll Peek Observer and Countdown
  useEffect(() => {
    const canvas = skyCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Scroll Observer for Cards 3D Peek Animation
    let eventsObserver = null;
    const eventsEl = eventsSectionRef.current || document.getElementById("events");
    if (eventsEl && typeof IntersectionObserver !== "undefined") {
      eventsObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setHasScrolledToEvents(true);
              eventsObserver.unobserve(entry.target);
              // Cleanly clear peek tease after it completes once (2.2s) so flips are always clean transitions
              setTimeout(() => {
                setHasScrolledToEvents(false);
              }, 2200);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
      );
      eventsObserver.observe(eventsEl);
    }

    // Check URL param or hash for instant open
    const rawParams = window.location.search
      ? window.location.search
      : window.location.hash.startsWith("#?")
        ? window.location.hash.substring(2)
        : "";
    const params = new URLSearchParams(rawParams);
    const hash = (window.location.hash || "").toLowerCase();
    if (params.has("open") || hash.includes("open")) {
      setIsOpened(true);
      setShowEnvelopeModal(false);
      document.body.classList.add("invitation-open");
    }

    // Stars
    const isMobile = window.innerWidth < 768;
    const STAR_COUNT = isMobile ? 50 : 120;
    const stars = [];
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.8 + 0.2,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        angle: Math.random() * Math.PI * 2,
      });
    }

    // Tangled Lantern Image
    const lanternImg = new Image();
    lanternImg.src = "/assets/tangled_lantern.webp";

    // Initialize initial background lanterns (strictly placed on side margins when invitation open)
    const LANTERN_COUNT = isMobile ? 3 : 5;
    const initialLanterns = [];
    for (let i = 0; i < LANTERN_COUNT; i++) {
      const side = Math.random() < 0.5 ? "left" : "right";
      let startX;
      if (width >= 992) {
        const cardLeft = Math.max(width * 0.08, (width - 1240) / 2);
        startX =
          side === "left"
            ? Math.random() * Math.max(20, cardLeft - 30) + 15
            : width - cardLeft + 25 + Math.random() * Math.max(20, width - (width - cardLeft + 25) - 15);
      } else {
        startX = side === "left" ? Math.random() * (width * 0.08) + 4 : width * 0.92 + Math.random() * (width * 0.07);
      }
      initialLanterns.push({
        x: startX,
        y: height * (0.15 + (i / LANTERN_COUNT) * 0.8),
        isInteractive: false,
        depth: Math.random() * 0.4 + 0.4,
        baseSize: (Math.random() * 12 + 18) * (Math.random() * 0.4 + 0.4),
        speedY: -(Math.random() * 0.35 + 0.25),
        swaySpeed: Math.random() * 0.015 + 0.008,
        swayAmp: Math.random() * 0.5 + 0.2,
        angle: Math.random() * Math.PI * 2,
        flickerSpeed: Math.random() * 0.07 + 0.03,
        flickerAngle: Math.random() * Math.PI * 2,
        opacity: 0.6,
        sparkleTimer: 0,
        alive: true,
      });
    }
    lanternsRef.current = initialLanterns;

    // Animation loop
    let animId;
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw Stars
      ctx.save();
      for (const star of stars) {
        star.angle += star.twinkleSpeed;
        const alpha = star.alpha * (0.65 + Math.sin(star.angle) * 0.35);
        ctx.fillStyle = "rgba(255, 245, 230, " + alpha + ")";
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Draw & Update Lanterns
      const currentLanterns = lanternsRef.current;
      for (let i = currentLanterns.length - 1; i >= 0; i--) {
        const l = currentLanterns[i];
        l.y += l.speedY;
        l.angle += l.swaySpeed;
        l.x += Math.sin(l.angle) * l.swayAmp;
        l.flickerAngle += l.flickerSpeed;

        l.sparkleTimer++;
        if (l.sparkleTimer % 6 === 0 && Math.random() > 0.5) {
          sparklesRef.current.push({
            x: l.x,
            y: l.y + l.baseSize * 0.8,
            vx: (Math.random() - 0.5) * 0.6,
            vy: Math.random() * 0.8 + 0.4,
            life: 1.0,
            decay: Math.random() * 0.03 + 0.02,
            size: Math.random() * 2 + 1,
          });
        }

        if (l.y < -60) {
          if (l.isInteractive) {
            currentLanterns.splice(i, 1);
            continue;
          } else {
            // Reset position strictly on side lanes so it never overlaps invitation text
            const side = Math.random() < 0.5 ? "left" : "right";
            if (width >= 992) {
              const cardLeft = Math.max(width * 0.08, (width - 1240) / 2);
              l.x =
                side === "left"
                  ? Math.random() * Math.max(20, cardLeft - 30) + 15
                  : width - cardLeft + 25 + Math.random() * Math.max(20, width - (width - cardLeft + 25) - 15);
            } else {
              l.x = side === "left" ? Math.random() * (width * 0.08) + 4 : width * 0.92 + Math.random() * (width * 0.07);
            }
            l.y = height + Math.random() * 80;
          }
        }

        // Draw Lantern
        const flicker = 0.88 + Math.sin(l.flickerAngle) * 0.12;
        const h = l.baseSize * 1.35;
        const w = h * 0.85;

        ctx.save();
        ctx.translate(l.x, l.y);

        const glowRadius = Math.max(w, h) * 1.15;
        const glowGrad = ctx.createRadialGradient(0, 0, w * 0.15, 0, 0, glowRadius * flicker);
        glowGrad.addColorStop(0, "rgba(255, 235, 170, " + 0.45 * l.opacity * flicker + ")");
        glowGrad.addColorStop(0.45, "rgba(248, 201, 106, " + 0.25 * l.opacity * flicker + ")");
        glowGrad.addColorStop(1, "rgba(182, 154, 205, 0)");
        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(0, 0, glowRadius * flicker, 0, Math.PI * 2);
        ctx.fill();

        if (lanternImg.complete && lanternImg.naturalWidth > 0) {
          ctx.globalAlpha = Math.min(1.0, l.opacity * flicker);
          ctx.shadowColor = "rgba(248, 201, 106, " + 0.75 * flicker + ")";
          ctx.shadowBlur = 14 * l.depth;
          ctx.drawImage(lanternImg, -w / 2, -h / 2, w, h);
        } else {
          // Fallback
          const lanternGrad = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
          lanternGrad.addColorStop(0, "#FFECA6");
          lanternGrad.addColorStop(0.35, "#F8C96A");
          lanternGrad.addColorStop(0.85, "#D99836");
          lanternGrad.addColorStop(1, "#A96820");

          ctx.fillStyle = lanternGrad;
          ctx.globalAlpha = l.opacity;
          ctx.beginPath();
          ctx.roundRect(-w / 2, -h / 2, w, h, [w * 0.35, w * 0.35, w * 0.25, w * 0.25]);
          ctx.fill();
        }

        ctx.restore();
      }

      // Draw & Update Sparkles
      const currentSparkles = sparklesRef.current;
      for (let i = currentSparkles.length - 1; i >= 0; i--) {
        const s = currentSparkles[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life -= s.decay;
        if (s.life <= 0) {
          currentSparkles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = s.life;
        ctx.fillStyle = "#FFF2B2";
        ctx.shadowColor = "#F8C96A";
        ctx.shadowBlur = 4;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(animate);
    };
    animate();

    // Global click listener to launch gentle lantern when background clicked
    const handleGlobalClick = (e) => {
      if (e.target.closest("button, input, textarea, a, .flip-card")) return;
      spawnLanternAt(e.clientX, e.clientY);
    };
    window.addEventListener("click", handleGlobalClick);

    // Countdown Timer (Jan 26, 2027 18:30 IST)
    const TARGET_DATE = new Date("2027-01-26T18:30:00+05:30").getTime();
    const updateCountdown = () => {
      const now = Date.now();
      const diff = Math.max(0, TARGET_DATE - now);

      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);

      setCountdown({
        days: String(d).padStart(2, "0"),
        hours: String(h).padStart(2, "0"),
        mins: String(m).padStart(2, "0"),
        secs: String(s).padStart(2, "0"),
      });
    };
    const cdInterval = setInterval(updateCountdown, 1000);
    updateCountdown();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("click", handleGlobalClick);
      if (eventsObserver) eventsObserver.disconnect();
      cancelAnimationFrame(animId);
      clearInterval(cdInterval);
      if (synthGenRef.current) synthGenRef.current.stop();
      if (audioRef.current) audioRef.current.pause();
    };
  }, []);

  // Scroll Parallax for Hero Palace & Clean On-Scroll Reveal (.rv -> .in)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const heroEl = document.getElementById("hero");
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (heroEl) {
            const totalScrollable = Math.max(1, heroEl.offsetHeight - window.innerHeight);
            const rawY = Math.max(0, window.scrollY || 0);
            const progress = Math.min(1, rawY / totalScrollable);

            // Phase 1a (0 -> 0.14): Hold full opacity briefly & begin gentle descent
            const textMove = Math.min(1, Math.max(0, (progress - 0.05) / 0.45));
            // Phase 1b (0.16 -> 0.52): Gradually decrease opacity as text slips behind the palace
            const textFade = Math.min(1, Math.max(0, (progress - 0.16) / 0.36));
            // Phase 2 & 3 (0.45 -> 1.0): Palace stays visible, then smoothly zooms & parallaxes
            const palaceProgress = Math.min(1, Math.max(0, (progress - 0.45) / 0.55));
            const cueOpacity = Math.max(0, 0.9 - progress * 5);

            heroEl.style.setProperty("--text-move", textMove.toFixed(4));
            heroEl.style.setProperty("--text-fade", textFade.toFixed(4));
            heroEl.style.setProperty("--palace-progress", palaceProgress.toFixed(4));
            heroEl.style.setProperty("--cue-opacity", cueOpacity.toFixed(4));
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // IntersectionObserver for smooth section reveals
    const revealEls = document.querySelectorAll(".rv");
    let rvObserver = null;
    if (typeof IntersectionObserver !== "undefined") {
      rvObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              rvObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
      );
      revealEls.forEach((el) => rvObserver.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("in"));
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rvObserver) rvObserver.disconnect();
    };
  }, [isOpened]);

  return (
    <>
      {/* Background Animated Canvas (Stars, Particles & Floating Golden Lanterns) */}
      <canvas id="skyCanvas" ref={skyCanvasRef} aria-hidden="true"></canvas>
      <canvas id="confetti" ref={confettiCanvasRef} aria-hidden="true"></canvas>

      {/* ROYAL PRELOADER (fades out once critical WebP assets are ready) */}
      {showLoader && (
        <div
          className={`royal-loader ${assetsReady ? "is-done" : ""}`}
          role="status"
          aria-live="polite"
          aria-label="Loading wedding invitation"
        >
          <div className="royal-loader-inner">
            <img src="/assets/tangled_lantern.webp" alt="" className="royal-loader-lantern" />
            <div className="royal-loader-names">Drashti &amp; Keval</div>
            <div className="royal-loader-bar">
              <span className="royal-loader-bar-fill" />
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
           GLOBAL FLOATING LANGUAGE SWITCHER (Always accessible across the site)
           ===================================================================== */}
      <aside className="lang-pill-fixed" aria-label="Language Selector">
        <button
          type="button"
          className={`lang-pill-btn ${lang === "gu" ? "active" : ""}`}
          onClick={() => setLang("gu")}
          aria-pressed={lang === "gu"}
        >
          ગુજરાતી
        </button>
        <button
          type="button"
          className={`lang-pill-btn ${lang === "en" ? "active" : ""}`}
          onClick={() => setLang("en")}
          aria-pressed={lang === "en"}
        >
          English
        </button>
      </aside>

      <div className="brand-logo-fixed" aria-hidden="true">
        <img src="/assets/drashti-keval-logo.png" alt="" />
      </div>

      {/* =====================================================================
           1. RESPONSIVE ROYAL ENVELOPE ENTRANCE (Smooth Fade-out on Open)
           ===================================================================== */}
      {showEnvelopeModal && (
        <div
          className={`entrance-modal ${isOpened ? "opened" : ""}`}
          id="entranceModal"
          role="dialog"
          aria-label="Royal Wedding Envelope Entrance"
        >
          {/* VERTICAL POCKET-FOLD ENVELOPE */}
          <div
            className={`envelope-scene-wrap ${isZooming ? "opening" : ""}`}
            id="towerSceneWrap"
            role="button"
            tabIndex={0}
            onClick={() => triggerTowerZoom()}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") triggerTowerZoom();
            }}
            aria-label="Tap the seal to open wedding invitation"
          >
            {invitedGuestName && (
              <div
                style={{
                  display: "inline-block",
                  background: "rgba(255, 253, 249, 0.9)",
                  border: "1px solid rgba(184, 135, 58, 0.5)",
                  borderRadius: "25px",
                  padding: "5px 16px",
                  marginBottom: "10px",
                  fontFamily: lang === "gu" ? "var(--font-guj)" : "var(--font-sans)",
                  fontWeight: 600,
                  fontSize: "0.88rem",
                  color: "#49335F",
                }}
              >
                {lang === "gu"
                  ? `🙏 આદરણીય ${invitedGuestName}, આપનું હાર્દિક સ્વાગત છે!`
                  : `✨ Warmest Welcome, ${invitedGuestName}! ✨`}
              </div>
            )}

            <div className="env-tap-top">
              {lang === "gu" ? "નિમંત્રણ ખોલવા સીલ પર ટચ કરો" : "tap the seal to open"}
            </div>

            <div className="royal-envelope">
              {/* Inner Cream Card + Tangled Royal Plum Arch */}
              <div className="env-letter-card">
                <div className="env-arch-inner">
                  <div className="env-arch-kicker">
                    {lang === "gu" ? (
                      <>
                        શુભ લગ્ન
                        <br />
                        નિમંત્રણ
                      </>
                    ) : (
                      <>
                        YOU ARE INVITED TO THE
                        <br />
                        WEDDING OF
                      </>
                    )}
                  </div>
                  <div className="env-arch-names">
                    Drashti &amp;
                    <br />
                    Keval
                  </div>
                </div>
              </div>

              {/* V-Folded Royal Plum Pocket */}
              <div className="env-front-pocket" />

              {/* Crisp Diagonal Gold Fold Seam Lines */}
              <div className="env-fold-lines" aria-hidden="true">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                  <line x1="0" y1="28" x2="100" y2="100" stroke="rgba(248, 201, 106, 0.25)" strokeWidth="0.4" />
                  <line x1="100" y1="28" x2="0" y2="100" stroke="rgba(248, 201, 106, 0.25)" strokeWidth="0.4" />
                </svg>
              </div>

              {/* Lower Pocket Text */}
              <div className="env-pocket-footer">
                <div className="env-pocket-sub">
                  {lang === "gu" ? "અમારો સંગાથ • સદા માટે" : "OUR FOREVER BEGINS"}
                </div>
                <div className="env-pocket-script">together</div>
              </div>

              {/* Sculpted Rose-Gold Wax Seal with the floral monogram */}
              <div className="env-wax-seal" aria-hidden="true">
                <svg viewBox="0 0 100 100">
                  <defs>
                    <radialGradient id="waxGrad" cx="35%" cy="30%" r="70%">
                      <stop offset="0%" stopColor="#F4B6C2" />
                      <stop offset="55%" stopColor="#D67C8E" />
                      <stop offset="100%" stopColor="#A64B5E" />
                    </radialGradient>
                  </defs>
                  <path
                    d="M50,4 C60,4 66,9 75,11 C84,13 88,21 93,29 C98,37 95,46 96,55 C97,64 91,72 86,80 C81,88 71,91 62,94 C53,97 44,94 35,93 C26,92 18,86 12,78 C6,70 7,60 5,50 C3,40 8,30 14,22 C20,14 29,11 38,7 C43,5 47,4 50,4 Z"
                    fill="url(#waxGrad)"
                    stroke="#FDE2E7"
                    strokeWidth="1.5"
                  />
                  <circle cx="50" cy="50" r="33" fill="none" stroke="rgba(255,244,246,0.45)" strokeWidth="1.4" />
                </svg>
                <img src="/assets/drashti-keval-logo.png" alt="" className="env-wax-logo" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* RISING GOLDEN LANTERNS BURST (plays when envelope opens) */}
      {showLanternBurst && (
        <div className="envelope-lantern-burst" aria-hidden="true">
          {[
            // Rising wave tuned to the envelope reveal
            { left: "-2%", size: 54, delay: "0.06s", dur: "3.5s", dx1: "14px", dx2: "-18px", dx3: "22px", rot: "5deg", op: 0.92, blur: "0px" },
            { left: "3%", size: 32, delay: "0.28s", dur: "3.8s", dx1: "-10px", dx2: "16px", dx3: "-8px", rot: "-4deg", op: 0.72, blur: "1px" },
            { left: "7%", size: 78, delay: "0s", dur: "3.3s", dx1: "22px", dx2: "-12px", dx3: "28px", rot: "6deg", op: 1, blur: "0px" },
            { left: "10%", size: 42, delay: "0.38s", dur: "3.6s", dx1: "-18px", dx2: "12px", dx3: "-20px", rot: "-5deg", op: 0.8, blur: "0.6px" },
            { left: "14%", size: 28, delay: "0.14s", dur: "3.9s", dx1: "12px", dx2: "-14px", dx3: "10px", rot: "3deg", op: 0.62, blur: "1.2px" },
            { left: "17%", size: 62, delay: "0.10s", dur: "3.4s", dx1: "-24px", dx2: "20px", dx3: "-16px", rot: "-6deg", op: 0.95, blur: "0px" },
            { left: "21%", size: 90, delay: "0.22s", dur: "3.2s", dx1: "18px", dx2: "-26px", dx3: "20px", rot: "4deg", op: 1, blur: "0px" },
            { left: "25%", size: 36, delay: "0.48s", dur: "3.7s", dx1: "-12px", dx2: "18px", dx3: "-14px", rot: "-3deg", op: 0.74, blur: "0.8px" },
            { left: "28%", size: 50, delay: "0.04s", dur: "3.5s", dx1: "26px", dx2: "-18px", dx3: "14px", rot: "5deg", op: 0.88, blur: "0px" },
            { left: "32%", size: 70, delay: "0.32s", dur: "3.3s", dx1: "-20px", dx2: "24px", dx3: "-12px", rot: "-4deg", op: 0.96, blur: "0px" },
            { left: "35%", size: 26, delay: "0.56s", dur: "3.9s", dx1: "10px", dx2: "-12px", dx3: "16px", rot: "3deg", op: 0.58, blur: "1.3px" },
            { left: "38%", size: 58, delay: "0.18s", dur: "3.4s", dx1: "-16px", dx2: "28px", dx3: "-22px", rot: "-5deg", op: 0.94, blur: "0px" },
            { left: "41%", size: 84, delay: "0.02s", dur: "3.2s", dx1: "24px", dx2: "-20px", dx3: "16px", rot: "6deg", op: 1, blur: "0px" },
            { left: "45%", size: 40, delay: "0.42s", dur: "3.6s", dx1: "-22px", dx2: "14px", dx3: "-18px", rot: "-4deg", op: 0.78, blur: "0.7px" },
            { left: "48%", size: 66, delay: "0.08s", dur: "3.4s", dx1: "18px", dx2: "-24px", dx3: "26px", rot: "4deg", op: 0.96, blur: "0px" },
            { left: "51%", size: 30, delay: "0.60s", dur: "3.8s", dx1: "-14px", dx2: "12px", dx3: "-10px", rot: "-3deg", op: 0.65, blur: "1.1px" },
            { left: "54%", size: 94, delay: "0.12s", dur: "3.1s", dx1: "-28px", dx2: "18px", dx3: "-24px", rot: "-6deg", op: 1, blur: "0px" },
            { left: "57%", size: 46, delay: "0.34s", dur: "3.6s", dx1: "20px", dx2: "-16px", dx3: "22px", rot: "5deg", op: 0.86, blur: "0px" },
            { left: "60%", size: 34, delay: "0.24s", dur: "3.7s", dx1: "-16px", dx2: "20px", dx3: "-12px", rot: "-4deg", op: 0.72, blur: "0.9px" },
            { left: "63%", size: 74, delay: "0.04s", dur: "3.3s", dx1: "24px", dx2: "-22px", dx3: "18px", rot: "5deg", op: 0.98, blur: "0px" },
            { left: "67%", size: 52, delay: "0.50s", dur: "3.5s", dx1: "-18px", dx2: "24px", dx3: "-20px", rot: "-5deg", op: 0.9, blur: "0px" },
            { left: "70%", size: 28, delay: "0.20s", dur: "3.9s", dx1: "12px", dx2: "-14px", dx3: "12px", rot: "3deg", op: 0.6, blur: "1.2px" },
            { left: "73%", size: 82, delay: "0.09s", dur: "3.2s", dx1: "-22px", dx2: "16px", dx3: "-26px", rot: "-4deg", op: 1, blur: "0px" },
            { left: "76%", size: 44, delay: "0.40s", dur: "3.6s", dx1: "18px", dx2: "-20px", dx3: "14px", rot: "4deg", op: 0.82, blur: "0.5px" },
            { left: "80%", size: 60, delay: "0.16s", dur: "3.4s", dx1: "-24px", dx2: "18px", dx3: "-16px", rot: "-6deg", op: 0.94, blur: "0px" },
            { left: "83%", size: 36, delay: "0.52s", dur: "3.7s", dx1: "14px", dx2: "-18px", dx3: "20px", rot: "3deg", op: 0.72, blur: "0.9px" },
            { left: "86%", size: 88, delay: "0.06s", dur: "3.2s", dx1: "26px", dx2: "-14px", dx3: "22px", rot: "5deg", op: 1, blur: "0px" },
            { left: "90%", size: 48, delay: "0.30s", dur: "3.5s", dx1: "-20px", dx2: "22px", dx3: "-18px", rot: "-4deg", op: 0.88, blur: "0px" },
            { left: "93%", size: 32, delay: "0.44s", dur: "3.8s", dx1: "12px", dx2: "-16px", dx3: "10px", rot: "4deg", op: 0.68, blur: "1px" },
            { left: "96%", size: 68, delay: "0.12s", dur: "3.3s", dx1: "-22px", dx2: "14px", dx3: "-20px", rot: "-5deg", op: 0.96, blur: "0px" },
            { left: "101%", size: 50, delay: "0.22s", dur: "3.5s", dx1: "-24px", dx2: "-8px", dx3: "-30px", rot: "-3deg", op: 0.86, blur: "0px" },
            { left: "19%", size: 40, delay: "0.62s", dur: "3.7s", dx1: "16px", dx2: "-20px", dx3: "18px", rot: "4deg", op: 0.76, blur: "0.6px" },
            { left: "43%", size: 56, delay: "0.58s", dur: "3.5s", dx1: "-18px", dx2: "22px", dx3: "-14px", rot: "-5deg", op: 0.9, blur: "0px" },
            { left: "65%", size: 62, delay: "0.64s", dur: "3.4s", dx1: "20px", dx2: "-18px", dx3: "24px", rot: "4deg", op: 0.92, blur: "0px" },
            { left: "88%", size: 42, delay: "0.60s", dur: "3.6s", dx1: "-16px", dx2: "18px", dx3: "-12px", rot: "-3deg", op: 0.8, blur: "0.5px" },
            { left: "6%", size: 46, delay: "0.36s", dur: "3.6s", dx1: "22px", dx2: "-16px", dx3: "18px", rot: "5deg", op: 0.84, blur: "0px" },
          ].map((l, idx) => (
            <img
              key={idx}
              src="/assets/tangled_lantern.webp"
              alt=""
              className="burst-lantern"
              style={{
                left: l.left,
                width: `${l.size}px`,
                animationDelay: `${Number.parseFloat(l.delay) * 0.65}s`,
                animationDuration: `${Number.parseFloat(l.dur) * 0.8}s`,
                "--dx1": l.dx1,
                "--dx2": l.dx2,
                "--dx3": l.dx3,
                "--rot": l.rot,
                "--target-op": l.op,
                filter: `blur(${l.blur}) drop-shadow(0 0 ${Math.round(l.size * 0.38)}px rgba(248, 201, 106, 0.82)) drop-shadow(0 0 ${Math.round(l.size * 0.72)}px rgba(255, 198, 92, 0.42))`,
              }}
            />
          ))}
        </div>
      )}

      {/* =====================================================================
           FULL INVITATION PAGE SCROLL
           ===================================================================== */}
      <main className="page" id="page">

        {/* SECTION 1: ROYAL INVITATION, BLESSINGS & SCRATCH TO REVEAL */}
        <section className="invite-details-section" id="invitation">
          <div className="invite-royal-frame rv in">
            {/* Personalized Welcome Banner if opened via WhatsApp invite link */}
            {invitedGuestName && (
              <div
                style={{
                  display: "inline-block",
                  background: "linear-gradient(135deg, rgba(248, 201, 106, 0.22), rgba(73, 51, 95, 0.1))",
                  border: "1.5px solid var(--gold-champagne)",
                  borderRadius: "25px",
                  padding: "6px 20px",
                  marginBottom: "14px",
                  fontFamily: lang === "gu" ? "var(--font-guj)" : "var(--font-sans)",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  color: "var(--royal-plum)",
                  boxShadow: "0 4px 14px rgba(73, 51, 95, 0.1)",
                }}
              >
                {lang === "gu"
                  ? `🙏 આદરણીય ${invitedGuestName}, આપનું હાર્દિક સ્વાગત છે!`
                  : `✨ Warmest Welcome, ${invitedGuestName}! ✨`}
              </div>
            )}

            <div className="inv-top-shloka">
              <div>॥ श्री गणेशाय नमः ॥</div>
              <div>॥ श्रीनाथजी बावा प्रसन्नोस्तु ॥</div>
            </div>
            <div className="sun-ornament">
              <i></i>
              <svg className="sun-icon" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="5" />
                <path
                  d="M12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <i></i>
            </div>

            <div className="inv-theme-script">{t.themeSubhead}</div>
            {lang === "en" && <h2 className="inv-festivities-title">{t.heroTitle}</h2>}

            <div className="inv-couple-block rv d1 in">
              <div className="inv-person-parents" style={{ marginBottom: "6px" }}>
                {t.brideRel ? `${t.brideRel} ${t.brideParents}` : t.brideParents}
              </div>
              <div className="inv-person-name">{t.brideName}</div>

              <div className="inv-amp">&amp;</div>

              <div className="inv-person-parents" style={{ marginBottom: "6px" }}>
                {t.groomRel ? `${t.groomRel} ${t.groomParents}` : t.groomParents}
              </div>
              <div className="inv-person-name">{t.groomName}</div>
            </div>

            {lang === "gu" && <h2 className="inv-festivities-title">{t.heroTitle}</h2>}

            <div className="inv-blessing-box rv d2 in">
              <div className="inv-vishnu-shloka">
                {t.vishnuShloka}
              </div>
              <p className="inv-prose">{t.vishnuMeaning}</p>
            </div>

            {eventGroup !== null && !isSangeetOnly && (
              <>
                {/* Scratch-to-Reveal Wedding Date inside Opening Card */}
                <div className="rv d3 in hero-scratch-wrap" style={{ marginTop: "22px" }}>
                  <ScratchCard lang={lang}>
                    <div className="cd-wrap date-reveal-card">
                      <div className="cd-label">
                        {lang === "gu" ? "લગ્નની તારીખ" : "WEDDING DATE"}
                      </div>
                      <div className="date-reveal-main">
                        {lang === "gu" ? "૨૮ જાન્યુઆરી ૨૦૨૭" : "28 January 2027"}
                      </div>
                      <div className="date-reveal-day">
                        {lang === "gu"
                          ? "ગુરુવાર • પોષ સુદ ૭, સંવત ૨૦૮૩"
                          : "Thursday • Posh Sud 7, Samvat 2083"}
                      </div>
                      <div className="date-reveal-meta">
                        {lang === "gu"
                           ? `${weddingPresetDateRange} • અમદાવાદ, ગુજરાત`
                           : `${weddingPresetDayWord} Days of Celebrations: ${weddingPresetDateRange} • Ahmedabad`}
                      </div>
                    </div>
                  </ScratchCard>
                </div>
              </>
            )}
          </div>
        </section>

        {/* SACRED TRADITIONAL PROMISE BANNER (Two Souls, One Sacred Bond) */}
        <section className="sacred-bond-section" style={{ paddingTop: "14px", paddingBottom: "14px" }}>
          <div className="couple-equation-card rv d1">
            <div className="eq-symbol">🪷</div>
            <div className="eq-text-wrap">
              <div className="eq-title">{t.equationTitle}</div>
              <div className="eq-desc">{t.equationDesc}</div>
              <div className="eq-tags">
                {isSangeetOnly
                  ? `${sangeetDateLabel} • ${lang === "gu" ? "અમદાવાદ" : "Ahmedabad"}`
                    : isTwoOrThreeEventWeddingPreset
                      ? weddingPresetEquationTags
                      : t.equationTags}
              </div>
            </div>
            <div className="eq-symbol">⚜️</div>
          </div>
        </section>

        {/* =====================================================================
             THREE INDIVIDUALLY DESIGNED EVENT SECTIONS
             - Initially showing Fairytale Artwork
             - Turns on touch to reveal details
             - Map link placed at bottom of card
             - 3D peek tease animation on scroll into view
             ===================================================================== */}
        <section className="events-section" id="events" ref={eventsSectionRef}>
          <div className="events-header rv">
            <div className="sun-ornament">
              <i></i>
              <svg className="sun-icon" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="5" />
                <path d="M12 1v3M12 20v3M1 12h3M20 12h3" stroke="currentColor" strokeWidth="2" />
              </svg>
              <i></i>
            </div>
            <h3 className="events-main-title">{t.eventsHeaderTitle}</h3>
            <p className="events-main-sub">
              {isSangeetOnly
                ? lang === "gu"
                  ? "લગ્નની પૂર્વ સંધ્યાએ યોજેલ સંગીતમય સાંજ"
                  : "A Night of Music, Garba & Celebration"
                : isTwoOrThreeEventWeddingPreset
                  ? weddingPresetEventsHeaderSub
                  : t.eventsHeaderSub}
            </p>
            <div className="events-interactive-hint">
              <span>{t.cardsHint}</span>
            </div>
          </div>

          {!eventGroup && (
            <p className="invite-required-message" role="alert">
              This invitation link is missing or invalid. Please open the link sent to you or ask the host for a new one.
            </p>
          )}

          <div className="event-card-container">
            {/* DAY 1: SANGEET SANDHYA */}
            <article
              className={`flip-card day1-card rv d1 in ${flippedCards.day1 ? "flipped" : ""} ${hasScrolledToEvents ? "peek-tease-1" : ""}`}
              style={{ display: isEventVisible("sangeet") ? undefined : "none" }}
              tabIndex={0}
              role="button"
              onClick={() => toggleFlip("day1")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleFlip("day1");
                }
              }}
              aria-label={`${t.day1.title}. Tap to turn over.`}
            >
              <div className="flip-card-inner">
                {/* FRONT FACE: Fairytale Artwork Cover (Initially visible) */}
                <div
                  className="event-face artwork-face"
                  style={{ backgroundImage: "url('/assets/card_day1_sangeet.webp')" }}
                >
                  <div className="artwork-top-bar">
                    {!isSangeetOnly && (
                      <span className="ev-day-pill day1-badge">
                        <img src="/assets/tangled_lantern.webp" className="pill-lantern-icon" alt="" />
                        {t.day1.badge}
                      </span>
                    )}
                    <span className="artwork-date-pill">
                      {isSangeetOnly ? sangeetDateLabel : t.day1.date}
                    </span>
                  </div>

                  <div className="artwork-center-caption">
                    <h4 className="artwork-title">{t.day1.backTitle}</h4>
                    <p className="artwork-desc">{t.day1.backDesc}</p>
                  </div>

                  <div className="artwork-bottom-bar">
                    <div className="artwork-tap-pill">
                      <span>{t.tapToOpenDetails}</span>
                      <span className="tap-turn-arrow">↻</span>
                    </div>
                  </div>
                </div>

                {/* BACK FACE: Ceremony & Event Details (Revealed on tap) */}
                <div className="event-face details-face">
                  <div className="ev-header-wrap">
                    {!isSangeetOnly && (
                      <span className="ev-day-pill day1-badge">
                        <img src="/assets/tangled_lantern.webp" className="pill-lantern-icon" alt="" />
                        {t.day1.badge}
                      </span>
                    )}
                    <h4 className="ev-title">{t.day1.title}</h4>
                    <div className="ev-date-line">
                      {isSangeetOnly ? sangeetDateLabel : t.day1.date}
                    </div>
                  </div>

                  <div className="ev-venue-box">
                    <div className="ev-venue-label">{t.day1.venueLabel}</div>
                    <div className="ev-venue-name">{t.day1.venueName}</div>
                  </div>

                  {/* Timeline */}
                  <div className="ev-timeline">
                    {t.day1.timeline.map((item, idx) => (
                      <div className="ev-timeline-item" key={idx}>
                        <span className={`ev-item-name ${item.highlight ? "highlight" : ""}`}>{item.name}</span>
                        <span className="ev-item-time">{item.time}</span>
                      </div>
                    ))}
                  </div>

                  {/* Bottom Actions: Google Maps Button at bottom of card */}
                  <div className="ev-card-bottom-actions">
                    <a
                      href={t.day1.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-card-map-bottom"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <svg viewBox="0 0 24 24" className="loc-pin-svg" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                        <circle cx="12" cy="9" r="2.5" />
                      </svg>
                      <span>{t.viewMapBtn}</span>
                      <span className="ev-venue-arrow">↗</span>
                    </a>
                    <div className="ev-flip-prompt">
                      <span>↻ {t.tapReturn}</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* CARD 2: PHOOL, FUN AND FESTIVITIES - CARNIVAL */}
            <article
              className={`flip-card carnival-card rv d2 in ${flippedCards.carnival ? "flipped" : ""} ${hasScrolledToEvents ? "peek-tease-2" : ""}`}
              style={{ display: isEventVisible("carnival") ? undefined : "none" }}
              tabIndex={0}
              role="button"
              onClick={() => toggleFlip("carnival")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleFlip("carnival");
                }
              }}
              aria-label={`${t.carnival.title}. Tap to turn over.`}
            >
              <div className="flip-card-inner">
                {/* FRONT FACE: Fairytale Artwork Cover */}
                <div
                  className="event-face artwork-face"
                  style={{ backgroundImage: "url('/assets/card_day2_carnival.webp')" }}
                >
                  <div className="artwork-top-bar">
                    <span className="ev-day-pill carnival-badge">
                      <img src="/assets/tangled_lantern.webp" className="pill-lantern-icon" alt="" />
                      {t.carnival.badge}
                    </span>
                    <span className="artwork-date-pill">{t.carnival.date}</span>
                  </div>

                  <div className="artwork-center-caption">
                    <h4 className="artwork-title">{t.carnival.backTitle}</h4>
                    <p className="artwork-desc">{t.carnival.backDesc}</p>
                  </div>

                  <div className="artwork-bottom-bar">
                    <div className="artwork-tap-pill">
                      <span>{t.tapToOpenDetails}</span>
                      <span className="tap-turn-arrow">↻</span>
                    </div>
                  </div>
                </div>

                {/* BACK FACE: Carnival Details */}
                <div className="event-face details-face">
                  <div className="ev-header-wrap">
                    <span className="ev-day-pill carnival-badge">
                      <img src="/assets/tangled_lantern.webp" className="pill-lantern-icon" alt="" />
                      {t.carnival.badge}
                    </span>
                    <h4 className="ev-title">{t.carnival.title}</h4>
                    <div className="ev-date-line">{t.carnival.date}</div>
                  </div>

                  <div className="ev-venue-box">
                    <div className="ev-venue-label">{t.carnival.venueLabel}</div>
                    <div className="ev-venue-name">{t.carnival.venueName}</div>
                  </div>

                  <div className="ev-timeline">
                    {t.carnival.timeline.map((item, idx) => (
                      <div className="ev-timeline-item" key={idx}>
                        <span className={`ev-item-name ${item.highlight ? "highlight" : ""}`}>{item.name}</span>
                        <span className="ev-item-time">{item.time}</span>
                      </div>
                    ))}
                  </div>

                  <div className="ev-card-bottom-actions">
                    <a
                      href={t.carnival.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-card-map-bottom"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <svg viewBox="0 0 24 24" className="loc-pin-svg" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                        <circle cx="12" cy="9" r="2.5" />
                      </svg>
                      <span>{t.viewMapBtn}</span>
                      <span className="ev-venue-arrow">↗</span>
                    </a>
                    <div className="ev-flip-prompt">
                      <span>↻ {t.tapReturn}</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* CARD 3: BLESSINGS & BEGINNINGS - GRAHSHANTI */}
            <article
              className={`flip-card day2-card rv d1 in ${flippedCards.day2 ? "flipped" : ""} ${hasScrolledToEvents ? "peek-tease-2" : ""}`}
              style={{ display: isEventVisible("ganesh") ? undefined : "none" }}
              tabIndex={0}
              role="button"
              onClick={() => toggleFlip("day2")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleFlip("day2");
                }
              }}
              aria-label={`${t.day2.title}. Tap to turn over.`}
            >
              <div className="flip-card-inner">
                {/* FRONT FACE: Fairytale Artwork Cover (Initially visible) */}
                <div
                  className="event-face artwork-face"
                  style={{ backgroundImage: "url('/assets/card_day2_haldi.webp')" }}
                >
                  <div className="artwork-top-bar">
                    <span className="ev-day-pill day2-badge">
                      <img src="/assets/tangled_lantern.webp" className="pill-lantern-icon" alt="" />
                      {t.day2.badge}
                    </span>
                    <span className="artwork-date-pill">{t.day2.date}</span>
                  </div>

                  <div className="artwork-center-caption">
                    <h4 className="artwork-title">{t.day2.backTitle}</h4>
                    <p className="artwork-desc">{t.day2.backDesc}</p>
                  </div>

                  <div className="artwork-bottom-bar">
                    <div className="artwork-tap-pill">
                      <span>{t.tapToOpenDetails}</span>
                      <span className="tap-turn-arrow">↻</span>
                    </div>
                  </div>
                </div>

                {/* BACK FACE: Ceremony & Event Details (Revealed on tap) */}
                <div className="event-face details-face">
                  <div className="ev-header-wrap">
                    <span className="ev-day-pill day2-badge">
                      <img src="/assets/tangled_lantern.webp" className="pill-lantern-icon" alt="" />
                      {t.day2.badge}
                    </span>
                    <h4 className="ev-title">{t.day2.title}</h4>
                    <div className="ev-date-line">{t.day2.date}</div>
                  </div>

                  <div className="ev-venue-box">
                    <div className="ev-venue-label">{t.day2.venueLabel}</div>
                    <div className="ev-venue-name">{t.day2.venueName}</div>
                  </div>

                  {/* Timeline */}
                  <div className="ev-timeline">
                    {t.day2.timeline.map((item, idx) => (
                      <div className="ev-timeline-item" key={idx}>
                        <span className={`ev-item-name ${item.highlight ? "highlight" : ""}`}>{item.name}</span>
                        <span className="ev-item-time">{item.time}</span>
                      </div>
                    ))}
                  </div>

                  {/* Bottom Actions: Google Maps Button at bottom of card */}
                  <div className="ev-card-bottom-actions">
                    <a
                      href={t.day2.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-card-map-bottom"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <svg viewBox="0 0 24 24" className="loc-pin-svg" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                        <circle cx="12" cy="9" r="2.5" />
                      </svg>
                      <span>{t.viewMapBtn}</span>
                      <span className="ev-venue-arrow">↗</span>
                    </a>
                    <div className="ev-flip-prompt">
                      <span>↻ {t.tapReturn}</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* DAY 3: SHUBH LAGNA PRASANG */}
            <article
              className={`flip-card day3-card rv d3 in ${flippedCards.day3 ? "flipped" : ""} ${hasScrolledToEvents ? "peek-tease-3" : ""}`}
              style={{ display: isEventVisible("wedding") ? undefined : "none" }}
              tabIndex={0}
              role="button"
              onClick={() => toggleFlip("day3")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleFlip("day3");
                }
              }}
              aria-label={`${t.day3.title}. Tap to turn over.`}
            >
              <div className="flip-card-inner">
                {/* FRONT FACE: Fairytale Artwork Cover (Initially visible) */}
                <div
                  className="event-face artwork-face"
                  style={{ backgroundImage: "url('/assets/card_day3_wedding.webp')" }}
                >
                  <div className="artwork-top-bar">
                    <span className="ev-day-pill day3-badge">
                      <img src="/assets/tangled_lantern.webp" className="pill-lantern-icon" alt="" />
                      {isTwoOrThreeEventWeddingPreset ? weddingPresetBadge : t.day3.badge}
                    </span>
                    <span className="artwork-date-pill">{t.day3.date}</span>
                  </div>

                  <div className="artwork-center-caption">
                    <h4 className="artwork-title">{t.day3.backTitle}</h4>
                    <p className="artwork-desc">{t.day3.backDesc}</p>
                  </div>

                  <div className="artwork-bottom-bar">
                    <div className="artwork-tap-pill">
                      <span>{t.tapToOpenDetails}</span>
                      <span className="tap-turn-arrow">↻</span>
                    </div>
                  </div>
                </div>

                {/* BACK FACE: Ceremony & Event Details (Revealed on tap) */}
                <div className="event-face details-face">
                  <div className="ev-header-wrap">
                    <span className="ev-day-pill day3-badge">
                      <img src="/assets/tangled_lantern.webp" className="pill-lantern-icon" alt="" />
                      {isTwoOrThreeEventWeddingPreset ? weddingPresetBadge : t.day3.badge}
                    </span>
                    <h4 className="ev-title">{t.day3.title}</h4>
                    <div className="ev-date-line">{t.day3.date}</div>
                  </div>

                  <div className="ev-venue-box">
                    <div className="ev-venue-label">{t.day3.venueLabel}</div>
                    <div className="ev-venue-name">{t.day3.venueName}</div>
                  </div>

                  {/* Timeline */}
                  <div className="ev-timeline">
                    {t.day3.timeline.map((item, idx) => (
                      <div className="ev-timeline-item" key={idx}>
                        <span className={`ev-item-name ${item.highlight ? "highlight" : ""}`}>{item.name}</span>
                        <span className="ev-item-time">{item.time}</span>
                      </div>
                    ))}
                  </div>

                  {/* Bottom Actions: Google Maps Button at bottom of card */}
                  <div className="ev-card-bottom-actions">
                    <a
                      href={t.day3.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-card-map-bottom"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <svg viewBox="0 0 24 24" className="loc-pin-svg" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                        <circle cx="12" cy="9" r="2.5" />
                      </svg>
                      <span>{t.viewMapBtn}</span>
                      <span className="ev-venue-arrow">↗</span>
                    </a>
                    <div className="ev-flip-prompt">
                      <span>↻ {t.tapReturn}</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* CARD 5: THE FINAL BOW - RECEPTION */}
            <article
              className={`flip-card reception-card rv d2 in ${flippedCards.reception ? "flipped" : ""} ${hasScrolledToEvents ? "peek-tease-3" : ""}`}
              style={{ display: isEventVisible("reception") ? undefined : "none" }}
              tabIndex={0}
              role="button"
              onClick={() => toggleFlip("reception")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleFlip("reception");
                }
              }}
              aria-label={`${t.reception.title}. Tap to turn over.`}
            >
              <div className="flip-card-inner">
                {/* FRONT FACE: Fairytale Artwork Cover */}
                <div
                  className="event-face artwork-face"
                  style={{ backgroundImage: "url('/assets/card_day4_reception.webp')" }}
                >
                  <div className="artwork-top-bar">
                    <span className="ev-day-pill reception-badge">
                      <img src="/assets/tangled_lantern.webp" className="pill-lantern-icon" alt="" />
                      {t.reception.badge}
                    </span>
                    <span className="artwork-date-pill">{t.reception.date}</span>
                  </div>

                  <div className="artwork-center-caption">
                    <h4 className="artwork-title">{t.reception.backTitle}</h4>
                    <p className="artwork-desc">{t.reception.backDesc}</p>
                  </div>

                  <div className="artwork-bottom-bar">
                    <div className="artwork-tap-pill">
                      <span>{t.tapToOpenDetails}</span>
                      <span className="tap-turn-arrow">↻</span>
                    </div>
                  </div>
                </div>

                {/* BACK FACE: Reception Details */}
                <div className="event-face details-face">
                  <div className="ev-header-wrap">
                    <span className="ev-day-pill reception-badge">
                      <img src="/assets/tangled_lantern.webp" className="pill-lantern-icon" alt="" />
                      {t.reception.badge}
                    </span>
                    <h4 className="ev-title">{t.reception.title}</h4>
                    <div className="ev-date-line">{t.reception.date}</div>
                  </div>

                  <div className="ev-venue-box">
                    <div className="ev-venue-label">{t.reception.venueLabel}</div>
                    <div className="ev-venue-name">{t.reception.venueName}</div>
                  </div>

                  <div className="ev-timeline">
                    {t.reception.timeline.map((item, idx) => (
                      <div className="ev-timeline-item" key={idx}>
                        <span className={`ev-item-name ${item.highlight ? "highlight" : ""}`}>{item.name}</span>
                        <span className="ev-item-time">{item.time}</span>
                      </div>
                    ))}
                  </div>

                  <div className="ev-card-bottom-actions">
                    <a
                      href={t.reception.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-card-map-bottom"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <svg viewBox="0 0 24 24" className="loc-pin-svg" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                        <circle cx="12" cy="9" r="2.5" />
                      </svg>
                      <span>{t.viewMapBtn}</span>
                      <span className="ev-venue-arrow">↗</span>
                    </a>
                    <div className="ev-flip-prompt">
                      <span>↻ {t.tapReturn}</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* =====================================================================
             LOCATIONS & GOOGLE MAPS SECTION
             ===================================================================== */}
        <section
          className="locations-section"
          id="locations"
          style={{ display: eventGroup ? undefined : "none" }}
        >
          <div className="loc-header rv">
            <div className="sun-ornament">
              <i></i>
              <svg className="sun-icon" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="5" />
                <path d="M12 1v3M12 20v3M1 12h3M20 12h3" stroke="currentColor" strokeWidth="2" />
              </svg>
              <i></i>
            </div>
            <h3 className="loc-title">
              {isSangeetOnly
                ? lang === "gu"
                  ? "સ્થળ"
                  : "Venue"
                : t.locTitle}
            </h3>
            <p className="loc-sub">
              {isSangeetOnly
                ? lang === "gu"
                  ? "આ કાર્યક્રમ માટે સરળ Google Maps Navigation"
                  : "Easy Google Maps Navigation for the celebration"
                : t.locSub}
            </p>
          </div>

          <div className="loc-grid rv d1">
            {/* Day 1 Venue */}
            <div className="loc-card" style={{ display: isEventVisible("sangeet") ? undefined : "none" }}>
              <div>
                {!isSangeetOnly && <span className="loc-day-tag">{t.day1.badge}</span>}
                {!isSangeetOnly && <span className="loc-event-tag">{t.loc1Event}</span>}
                <h4 className="loc-name">{t.loc1Name}</h4>
                <p className="loc-addr">{t.loc1Addr}</p>
              </div>
              <a
                href={t.day1.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-directions"
              >
                <svg
                  viewBox="0 0 24 24"
                  style={{ width: "18px", height: "18px" }}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
                <span>{t.viewMapBtn}</span>
              </a>
            </div>

            {/* Day 2 Carnival Venue */}
            <div className="loc-card" style={{ display: isEventVisible("carnival") ? undefined : "none" }}>
              <div>
                <span className="loc-day-tag">{t.carnival.badge}</span>
                <span className="loc-event-tag">{t.locCarnivalEvent}</span>
                <h4 className="loc-name">{t.locCarnivalName}</h4>
                <p className="loc-addr">{t.locCarnivalAddr}</p>
              </div>
              <a
                href={t.carnival.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-directions"
              >
                <svg
                  viewBox="0 0 24 24"
                  style={{ width: "18px", height: "18px" }}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
                <span>{t.viewMapBtn}</span>
              </a>
            </div>

            {/* Day 2 Venue */}
            <div className="loc-card" style={{ display: isEventVisible("ganesh") ? undefined : "none" }}>
              <div>
                <span className="loc-day-tag">{t.day2.badge}</span>
                <span className="loc-event-tag">{t.loc2Event}</span>
                <h4 className="loc-name">{t.loc2Name}</h4>
                <p className="loc-addr">{t.loc2Addr}</p>
              </div>
              <a
                href={t.day2.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-directions"
              >
                <svg
                  viewBox="0 0 24 24"
                  style={{ width: "18px", height: "18px" }}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
                <span>{t.viewMapBtn}</span>
              </a>
            </div>

            {/* Day 3 Venue */}
            <div className="loc-card" style={{ display: isEventVisible("wedding") ? undefined : "none" }}>
              <div>
                <span className="loc-day-tag">{isTwoOrThreeEventWeddingPreset ? weddingPresetBadge : t.day3.badge}</span>
                <span className="loc-event-tag">{t.loc3Event}</span>
                <h4 className="loc-name">{t.loc3Name}</h4>
                <p className="loc-addr">{t.loc3Addr}</p>
              </div>
              <a
                href={t.day3.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-directions"
              >
                <svg
                  viewBox="0 0 24 24"
                  style={{ width: "18px", height: "18px" }}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
                <span>{t.viewMapBtn}</span>
              </a>
            </div>

            {/* Day 4 Reception Venue */}
            <div
              className="loc-card loc-card-reception"
              style={{ display: isEventVisible("reception") ? undefined : "none" }}
            >
              <div>
                <span className="loc-day-tag">{t.reception.badge}</span>
                <span className="loc-event-tag">{t.locReceptionEvent}</span>
                <h4 className="loc-name">{t.locReceptionName}</h4>
                <p className="loc-addr">{t.locReceptionAddr}</p>
              </div>
              <a
                href={t.reception.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-directions"
              >
                <svg
                  viewBox="0 0 24 24"
                  style={{ width: "18px", height: "18px" }}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
                <span>{t.viewMapBtn}</span>
              </a>
            </div>
          </div>
        </section>

        {/* =====================================================================
             DEDICATED FULL-WIDTH LIVE COUNTDOWN SECTION (Bas-Relief Editorial Style)
             ===================================================================== */}
        <section className="countdown-section" id="countdown">
          <div className="cd-section-inner rv">
            <div className="cd-save-kicker">
              {lang === "gu" ? "શુભ ઘડીની પ્રતીક્ષા • SAVE THE DATE" : "SAVE THE DATE"}
            </div>
            <h3 className="cd-section-heading">
              {lang === "gu" ? "કાઉન્ટડાઉન" : "Counting down"}
            </h3>

            <div className="ty-divider" aria-hidden="true">
              <span></span>
              <i>◆</i>
              <span></span>
            </div>

            <div className="cd-editorial-row rv d1" id="cdGrid" role="timer" aria-label="Countdown to wedding">
              <div className="cd-tile-col">
                <div className="cd-tile">{countdown.days}</div>
                <span className="cd-tile-label">{t.daysLabel}</span>
              </div>
              <span className="cd-colon" aria-hidden="true">:</span>
              <div className="cd-tile-col">
                <div className="cd-tile">{countdown.hours}</div>
                <span className="cd-tile-label">{t.hoursLabel}</span>
              </div>
              <span className="cd-colon" aria-hidden="true">:</span>
              <div className="cd-tile-col">
                <div className="cd-tile">{countdown.mins}</div>
                <span className="cd-tile-label">{t.minsLabel}</span>
              </div>
              <span className="cd-colon" aria-hidden="true">:</span>
              <div className="cd-tile-col">
                <div className="cd-tile">{countdown.secs}</div>
                <span className="cd-tile-label">{t.secsLabel}</span>
              </div>
            </div>

            <p className="cd-sub-caption">
              {isSangeetOnly
                ? `${sangeetDateLabel} • ${lang === "gu" ? "શામ શાનદાર આરંભ" : "Shaam Shaandar begins"}`
                : t.countdownSub}
            </p>
          </div>
        </section>

        {/* =====================================================================
             INTERACTIVE SKY LANTERN WIDGET (Tangled Interaction - English)
             ===================================================================== */}
        <section className="lantern-widget-section rv">
          <div className="lw-lantern-hero">
            <img src="/assets/tangled_lantern.webp" alt="Tangled Sky Lantern with Sun Emblem" className="lw-hero-lantern-img" />
          </div>
          <h3 className="lw-title">{content.en.lwTitle}</h3>
          <p className="lw-desc">{content.en.lwDesc}</p>

          <div className="lw-controls">
            <input
              type="text"
              id="lanternWishInput"
              className="lw-input"
              value={lanternWish}
              onChange={(e) => setLanternWish(e.target.value)}
              placeholder={t.lwPlaceholder}
              maxLength={80}
            />
            <button
              type="button"
              className="btn-release-lantern"
              id="btnReleaseLantern"
              onClick={handleReleaseLantern}
            >
              <img src="/assets/tangled_lantern.webp" className="btn-lantern-img" alt="" />
              <span>{lanternReleasedFeedback ? content.en.lwBtnSuccess : content.en.lwBtn}</span>
            </button>
          </div>

          <div className="lw-counter" id="lanternCountText">
            <img src="/assets/tangled_lantern.webp" className="counter-lantern-icon" alt="" />
            <span id="lanternCount">{lanternCount}</span> {content.en.lwCounterSuffix}
          </div>
        </section>

        {/* =====================================================================
             RSVP & BLESSINGS FORM (English)
             ===================================================================== */}
        <section className="rsvp-section" id="rsvp">
          <div className="rsvp-card rv">
            <div className="rsvp-header">
              <div className="sun-ornament">
                <i></i>
                <svg className="sun-icon" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="12" r="5" />
                  <path d="M12 1v3M12 20v3M1 12h3M20 12h3" stroke="currentColor" strokeWidth="2" />
                </svg>
                <i></i>
              </div>
              <h3 className="rsvp-title">{content.en.rsvpTitle}</h3>
              <p className="rsvp-sub">{content.en.rsvpSub}</p>
            </div>

            {!eventGroup && (
              <p className="invite-required-message" role="alert">
                A valid invitation link is required to RSVP. Please ask the host for your link.
              </p>
            )}
            <form
              id="rsvpForm"
              onSubmit={handleRsvpSubmit}
              noValidate
              style={{ display: eventGroup ? undefined : "none" }}
            >
              <div className="form-group">
                <label className="form-label" htmlFor="guestName">
                  {content.en.rsvpNameLabel}
                </label>
                <input
                  type="text"
                  id="guestName"
                  name="guestName"
                  className="form-input"
                  value={rsvpName}
                  onChange={(e) => setRsvpName(e.target.value)}
                  placeholder={content.en.rsvpNamePlaceholder}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">{content.en.rsvpAttendLabel}</label>
                <div className="radio-segment">
                  <label className="radio-chip">
                    <input
                      type="radio"
                      name="attending"
                      value="yes"
                      checked={rsvpAttending === "yes"}
                      onChange={() => setRsvpAttending("yes")}
                    />
                    <span>{content.en.rsvpAttendYes}</span>
                  </label>
                  <label className="radio-chip">
                    <input
                      type="radio"
                      name="attending"
                      value="no"
                      checked={rsvpAttending === "no"}
                      onChange={() => setRsvpAttending("no")}
                    />
                    <span>{content.en.rsvpAttendNo}</span>
                  </label>
                </div>
              </div>

              {rsvpAttending === "yes" && (
                <>
                  <div className="form-group">
                    {!isSangeetOnly && (
                      <label className="form-label">Which events will you be joining?</label>
                    )}
                    <div className="rsvp-events-grid">
                      {rsvpEventOptions
                        .filter(({ eventId }) => isEventVisible(eventId))
                        .map(({ eventId, label: evName }) => {
                          const checked = selectedEvents.includes(evName);
                          return (
                            <div className="rsvp-event-option" key={eventId}>
                              {isSangeetOnly ? (
                                <div className="rsvp-event-attendees">
                                  <span>Number of guests</span>
                                  <div className="stepper-wrap">
                                    <button
                                      type="button"
                                      className="btn-step"
                                      onClick={() => adjustEventGuestCount(eventId, -1)}
                                      aria-label="Decrease guest count"
                                    >
                                      −
                                    </button>
                                    <span className="guest-num">{guestCountsByEvent[eventId] || 1}</span>
                                    <button
                                      type="button"
                                      className="btn-step"
                                      onClick={() => adjustEventGuestCount(eventId, 1)}
                                      aria-label="Increase guest count"
                                    >
                                      +
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                <>
                                  <label className={`rsvp-event-chip ${checked ? "selected" : ""}`}>
                                    <input
                                      type="checkbox"
                                      checked={checked}
                                      onChange={() => toggleRsvpEvent(evName)}
                                    />
                                    <span className="rsvp-event-check" aria-hidden="true">
                                      {checked ? "✓" : ""}
                                    </span>
                                    <span>{evName}</span>
                                  </label>
                                  {checked && (
                                    <div className="rsvp-event-attendees">
                                      <span>Guests attending {evName}</span>
                                      <div className="stepper-wrap">
                                        <button
                                          type="button"
                                          className="btn-step"
                                          onClick={() => adjustEventGuestCount(eventId, -1)}
                                          aria-label={`Decrease guests for ${evName}`}
                                        >
                                          −
                                        </button>
                                        <span className="guest-num">{guestCountsByEvent[eventId]}</span>
                                        <button
                                          type="button"
                                          className="btn-step"
                                          onClick={() => adjustEventGuestCount(eventId, 1)}
                                          aria-label={`Increase guests for ${evName}`}
                                        >
                                          +
                                        </button>
                                      </div>
                                    </div>
                                  )}
                                </>
                              )}
                            </div>
                          );
                        })}
                    </div>
                  </div>

                </>
              )}

              {rsvpError && (
                <p style={{ color: "#b91c1c", fontSize: "0.9rem", marginBottom: "12px", textAlign: "center" }}>
                  {rsvpError}
                </p>
              )}

              {!rsvpSubmitted ? (
                <button
                  type="submit"
                  className="btn-submit-rsvp"
                  id="btnSubmitRSVP"
                  disabled={rsvpSubmitting}
                >
                  <span>{rsvpSubmitting ? content.en.rsvpSubmitting : content.en.rsvpSubmit}</span>
                </button>
              ) : (
                <div className="rsvp-success-msg show" id="rsvpSuccess">
                  <h4>{content.en.rsvpSuccessTitle}</h4>
                  <p>{content.en.rsvpSuccessDesc}</p>
                </div>
              )}
            </form>
          </div>
        </section>

        {/* THANK YOU & SHARE FOOTER (Dravida-Darshan inspired in Tangled Theme) */}
        <footer className="site-footer rv">
          <img src="/assets/drashti-keval-logo.png" alt="" className="ty-logo" />

          <h3 className="ty-heading">
            {lang === "gu" ? "હાર્દિક આભાર" : "Thank You"}
          </h3>
          <p className="ty-sub">
            {lang === "gu"
              ? "આપના સ્નેહ અને આશીર્વાદ સાથે આ શુભ દિવસ ઉજવવા અમે આતુર છીએ."
              : "We can't wait to celebrate this day with you."}
          </p>

          <div className="ty-couple-sig">{t.footNames}</div>
          <div className="foot-shloka">{t.footShloka}</div>
          <p className="foot-copy">
            {isSangeetOnly
              ? `${sangeetDateLabel} • ${lang === "gu" ? "અમદાવાદ, ગુજરાત" : "Ahmedabad, Gujarat"}`
              : isTwoOrThreeEventWeddingPreset
                ? weddingPresetFootCopy
                : t.footCopy}
          </p>

          <div className="ty-divider" aria-hidden="true">
            <span></span>
            <i>◆</i>
            <span></span>
          </div>

          <div className="ty-share-label">
            {lang === "gu" ? "આ નિમંત્રણ શેર કરો • SHARE THIS INVITATION" : "SHARE THIS INVITATION"}
          </div>

          <div className="ty-share-row">
            <button
              type="button"
              className="ty-share-pill"
              onClick={() => {
                const url = typeof window !== "undefined" ? window.location.origin : "";
                navigator.clipboard?.writeText(url);
                setCopiedLink(true);
                setTimeout(() => setCopiedLink(false), 2200);
              }}
            >
              <span>{copiedLink ? "✓" : "📋"}</span>
              <span>{copiedLink ? (lang === "gu" ? "કોપી થયું!" : "Copied!") : lang === "gu" ? "લિંક કોપી કરો" : "Copy link"}</span>
            </button>

            <a
              href={`https://wa.me/?text=${encodeURIComponent(
                lang === "gu"
                  ? isSangeetOnly
                    ? `✨ શામ શાનદાર માટેનું નિમંત્રણ (${sangeetDateLabel}) જોવા માટે લિંક ખોલો: ${
                        typeof window !== "undefined" ? window.location.origin : ""
                      }`
                    : `✨ દ્રષ્ટિ અને કેવલના શુભ લગ્નનું નિમંત્રણ (${isTwoOrThreeEventWeddingPreset ? "૨૬-૨૮ જાન્યુઆરી ૨૦૨૭" : "૨૬-૨૯ જાન્યુઆરી ૨૦૨૭"}) જોવા માટે લિંક ખોલો: ${
                        typeof window !== "undefined" ? window.location.origin : ""
                      }`
                  : isSangeetOnly
                    ? `✨ You're invited to Shaam Shaandar on ${sangeetDateLabel}! Open invitation: ${
                        typeof window !== "undefined" ? window.location.origin : ""
                      }`
                    : `✨ You're invited to the wedding of Drashti & Keval (${isTwoOrThreeEventWeddingPreset ? "Jan 26–28, 2027" : "Jan 26–29, 2027"})! Open invitation: ${
                        typeof window !== "undefined" ? window.location.origin : ""
                      }`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="ty-share-pill"
            >
              <span>💬</span>
              <span>WhatsApp</span>
            </a>

            <a
              href={`mailto:?subject=${encodeURIComponent(
                isSangeetOnly
                  ? "Sangeet Invitation — Drashti & Keval"
                  : "Wedding Invitation — Drashti & Keval"
              )}&body=${encodeURIComponent(
                isSangeetOnly
                  ? `We warmly invite you to Shaam Shaandar on 26th of January in Ahmedabad.\n\nView invitation: ${
                      typeof window !== "undefined" ? window.location.origin : ""
                    }`
                  : `We warmly invite you to celebrate the wedding of Drashti & Keval (${isTwoOrThreeEventWeddingPreset ? "Jan 26–28, 2027" : "Jan 26–29, 2027"}, Ahmedabad).\n\nView invitation: ${
                      typeof window !== "undefined" ? window.location.origin : ""
                    }`
              )}`}
              className="ty-share-pill"
            >
              <span>✉️</span>
              <span>Email</span>
            </a>

            <button
              type="button"
              className="ty-share-pill"
              onClick={async () => {
                const url = typeof window !== "undefined" ? window.location.origin : "";
                if (navigator.share) {
                  try {
                    await navigator.share({
                      title: "Drashti & Keval — Wedding Invitation",
                      text: "Join us in celebrating Drashti & Keval!",
                      url,
                    });
                  } catch {
                    // User cancelled share
                  }
                } else {
                  navigator.clipboard?.writeText(url);
                  setCopiedLink(true);
                  setTimeout(() => setCopiedLink(false), 2200);
                }
              }}
            >
              <span>🔗</span>
              <span>{lang === "gu" ? "શેર કરો" : "Share"}</span>
            </button>
          </div>

          <p className="ty-made-note">{t.footTheme}</p>

          {/* Soft Tangled Twilight Hills Bottom Silhouette */}
          <div className="ty-bottom-hills" aria-hidden="true">
            <svg viewBox="0 0 1440 160" preserveAspectRatio="none">
              <path
                d="M0,160 L0,110 Q180,35 360,95 T720,45 T1080,95 T1440,65 L1440,160 Z"
                fill="rgba(182, 154, 205, 0.25)"
              />
              <path
                d="M0,160 L0,130 Q240,65 480,115 T960,70 T1440,110 L1440,160 Z"
                fill="rgba(217, 173, 98, 0.2)"
              />
              <path
                d="M0,160 L0,145 Q320,95 680,135 T1440,120 L1440,160 Z"
                fill="rgba(104, 71, 127, 0.16)"
              />
            </svg>
          </div>
        </footer>
      </main>

      {/* FLOATING MUSIC BUTTON */}
      <button
        type="button"
        className={`music-pill ${isPlaying ? "playing" : ""}`}
        id="musicPill"
        onClick={toggleMusic}
        aria-label="Play/Pause Wedding Music"
      >
        <svg className="music-pill-icon" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
        </svg>
        <div className="music-bars" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
        <span className="music-pill-label" id="musicLabel">
          {isPlaying ? t.musicPlaying : t.musicDefault}
        </span>
      </button>
    </>
  );
}
