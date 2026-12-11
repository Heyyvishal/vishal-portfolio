export const site = {
  name: "Vishal S",
  firstName: "Vishal",
  wordmark: "VISHAL",
  role: "Web Developer & Designer",
  location: "Chennai, India",
  email: "svishal0820@gmail.com",
  phoneDisplay: "+91 73389 69296",
  phoneHref: "tel:+917338969296",
  whatsapp: "https://wa.me/917338969296",
  github: "https://github.com/Heyyvishal",
  linkedin: "https://www.linkedin.com/in/vishal-s-03ba21302/",
  year: "2026",
  availability: "Available for select projects",
  resumeUrl: "/vishal-s-resume.pdf",
  intro:
    "I design and build fast, expressive websites and web applications — turning ideas into interfaces that feel as good as they work.",
  heroLines: ["DEVELOPER", "PORTFOLIO"],
} as const;

export const navLinks = [
  { href: "#work", label: "Work", index: "01" },
  { href: "#about", label: "About", index: "02" },
  { href: "#skills", label: "Skills", index: "03" },
  { href: "#contact", label: "Contact", index: "04" },
] as const;

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  id: string;
  number: string;
  name: string;
  nameLines: string[];
  category: string;
  summary: string;
  description: string;
  year: string;
  tech: string[];
  highlights: string[];
  cover: ProjectImage;
  coverFit?: "cover" | "contain";
  gallery: ProjectImage[];
  liveUrl: string | null;
  repoUrl: string | null;
  tone: "red" | "cream" | "charcoal";
};

