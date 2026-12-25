/* ============================================================
   SHAADI KI DETAILS: date, time ya venue badalna ho to sirf yahi file badlein.
   ============================================================ */
window.WEDDING = {
  // Shaadi ka din aur time (India time). Countdown isi se chalta hai.
  // Card par time nahi likha hai, sirf "ratri", isliye countdown din ki shuruaat (00:00) tak ginta hai.
  // Date nikal chuki ho to countdown apne aap chhup jata hai.
  weddingDate: "2026-12-04T00:00:00+05:30",

  // date: YYYY-MM-DD
  // weekday: card par chhape din 2026 ke calendar se match nahi karte,
  // isliye abhi khali hain. Confirm hone par bharein, jaise "Friday".
  events: [
    { date: "2026-12-02", weekday: "", hi: "शुभ लगनबंधी", en: "Shubh Laganbandhi", note: "" },
    { date: "2026-12-03", weekday: "", hi: "मण्डपाच्छादन एवं हल्दी कलश", en: "Mandap & Haldi Kalash", note: "" },
    { date: "2026-12-04", weekday: "", hi: "बारात प्रस्थान एवं शुभ विवाह", en: "Baraat Departure & Wedding", note: "Wedding at night (रात्रि में)", main: true },
    { date: "2026-12-06", weekday: "", hi: "प्रीतिभोज", en: "Reception Dinner", note: "From 7:00 PM, until you arrive" }
  ],

  // Venue confirm hone par bharein. name khali rahega to placeholder dikhega.
  venue: {
    name: "",      // jaise "ABC Marriage Hall"
    address: "",   // poora pata
    mapUrl: ""     // Google Maps ka link
  }
};
