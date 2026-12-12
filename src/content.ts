// All site copy and residence data live here.
// Avelune Residences is a fictional concept. Every price, size, time and figure is a SAMPLE.

import type { StaticImageData } from "next/image";

import oliveExt from "@/assets/residences/olive-ext.jpg";
import oliveKitchen from "@/assets/residences/olive-kitchen.jpg";
import oliveBedroom from "@/assets/residences/olive-bedroom.jpg";
import loggiaExt from "@/assets/residences/loggia-ext.jpg";
import loggiaLiving from "@/assets/residences/loggia-living.jpg";
import loggiaBath from "@/assets/residences/loggia-bath.jpg";
import penthouseExt from "@/assets/residences/penthouse-ext.jpg";
import penthouseLiving from "@/assets/residences/penthouse-living.jpg";
import penthouseBalcony from "@/assets/residences/penthouse-balcony.jpg";
import coveExt from "@/assets/residences/cove-ext.jpg";
import coveLiving from "@/assets/residences/cove-living.jpg";
import coveBedroom from "@/assets/residences/cove-bedroom.jpg";
import visionImg from "@/assets/vision.jpg";
import coastImg from "@/assets/coast.jpg";
import lightMorning from "@/assets/light/morning.jpg";
import lightMidday from "@/assets/light/midday.jpg";
import lightEvening from "@/assets/light/evening.jpg";

export const site = {
  name: "Avelune",
  fullName: "Avelune Residences",
  tagline: "Coastal homes designed for natural light.",
  description:
    "Avelune Residences is a concept website for a fictional coastal residential development: limestone homes oriented to the sun, with long sightlines to the water.",
  url: "https://avelune-residences.vercel.app",
};

export const nav = {
  logoSub: "Residences · Concept",
  links: [
    { label: "The vision", href: "#vision" },
    { label: "Residences", href: "#residences" },
  ],
  cta: { label: "Make an inquiry", href: "#inquiry" },
};

export const hero = {
  eyebrow: "A new perspective on coastal living",
  wordmark: "AVELUNE",
  script: "a life, unhurried",
  lineOne: "Room for light.",
  lineTwo: "Space for living.",
  caption: "Architectural concept rendering",
  button: { label: "Explore residences", href: "#residences" },
  imageAlt:
    "A limestone villa with curved balconies and arched loggias beside a long pool, an olive tree in the foreground and the sea beyond, at golden hour.",
};

export const vision = {
  eyebrow: "The vision",
  heading: "Homes that follow the sun.",
  paragraphs: [
    "Every Avelune residence begins with the path of the light. Living rooms face south-west to hold the long evening sun, bedrooms turn east to wake with the morning, and deep stone reveals keep the midday heat outside.",
    "Rooms are arranged along long sightlines, so the water is the first thing you see from the door and the last thing you see at night. Arched loggias and curved balconies blur the line between inside and out.",
    "The palette is quiet and honest: local limestone, pale oak, washed linen and olive trees that were here before us. Nothing is loud, so the light and the sea can do the talking.",
  ],
  image: visionImg,
  imageAlt:
    "A double-height limestone living room with a tall arched window framing the sea, a linen sofa and a vase of olive branches in soft morning light.",
  imageCaption: "Concept rendering · Living room, morning",
};

export type Residence = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  bedrooms: number;
  bathrooms: number;
  interiorSqFt: number;
  outdoorSqFt: number;
  view: string;
  priceFrom: string;
  images: { src: StaticImageData; alt: string }[];
};

export const residencesIntro = {
  eyebrow: "Residences",
  heading: "Four ways to live by the water.",
  note: "All prices, sizes and specifications are sample figures for this concept.",
  sampleLabel: "Sample price",
};

