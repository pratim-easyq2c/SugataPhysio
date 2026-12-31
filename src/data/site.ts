/**
 * Single source of truth for clinic facts shown on the website.
 * Every value must trace to the project wiki (wiki/client/*). Confidence: C = confirmed by client,
 * O = client's own channels, L = third-party listing. Keep this in sync with the wiki.
 */
export const site = {
  practitioner: {
    name: 'Sugata Adhikary', // O: video disclaimer
    qualification: 'B.P.T.', // O: video, visiting card
    role: 'Consultant Physiotherapist', // O: visiting card (2026-12-31)
    degree: 'Bachelor of Physiotherapy (B.P.T.)',
    university: 'Rajiv Gandhi University of Health Sciences (RGUHS), Bangalore', // O: card "B.P.T. (RGUHS, Bangalore)"
    formerly: ["St. Philomena’s Hospital (Bangalore)", 'Sahid Khudiram Bose Hospital (Kolkata)'], // O: card "Ex-Physiotherapist"
  },
  clinic: {
    name: 'Rathtala Physiotherapy & Rehabilitation Centre', // O: video end card
    shortName: 'Rathtala Physiotherapy',
    street: '44/A, Rathtala Road',
    locality: 'Barasat',
    district: 'North 24 Parganas',
    state: 'West Bengal',
    pin: '700124',
    country: 'IN',
    landmark: 'Opposite Binapani High School', // O: visiting card
    since: 2006, // C: project owner, 2026-12-31
  },
  phone: { display: '+91 94335 91888', tel: '+919433591888' }, // O: visiting card; Google Business Profile
  // ⚠️ UNCONFIRMED that this number is on WhatsApp. See wiki/open-questions.md
  whatsapp: { number: '919433591888', message: 'Hello, I would like to book a physiotherapy appointment.' },
  // O: visiting card. Days of the week are not printed, so ask visitors to call first.
  hours: { morning: '6 a.m. – 8 a.m.', evening: '5 p.m. – 7 p.m.' },
  hoursShort: 'Morning 6–8 a.m. · Evening 5–7 p.m.',
  hoursNote: 'Open 6–8 a.m. and 5–7 p.m. Please call or WhatsApp before visiting to fix a time.',
  google: {
    rating: 4.7, reviews: 17, asOf: '2026-12-28', // L: Google Business Profile
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rathtala+Physiotherapy+%26+Rehabilitation+Centre+44%2FA+Rathtala+Road+Barasat',
    embedUrl: 'https://www.google.com/maps/embed?origin=mfe&pb=!1m2!2m1!1sRathtala+Physiotherapy+%26+Rehabilitation+Centre,+44/A+Rathtala+Road,+Barasat+700124',
  },
  youtube: {
    url: 'https://www.youtube.com/@rathtalaphysiotherapyrehab5267',
    subscribers: '3,100+', // O: 3,190 on 2026-12-28
  },
  languages: ['Bengali', 'Hindi'],
};

export const whatsappLink = (msg = site.whatsapp.message) =>
  `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(msg)}`;
export const fullAddress = () =>
  `${site.clinic.street}, ${site.clinic.locality}, ${site.clinic.state} ${site.clinic.pin}`;
