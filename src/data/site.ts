import contact from "./contact.json";
import founder from "./founder.json";

export const site = {
  name: "MOYABA",
  fullName: "MOYABA Nkrumah Neighborhood Stewardship Hub",
  shortName: "MOYABA Nkrumah",
  hubLabel: "Neighborhood Stewardship Hub",
  tagline: "Walk The Talk",
  description:
    "In the heart of Africa's green renaissance, MOYABA unites human-machine intelligence with ancestral wisdom. We transform backyard gardens into micro-climate laboratories, fostering community resilience and food security.",
  quote:
    "This hub is more than a business—it's a living ecosystem. By investing, you're fueling a model that transforms education, food, tourism, and energy into a sustainable community blueprint.",
  locale: "en_GH",
  locationPlaceholder: "Add neighbourhood, city, and region in Ghana",
  contact,
  founder,
  nav: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/programmes", label: "Programmes" },
    { href: "/news", label: "News" },
    { href: "/get-involved", label: "Get Involved" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

export const placeholders = {
  story:
    "Add the founding story of MOYABA Nkrumah Neighborhood Stewardship Hub — when it began, who it serves, and how the work started in the neighbourhood.",
  address: "Add a public street address or meeting point, if you want one listed",
  hours: "Add visiting or office hours, if any",
  volunteer:
    "Describe volunteer roles, time commitment, who can join, and how to sign up.",
  partner:
    "Describe partnership opportunities for schools, clinics, farms, civic groups, or other organisations. Do not list partners until they are confirmed.",
  donate:
    "Add donation instructions, accepted methods, and what gifts support. Do not publish bank or mobile-money details until they are confirmed.",
  invest:
    "Add any confirmed investment process, documents, or eligibility notes. Do not publish figures, returns, or partner names until they are confirmed.",
  newsDate: "Add publication date",
  programmeDetails:
    "Add how this programme runs, who can take part, where sessions happen, and how to join.",
} as const;