export const projects: Project[] = [
  {
    id: "prabhas-kitchen",
    number: "01",
    name: "Prabhas Kitchen",
    nameLines: ["PRABHAS", "KITCHEN"],
    category: "Restaurant website redesign",
    summary:
      "A bold, appetite-first redesign for a South Indian restaurant, built to put signature dishes and the dining experience front and centre.",
    description:
      "A full redesign and rebuild for a family-run South Indian restaurant in KK Nagar, Chennai. The site leads with food photography, lays out the signature menu clearly and makes it effortless to call, message or find the restaurant on a phone. Built as a fast, hand-coded site with no framework weight.",
    year: "2026",
    tech: ["HTML", "CSS", "JavaScript"],
    highlights: [
      "Editorial hero composition",
      "Mobile-first menu presentation",
      "Call and WhatsApp actions",
      "Location and hours up front",
    ],
    cover: {
      src: "/projects/prabhas-kitchen-desktop.png",
      alt: "Prabhas Kitchen website homepage with the headline and hero food photography",
      width: 1440,
      height: 2200,
    },
    gallery: [
      {
        src: "/projects/prabhas-kitchen-desktop.png",
        alt: "Full Prabhas Kitchen website layout",
        width: 1440,
        height: 2200,
      },
    ],
    liveUrl: null,
    repoUrl: null,
    tone: "red",
  },
  {
    id: "oozzy-desserts",
    number: "02",
    name: "Oozzy Desserts",
    nameLines: ["OOZZY", "DESSERTS"],
    category: "Desserts website",
    summary:
      "A warm, dessert-led brand site for a Chennai patisserie — rich photography, a clear menu and a frictionless path to visit.",
    description:
      "A Next.js site for a premium dessert shop in Valasaravakkam, Chennai. The design leans on soft food photography, generous spacing and a clear menu of signature desserts. Reviews, opening hours, directions and WhatsApp ordering are all one tap away, with a fully responsive layout from phone to desktop.",
    year: "2026",
    tech: ["Next.js", "React", "Tailwind CSS"],
    highlights: [
      "Signature dessert showcase",
      "Review and gallery sections",
      "Directions and visit details",
      "Responsive across screen sizes",
    ],
    cover: {
      src: "/projects/oozzy-desserts-desktop.png",
      alt: "Oozzy Desserts website homepage with a Korean cheese bun hero image",
      width: 1440,
      height: 2200,
    },
    gallery: [
      {
        src: "/projects/oozzy-desserts-desktop.png",
        alt: "Oozzy Desserts website desktop layout",
        width: 1440,
        height: 2200,
      },
      {
        src: "/projects/oozzy-desserts-mobile.png",
        alt: "Oozzy Desserts website on a mobile screen",
        width: 430,
        height: 1400,
      },
    ],
    liveUrl: null,
    repoUrl: null,
    tone: "cream",
  },
  {
    id: "qasr-mandi",
    number: "03",
    name: "Qasr Mandi",
    nameLines: ["QASR", "MANDI"],
    category: "Restaurant website",
    summary:
      "An atmospheric site for an Arabian mandi restaurant, built around slow-cooked food photography, a rich menu and direct enquiries.",
    description:
      "A cinematic restaurant website for Qasr Mandhi in Maduravoyal, Chennai. The experience is built around the drama of mandi cooked in a sealed pit: dark, warm imagery, oversized type and a menu that lets the food lead. A structured enquiry flow and clear location details make it easy to plan a visit.",
    year: "2026",
    tech: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    highlights: [
      "Cinematic food photography",
      "Full menu presentation",
      "Structured enquiry flow",
      "Location, hours and contact",
    ],
    cover: {
      src: "/projects/qasr-hero-restaurant.jpg",
      alt: "Qasr Mandi restaurant interior with warm lighting",
      width: 2000,
      height: 1333,
    },
    gallery: [
      {
        src: "/projects/qasr-hero-restaurant.jpg",
        alt: "Qasr Mandi restaurant interior",
        width: 2000,
        height: 1333,
      },
      {
        src: "/projects/qasr-hero-mandi-plate.jpg",
        alt: "Mandi plate served at Qasr Mandi",
        width: 1800,
        height: 1800,
      },
      {
        src: "/projects/qasr-menu-mandi.jpg",
        alt: "Mandi dish from the Qasr Mandi menu",
        width: 1200,
        height: 1200,
      },
      {
        src: "/projects/qasr-menu-al-fahm.jpg",
        alt: "Al Fahm grilled chicken from the Qasr Mandi menu",
        width: 1200,
        height: 1800,
      },
      {
        src: "/projects/qasr-menu-shawaya.jpg",
        alt: "Shawaya dish from the Qasr Mandi menu",
        width: 1200,
        height: 800,
      },
      {
        src: "/projects/qasr-about-spread.jpg",
        alt: "A spread of Arabian dishes at Qasr Mandi",
        width: 1400,
        height: 1400,
      },
    ],
    liveUrl: null,
    repoUrl: null,
    tone: "charcoal",
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    index: "01",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend & data",
    index: "02",
    items: ["Prisma", "PostgreSQL", "MySQL", "MongoDB", "Python", "SQL"],
  },
  {
    title: "Tools & analytics",
    index: "03",
    items: ["Git", "GitHub", "Power BI", "Pandas", "NumPy", "VS Code"],
  },
] as const;

export const capabilities = [
  {
    number: "01",
    title: "Business websites",
    description:
      "Credible, fast, multi-page websites that make a business easy to understand and easy to contact.",
  },
  {
    number: "02",
    title: "Full-stack applications",
    description:
      "Dashboards, portals and internal tools with real data, authentication and role-based access.",
  },
  {
    number: "03",
    title: "Responsive frontend",
    description:
      "Interfaces that hold their composition from wide desktop down to a small phone screen.",
  },
  {
    number: "04",
    title: "Database-backed products",
    description:
      "Relational data modelling and APIs using Prisma, PostgreSQL and MySQL.",
  },
  {
    number: "05",
    title: "UI & interaction",
    description:
      "Motion, typography and detail work that make a product feel considered rather than templated.",
  },
] as const;

export const marqueeWords = [
  "Web development",
  "Interfaces",
  "Full-stack",
  "Design engineering",
  "Responsive",
  "Interaction",
] as const;
