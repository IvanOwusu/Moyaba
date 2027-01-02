export const chatGreeting =
  "Akwaaba! I am your MOYABA digital agent. How can I assist you with sustainable farming, tech insights, or vocational training today?";

export const chatFallback =
  "I can help with MOYABA's programmes, news, volunteering, investing or partnering, and how to get in touch. Try asking about education, agriculture, energy, or the founder. Contact details are on the About page, in the founder section.";

export const chatRules: { keywords: string[]; reply: string }[] = [
  {
    keywords: ["akwaaba", "hello", "hi", "hey", "good morning", "good afternoon"],
    reply: chatGreeting,
  },
  {
    keywords: ["garden", "farm", "food", "agri", "crop", "backyard", "agriculture", "organic"],
    reply:
      "Agriculture at MOYABA is about premium organic produce and sustainable supply chains. Backyard gardens become micro-climate laboratories for community resilience and food security. Open the Agriculture programme for more.",
  },
  {
    keywords: ["climate", "micro-climate", "temperature", "environment"],
    reply:
      "Our work treats neighbourhood gardens as micro-climate laboratories. Open News for updates on tech, agri, and climate, or visit Programmes to see the five sectors.",
  },
  {
    keywords: ["ai", "digital", "tech", "algorithm", "cloud", "data", "education", "edtech", "train", "learn", "vocational", "mixed-reality", "mixed reality", "skill"],
    reply:
      "Education covers scalable EdTech and a future-ready workforce. It includes AI Anticipation & Digital Infrastructure and Field-First Mixed-Reality Learning. Open the Education programme for the full copy.",
  },
  {
    keywords: ["hospitality", "tourism", "eco-tourism", "ecotourism"],
    reply:
      "Hospitality at the hub is about eco-tourism revenue and authentic experiences. Open the Hospitality programme for more.",
  },
  {
    keywords: ["energy", "solar", "mini-grid", "minigrid", "electric"],
    reply:
      "Energy covers scalable solar mini-grids and electrification impact. Open the Energy programme for more.",
  },
  {
    keywords: ["esg", "integrated", "stewardship"],
    reply:
      "The Integrated programme is about holistic ESG impact and a replicable stewardship model. The hub treats education, food, tourism, and energy as one living ecosystem.",
  },
  {
    keywords: ["livelihood", "job", "work", "disabled", "vulnerable", "green economy", "inclusion"],
    reply:
      "Green-economy livelihoods run across Agriculture and Energy: dignified work and economic empowerment for all, including the vulnerable and disabled.",
  },
  {
    keywords: ["invest", "investment", "partner", "partnership"],
    reply:
      "To invest or partner, use the Invest / Partner path on the Get Involved page, then Get in touch from the founder section on the About page. The site does not publish figures or returns.",
  },
  {
    keywords: ["volunteer", "donate", "join", "involved", "help"],
    reply:
      "You can volunteer, partner, donate, or invest from the Get Involved page. Some process details are still marked TODO until they are confirmed.",
  },
  {
    keywords: ["contact", "whatsapp", "email", "linkedin", "reach", "phone"],
    reply:
      "Contact details for founder Patrick Kweku Enyan are only in the founder section on the About page. Open About and go to the founder section to get in touch.",
  },
  {
    keywords: ["founder", "patrick", "enyan", "leadership", "kweku"],
    reply:
      "Patrick Kweku Enyan is the Founder of MOYABA. He has more than 25 years across technology, international development and private-sector work. His principle is that the future of innovation must ultimately be measured by what it enables people to become. Read more in the founder section on the About page.",
  },
  {
    keywords: ["about", "mission", "who", "moyaba", "nkrumah", "walk the talk", "quote"],
    reply:
      "MOYABA Nkrumah Neighborhood Stewardship Hub works under the tagline Walk The Talk. Founder Patrick Kweku Enyan describes the hub as a living ecosystem. Read more on the About and Home pages.",
  },
  {
    keywords: ["news", "update", "daily"],
    reply:
      "Daily Updates cover Tech, Agri & Climate. Open the News page for the current list, including Ghana's Precision Farming Revolution, Micro-Climate Labs Show Promise, and AI Agents Streamline Health Centers.",
  },
];
