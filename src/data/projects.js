// ============================================================
// PROJECTS DATA
// This is the single source of truth for both project listing
// cards and each project's detail page. Replace placeholder
// text with verified copy before launch — anything marked
// [DEMO] must not be published as-is.
// ============================================================

export const projects = [
  {
    id: "shalimar-city",
    slug: "shalimar-city",
    name: "Shalimar City",
    location: "Mandi Bahauddin, Punjab",
    category: "Residential & Commercial",
    statusBadge: "Explore Project",
    shortDescription:
      "A residential and commercial development in Mandi Bahauddin, designed around everyday convenience and long-term value.",
    heroTagline: "A growing address in the heart of Mandi Bahauddin.",
    overview:
      "Shalimar City is a residential and commercial development located in Mandi Bahauddin, Punjab. [DEMO] Replace this paragraph with an approved project overview once the developer provides final copy — plot sizes, block layout, and confirmed amenities.",
    highlights: [
      "Located in Mandi Bahauddin, Punjab",
      "Residential and commercial options",
      "Ongoing development — contact sales for the latest progress",
      "Direct access to the sales team for site visits",
    ],
    facilitiesRef: "shalimar-city",
    galleryCategory: "shalimar-city",
    contactNote: "Contact the sales team for current details.",
    heroPlaceholderLabel: "Shalimar City — hero image placeholder",
    thumbPlaceholderLabel: "Shalimar City",
    faqs: [
      {
        q: "Where is Shalimar City located?",
        a: "Shalimar City is located in Mandi Bahauddin, Punjab. Contact our sales team for exact directions and a site visit.",
      },
      {
        q: "What property options are available?",
        a: "Residential and commercial options are available. Speak with the sales team for current availability and sizes.",
      },
      {
        q: "How can I get current pricing?",
        a: "Pricing is confirmed directly by the sales team. Use the enquiry form or WhatsApp to request current rates.",
      },
    ],
  },
  {
    id: "falak-garden",
    slug: "falak-garden",
    name: "Falak Garden",
    location: "Mandi Bahauddin, Punjab",
    category: "Residential",
    statusBadge: "Explore Project",
    shortDescription:
      "A residential development in Mandi Bahauddin, with public references placing it along Mill Road / Khewa–Muhabbat Pur Road.",
    heroTagline: "A residential community taking shape near Mill Road.",
    overview:
      "Falak Garden is a residential development in Mandi Bahauddin. [DEMO] Public references associate the project with Mill Road / Sugar Mill Road / Khewa-Muhabbat Pur Road and mention a Falak Garden Phase 2 — these should be verified with the developer before publishing. Replace this paragraph with confirmed project copy.",
    highlights: [
      "Located in Mandi Bahauddin, Punjab",
      "Residential plots",
      "Phase information available from the sales office",
      "Direct access to the sales team for site visits",
    ],
    facilitiesRef: "falak-garden",
    galleryCategory: "falak-garden",
    contactNote: "Contact the sales team for current details.",
    heroPlaceholderLabel: "Falak Garden — hero image placeholder",
    thumbPlaceholderLabel: "Falak Garden",
    faqs: [
      {
        q: "Where is Falak Garden located?",
        a: "Falak Garden is located in Mandi Bahauddin, Punjab, near Mill Road. Contact our sales team for exact directions.",
      },
      {
        q: "Is Falak Garden Phase 2 open for booking?",
        a: "Phase details change over time — please contact the sales team for the current phase and availability.",
      },
      {
        q: "How can I book a visit?",
        a: "Use the Book a Visit button on this page or send us a WhatsApp message to arrange a convenient time.",
      },
    ],
  },
];

export const getProjectBySlug = (slug) => projects.find((p) => p.slug === slug);

export default projects;
