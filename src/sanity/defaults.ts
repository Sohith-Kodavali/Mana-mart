export const defaultSettings = {
  brandName: "MANA MART",
  tagline: "NATURALLY, YOURS.",
  announcement: "A little closer to nature. A little better every day.",
  footerMessage: "Good seeds. Simple oils. Everyday moments, made better.",
  footerNote: "Made with care. Designed for everyday.",
};

export const defaultHome = {
  hero: {
    eyebrow: "GOODNESS, IN ITS SIMPLEST FORM",
    title: "Nature did\nthe hard part.",
    emphasis: "We kept it pure.",
    description:
      "Thoughtfully pressed oils for the food you love and the people you cook it for.",
    buttonLabel: "Find your everyday oil",
    footnote: "Simple ingredients. A slower process.",
    footnoteEmphasis: "A little more care in every drop.",
    imageCaption: "FROM A GOOD SEED, TO A GOOD MEAL.",
  },
  shop: {
    eyebrow: "A GOOD PLACE TO BEGIN",
    title: "Your kitchen.",
    emphasis: "Our everyday essentials.",
    description: "Simple oils. So many good things to make.",
  },
  story: {
    eyebrow: "LESS PROCESS. MORE PURPOSE.",
    title: "Nothing to hide.",
    emphasis: "Just something good.",
    description:
      "We believe the best things in your kitchen start with simple ingredients and a little patience. Our vision is oil that stays close to the seed it came from.",
    points: [
      {
        _key: "seed",
        title: "Start with the seed",
        text: "A thoughtful beginning for every bottle.",
      },
      {
        _key: "process",
        title: "Take the slower route",
        text: "Gentle pressing. No hurry to the finish.",
      },
      {
        _key: "everyday",
        title: "Make everyday feel good",
        text: "From the first tadka to the last shared bite.",
      },
    ],
  },
  monthly: {
    eyebrow: "ONE LESS THING ON YOUR LIST",
    title: "Good oil.",
    emphasis: "Right on time.",
    description:
      "Make room for a little ritual. Choose your oil, and we’ll keep your kitchen in good company.",
    buttonLabel: "Build your monthly ritual",
  },
  faq: {
    eyebrow: "A FEW THINGS, SIMPLY ANSWERED",
    title: "A little more",
    emphasis: "peace of mind.",
    items: [
      {
        _key: "delivery",
        question: "Where will you deliver?",
        answer:
          "We’re planning to begin in Andhra Pradesh and Telangana. The prototype accepts regional pincodes for testing; actual delivery coverage will be confirmed before launch.",
      },
      {
        _key: "once",
        question: "Can I order without a monthly plan?",
        answer:
          "Of course. Every oil is available as a one-time purchase. Choose a monthly plan only when it suits your kitchen.",
      },
      {
        _key: "monthly",
        question: "How does the monthly ritual work?",
        answer:
          "Choose an oil and bottle size, then select monthly delivery in the product details. This prototype shows a 5% saving. It does not create a payment mandate or charge you.",
      },
      {
        _key: "demo",
        question: "Is this store accepting real orders?",
        answer:
          "This is a design prototype. All products, claims, packaging and prices are examples. Checkout creates a demo order on this browser only; no money is collected and nothing is shipped.",
      },
    ],
  },
  videos: {
    title: "See the care behind every bottle.",
    description: "A closer look at our people, process and packing.",
  },
  closing: {
    title: "A good meal starts with a little care.",
    buttonLabel: "Bring some home",
  },
};

export type WebsiteSettings = typeof defaultSettings;
export type WebsiteHome = typeof defaultHome & {
  hero: typeof defaultHome.hero & { imageUrl?: string; imageAlt?: string };
};
export type TrustVideo = {
  _id: string;
  title: string;
  caption?: string | null;
  videoUrl: string;
  posterUrl?: string;
  captionsUrl?: string;
};
export type WebsiteContent = {
  settings: WebsiteSettings;
  home: WebsiteHome;
  videos: TrustVideo[];
};
