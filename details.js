/* ============================================================
   SHAADI KI DETAILS: date, time ya venue badalna ho to sirf yahi file badlein.
   ============================================================ */
window.WEDDING = {
  // Countdown isi time tak chalta hai (India time): baraat prasthan, din ke 11 baje.
  // Vivah ka exact time card par nahi hai, sirf "ratri".
  // Date nikalne ke baad countdown apne aap chhup jata hai.
  weddingDate: "2027-02-04T11:00:00+05:30",

  // date: YYYY-MM-DD
  events: [
    { date: "2027-02-02", weekday: "Tuesday", hi: "शुभ लगनबंधी", en: "Shubh Lagna Bandhan", note: "" },
    { date: "2027-02-03", weekday: "Wednesday", hi: "मण्डपाच्छादन एवं हल्दी कलश", en: "Mandapachchhadan & Haldi Kalash", note: "" },
    { date: "2027-02-04", weekday: "Thursday", hi: "बारात प्रस्थान एवं शुभ विवाह", en: "Baraat leaves Village Bilari at 11:00 AM", note: "Wedding ceremony at night", main: true },
    { date: "2027-02-06", weekday: "Saturday", hi: "प्रीतिभोज", en: "Reception Dinner", note: "From 7:00 PM, until you arrive" }
  ],

  // Vivah sthal (card ke note ke hisab se). mapUrl me Google Maps ka link daalne par button dikhega.
  venue: {
    name: "Kathara No. 4 Colony",
    address: "Qtr. No. 1B/223, Gomia, District Bokaro (Jharkhand)",
    mapUrl: ""
  }
};