export const residences: Residence[] = [
  {
    slug: "olive-house",
    name: "The Olive House",
    summary: "A two-storey family villa wrapped around a private pool and an old olive tree.",
    description:
      "The largest of the residences: a two-storey villa with an arched ground floor that opens fully to its pool terrace. The kitchen and dining room sit beneath the olive tree's canopy, and the primary suite has its own curved balcony over the sea.",
    bedrooms: 4,
    bathrooms: 4,
    interiorSqFt: 3850,
    outdoorSqFt: 2200,
    view: "Sea and olive grove",
    priceFrom: "$3,400,000",
    images: [
      { src: oliveExt, alt: "A two-storey limestone villa with rounded corners beside a private pool and a large olive tree, at golden hour." },
      { src: oliveKitchen, alt: "A limestone kitchen and dining room with a long oak table, opening through an arch to a terrace, olive tree and sea." },
      { src: oliveBedroom, alt: "A bedroom with crumpled linen bedding and a tall window opening onto a curved stone balcony over the sea." },
    ],
  },
  {
    slug: "loggia-residence",
    name: "The Loggia Residence",
    summary: "Ground-floor living beneath three tall stone arches, steps from the pool.",
    description:
      "Designed around a shaded loggia of three limestone arches, this residence lets the living room flow straight out to the pool terrace. Afternoon shadows from the arches move slowly across the stone floor through the day.",
    bedrooms: 3,
    bathrooms: 3,
    interiorSqFt: 2900,
    outdoorSqFt: 1400,
    view: "Pool terrace and sea",
    priceFrom: "$2,600,000",
    images: [
      { src: loggiaExt, alt: "A shaded loggia of tall limestone arches opening onto a pool terrace with lounge chairs, olive trees and the sea." },
      { src: loggiaLiving, alt: "A living room flowing out through limestone arches to a pool, with a linen sofa and travertine table." },
      { src: loggiaBath, alt: "A freestanding stone bathtub beneath an arched window with a view of the sea." },
    ],
  },
  {
    slug: "sky-terrace",
    name: "The Sky Terrace",
    summary: "A top-floor penthouse with a roof terrace, plunge pool and the widest view.",
    description:
      "The top floor of the main building, with a wall of slim steel glazing and a private roof terrace edged in curved limestone. A plunge pool and daybeds face west for the sunset over the water.",
    bedrooms: 3,
    bathrooms: 3,
    interiorSqFt: 3200,
    outdoorSqFt: 1800,
    view: "Panoramic sea",
    priceFrom: "$4,100,000",
    images: [
      { src: penthouseExt, alt: "A penthouse roof terrace with curved limestone parapets, a plunge pool, daybeds and an olive tree at sunset." },
      { src: penthouseLiving, alt: "A top-floor living room with a wall of slim steel glazing and a panoramic sea view in golden light." },
      { src: penthouseBalcony, alt: "A curved limestone balcony with an iron railing and two linen chairs, looking over olive trees to the sea at sunset." },
    ],
  },
  {
    slug: "courtyard-suite",
    name: "The Courtyard Suite",
    summary: "A garden-level home around a walled courtyard, olive tree and reflecting pool.",
    description:
      "A quieter, more private home at garden level. Every room opens onto a walled courtyard with lavender, a single olive tree and a shallow reflecting pool, with a glimpse of the sea over the low stone wall.",
    bedrooms: 2,
    bathrooms: 2,
    interiorSqFt: 1650,
    outdoorSqFt: 900,
    view: "Courtyard garden, sea glimpse",
    priceFrom: "$1,450,000",
    images: [
      { src: coveExt, alt: "A walled limestone courtyard with an olive tree, lavender, a reflecting pool and a rounded archway, sea beyond." },
      { src: coveLiving, alt: "A compact limestone living and dining room with a curved linen banquette and glass doors open to an olive courtyard." },
      { src: coveBedroom, alt: "A guest bedroom with an oak bed and an arched window seat looking onto an olive tree courtyard." },
    ],
  },
];

export const residenceDetail = {
  galleryLabel: "Gallery",
  floorPlanLabel: "Floor plan",
  floorPlanNote: "Placeholder layout for this concept. Not a real floor plan.",
  inquireLabel: "Inquire about this residence",
  closeLabel: "Close",
};

export const lightStudy = {
  eyebrow: "Light study",
  heading: "One room, one day.",
  intro: "Scroll to move the sun across a single living room, from first light to evening.",
  introStatic: "A single living room at three times of day, from first light to evening.",
  frames: [
    { src: lightMorning, time: "6:40 am", label: "Morning", alt: "The living room at dawn: soft blue and pink light, the sea pale and misty through the arched window." },
    { src: lightMidday, time: "12:30 pm", label: "Midday", alt: "The same living room at midday: bright high sun, short shadows and a vivid blue sea." },
    { src: lightEvening, time: "7:50 pm", label: "Evening", alt: "The same living room at golden hour: long amber beams across the floor and up the curved stone wall, the sea glowing." },
  ],
  caption: "Concept rendering · The same room at three times of day",
};

export const location = {
  eyebrow: "Location",
  heading: "A quiet stretch of coast.",
  body: "Avelune is imagined on a limestone headland above small turquoise coves, among olive groves and coastal paths. The village harbour is a short walk away, and the wider region is within an easy drive.",
  image: coastImg,
  imageAlt:
    "An aerial view of limestone cliffs, turquoise coves and olive groves, with low limestone villas on a headland above a calm sea.",
  amenitiesHeading: "On site (concept)",
  amenities: [
    "Residents' pool and garden terraces",
    "Private path down to the cove",
    "Clubhouse with a small library and kitchen",
    "Olive grove and kitchen gardens",
    "Concierge and arrival courtyard",
    "Secure, shaded parking",
  ],
  travelHeading: "Travel times",
  travelNote: "Sample values for this concept.",
  travel: [
    { place: "The cove", time: "3 min", mode: "walk" },
    { place: "Village harbour", time: "8 min", mode: "walk" },
    { place: "Marina", time: "10 min", mode: "drive" },
    { place: "Old town and market", time: "15 min", mode: "drive" },
    { place: "Golf course", time: "20 min", mode: "drive" },
    { place: "Regional airport", time: "40 min", mode: "drive" },
  ],
};

export const inquiry = {
  eyebrow: "Make an inquiry",
  heading: "Begin a conversation.",
  body: "Tell us which residence interests you and we will be in touch.",
  demoNote: "This form is a demo. Nothing you enter is sent or stored.",
  fields: {
    name: "Full name",
    email: "Email",
    phone: "Phone (optional)",
    residence: "Residence of interest",
    residencePlaceholder: "Select a residence",
    residenceUndecided: "Not sure yet",
    message: "Message (optional)",
  },
  submit: "Send inquiry",
  errors: {
    name: "Please enter your name.",
    email: "Please enter a valid email address.",
    residence: "Please choose a residence, or “Not sure yet”.",
  },
  success: {
    heading: "Thank you.",
    body: "In a real project, the Avelune team would now be in touch.",
    demo: "This is a demo: nothing was sent and nothing was stored.",
    again: "Send another inquiry",
  },
};

export const footer = {
  disclaimer: "Avelune Residences is a concept project by Dennis Foy. Not a real business.",
  credit: { label: "Site by Integra AI Solutions", href: "https://work.integraaisolutions.us" },
};
