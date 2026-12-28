/**
 * Single source of truth for clinic facts shown on the website.
 * Every value must trace to the project wiki (wiki/client/*). Confidence: C = confirmed by client,
 * O = client's own channels, L = third-party listing. Keep this in sync with the wiki.
 */
export const site = {
  practitioner: {
    name: 'Sugata Adhikary', // O: video disclaimer
    qualification: 'B.P.T.', // O
    role: 'Physiotherapist',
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
  },
  phone: { display: '+91 94335 91888', tel: '+919433591888' }, // L: Google Business Profile
  // ⚠️ UNCONFIRMED that this number is on WhatsApp. See wiki/open-questions.md
  whatsapp: { number: '919433591888', message: 'Hello, I would like to book a physiotherapy appointment.' },
  hoursNote: 'Please call or WhatsApp before visiting to fix a time.', // hours not yet confirmed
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
