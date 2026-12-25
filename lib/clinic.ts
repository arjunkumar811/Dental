export const services = [
  {
    id: "general",
    name: "General Dentistry",
    group: "Preventive",
    intro: "Everyday care for a healthy, lasting smile.",
    detail:
      "Get to know your care team through routine exams, cleanings, and conversations about your daily dental habits.",
    visit:
      "Your visit includes time to discuss your goals, ask questions, and plan follow-up care.",
    alt: "Dental mirror resting on mint linen",
  },
  {
    id: "cosmetic",
    name: "Cosmetic Dentistry",
    group: "Cosmetic",
    intro: "Thoughtful changes that feel true to you.",
    detail:
      "Explore the shape, shade, and balance of your smile with a dentist who takes time to understand what matters to you.",
    visit:
      "Bring your questions and any examples you would like to discuss at your consultation.",
    alt: "A natural smile in warm daylight",
  },
  {
    id: "implants",
    name: "Dental Implants",
    group: "Restorative",
    intro: "A considered approach to replacing missing teeth.",
    detail:
      "Learn about implant-supported tooth replacement, the stages involved, and what a personal assessment includes.",
    visit:
      "Your dentist can walk you through the process, alternatives, and questions about ongoing care.",
    alt: "A demonstration model of a tooth implant",
  },
  {
    id: "whitening",
    name: "Teeth Whitening",
    group: "Cosmetic",
    intro: "Explore options for a brighter smile.",
    detail:
      "Talk with your dentist about tooth shade, your preferences, and the whitening services available in the clinic.",
    visit:
      "A conversation about your goals helps your dentist explain the options and what to expect.",
    alt: "Close-up portrait of a smiling woman",
  },
  {
    id: "aligners",
    name: "Clear Aligners",
    group: "Alignment",
    intro: "Discreet care for a more aligned smile.",
    detail:
      "Discover how a series of removable clear trays fits into an alignment plan designed around your teeth.",
    visit:
      "Ask about assessment, appointments, and the day-to-day routine during a consultation.",
    alt: "Clear dental aligner in its case",
  },
  {
    id: "emergency",
    name: "Emergency Dentistry",
    group: "Urgent care",
    intro: "A point of contact for unexpected dental concerns.",
    detail:
      "For a time-sensitive dental concern, a clinic team can discuss appointment availability by phone.",
    visit:
      "This fictional clinic does not provide urgent care or monitor appointment requests.",
    alt: "Dental examination instruments on a clinical tray",
  },
] as const;

export const team = [
  {
    id: "maya",
    name: "Dr. Maya Patel",
    area: "General & preventive dentistry",
    intro:
      "Maya makes space for questions and helps patients feel at home from their first visit.",
    profile:
      "Her approach starts with listening. She enjoys turning a routine checkup into a conversation about everyday habits and long-term goals.",
  },
  {
    id: "james",
    name: "Dr. James Ellis",
    area: "Cosmetic & restorative dentistry",
    intro:
      "James brings a thoughtful eye and an easy conversation to every smile consultation.",
    profile:
      "He enjoys helping people describe the changes they have in mind and talking through each option at a comfortable pace.",
  },
  {
    id: "elena",
    name: "Dr. Elena Rivera",
    area: "Alignment & general dentistry",
    intro:
      "Elena takes time to explain each step so patients can feel involved in their care.",
    profile:
      "Her favorite part of a visit is helping a patient turn a long list of questions into a clear plan for their next conversation.",
  },
] as const;

export const clinic = {
  name: "Lumora Dental",
  wordmark: "Lumora",
  descriptor: "Dental",
  tagline: "Patient-first dentistry",
  description:
    "Personalized dentistry designed around your comfort, your health, and your smile.",
  hero: {
    first: "Exceptional",
    second: "dental care.",
    emphasis: "Confident smiles.",
    caption: "Get to know your care team",
    image: "/images/hero.webp",
    alt: "A patient and her dentist sharing a smile in a sunlit dental studio",
  },
  colors: {
    primary: "#103F42",
    accent: "#268F85",
    mint: "#E6F3EF",
    paper: "#FAF9F6",
    ink: "#182726",
    white: "#FFFFFF",
  },
  nav: [
    ["Home", "home"],
    ["About Us", "about"],
    ["Services", "services"],
    ["Our Dentists", "dentists"],
    ["Contact", "contact"],
  ],
  trust: [
    "Personalized treatment plans",
    "Advanced dental technology",
    "Patient-focused care",
    "Comfortable clinic environment",
  ],
  services,
  team,
  about: {
    title: "A better dental experience starts here.",
    copy: "From the sunlight in our studio to the time we set aside for your questions, every detail has a purpose. We listen first, explain your options in plain language, and plan each visit around your comfort.",
    image: "/images/clinic.webp",
  },
  steps: [
    [
      "Request an appointment",
      "Tell us what brings you in and choose a preferred day and time.",
    ],
    [
      "Meet your dental care team",
      "Make yourself comfortable and share what you hope to get from your visit.",
    ],
    [
      "Discuss your personalized treatment plan",
      "Explore your options together and decide on the next steps.",
    ],
  ],
  reviews: [
    "I appreciated having time to talk through my questions. I left knowing what the next visit would look like.",
    "The quiet space and warm welcome made my first visit feel easy. I felt included in every decision.",
    "The team explained my options in everyday language and let me set the pace of the conversation.",
  ],
  faq: [
    [
      "How do I request an appointment?",
      "Use Book Your Visit and select a preferred treatment, date, and time. This demo shows a confirmation on screen. It does not reserve an appointment.",
    ],
    [
      "What can I expect at my first visit?",
      "A first visit is a chance to meet your team, discuss your goals, and ask about the examination and next steps.",
    ],
    [
      "Which treatments can I explore?",
      services.map((s) => s.name).join(", ") + ".",
    ],
    [
      "Can I ask about insurance?",
      "Yes. A clinic team can check your plan before a visit. This portfolio demo does not verify or collect insurance details.",
    ],
    [
      "What payment options are available?",
      "A clinic team can explain accepted payment methods and costs before care begins. No payments are processed here.",
    ],
    [
      "How can I contact the clinic?",
      "The contact section lists the demonstration phone, email, and opening hours.",
    ],
  ],
  contact: {
    phone: "(202) 555-0148",
    dial: "+12025550148",
    email: "hello@lumora.example",
    location: "Demonstration location",
    hours: [
      ["Monday – Friday", "8:00 am – 5:00 pm"],
      ["Saturday & Sunday", "Closed"],
    ],
    openDays: [1, 2, 3, 4, 5],
    times: [
      "8:00 am",
      "9:00 am",
      "10:00 am",
      "11:00 am",
      "12:00 pm",
      "1:00 pm",
      "2:00 pm",
      "3:00 pm",
      "4:00 pm",
    ],
  },
  integrations: {
    reviewsUrl: "",
    directionsUrl: "",
    mapsEmbedUrl: "",
    instagramUrl: "",
    facebookUrl: "",
  },
  // Populate all verified practice fields before publishing a genuine clinic.
  seo: {
    verified: false,
    siteUrl: "",
    streetAddress: "",
    addressLocality: "",
    addressRegion: "",
    postalCode: "",
    addressCountry: "US",
  },
};

export const photo = (id: string) => `/images/${id}.webp`;
export type Service = (typeof services)[number];
export type Dentist = (typeof team)[number];
