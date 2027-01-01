export const chatGreeting =
  "Akwaaba! I am your MOYABA digital agent. How can I assist you with sustainable farming, tech insights, or vocational training today?";

export const chatFallback =
  "I can help with MOYABA's programmes, news, volunteering, and how to get in touch. Try asking about gardens, climate, training, AI, or contact. You can also use the Contact page.";

export const chatRules: { keywords: string[]; reply: string }[] = [
  {
    keywords: ["akwaaba", "hello", "hi", "hey", "good morning", "good afternoon"],
    reply: chatGreeting,
  },
  {
    keywords: ["garden", "farm", "food", "agri", "crop", "backyard"],
    reply:
      "MOYABA transforms backyard gardens into micro-climate laboratories, fostering community resilience and food security. See Programmes for Green-Economy Livelihoods, or ask about training.",
  },
  {
    keywords: ["climate", "micro-climate", "temperature", "environment"],
    reply:
      "Our work treats neighbourhood gardens as micro-climate laboratories. Open News for updates on tech, agri, and climate, or visit Programmes to see how the three pillars fit together.",
  },
  {
    keywords: ["ai", "digital", "tech", "algorithm", "cloud", "data"],
    reply:
      "The AI Anticipation & Digital Infrastructure pillar empowers neighborhoods with adaptive algorithms. Our end-to-end cloud infrastructure integrates immersive training with daily operations and predictive analytics.",
  },
  {
    keywords: ["train", "learn", "vocational", "mixed-reality", "mixed reality", "education", "skill"],
    reply:
      "Field-First Mixed-Reality Learning bridges the gap between classroom and soil. We accelerate vocational mastery through immersive, real-world tasks and AI-assisted education.",
  },
  {
    keywords: ["livelihood", "job", "work", "disabled", "vulnerable", "green economy", "inclusion"],
    reply:
      "Green-Economy Livelihoods demystifies green technology to transform agriculture into dignified engines of livelihood and economic empowerment for all, including the vulnerable and disabled.",
  },
  {
    keywords: ["volunteer", "partner", "donate", "join", "involved", "help"],
    reply:
      "You can volunteer, partner, or support the work from the Get Involved page. Details there are marked as TODO placeholders until the team publishes confirmed instructions.",
  },
  {
    keywords: ["contact", "whatsapp", "email", "linkedin", "reach", "phone"],
    reply:
      "You can reach founder Patrick Kweku Enyan on WhatsApp at +233 55 954 6750, by email at Kweku.Enyan@live.com, or on LinkedIn. Open the Contact page for the links.",
  },
  {
    keywords: ["founder", "patrick", "enyan", "leadership", "kweku"],
    reply:
      "Patrick Kweku Enyan is the Founder of MOYABA. He has worked in IT Operations with the UN World Food Programme in Ghana. Read more on the About page.",
  },
  {
    keywords: ["about", "mission", "who", "moyaba", "nkrumah", "walk the talk"],
    reply:
      "MOYABA Nkrumah Neighborhood Stewardship Hub works under the tagline Walk The Talk. We unite human-machine intelligence with ancestral wisdom. Patrick Kweku Enyan is the Founder. Read more on the About page.",
  },
  {
    keywords: ["news", "update", "daily"],
    reply:
      "Daily Updates cover Tech, Agri & Climate. Open the News page for the current list, including Ghana's Precision Farming Revolution, Micro-Climate Labs Show Promise, and AI Agents Streamline Health Centers.",
  },
];
