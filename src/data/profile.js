import { metrics } from "./metrics.js";

export const profile = {
  name: "Abubaker Chughtai",
  firstName: "Abubaker",
  lastName: "Chughtai",
  title: metrics.positioning.roleTitle,
  tagline: "Next.js · TypeScript · Supabase · PostgreSQL",
  pitch: metrics.positioning.heroHeadline,
  subline:
    "Full-stack engineer and product builder in Lahore. Creator of BuildCalcs, Co-Founder & Technical Lead at SchoolOS AI, and Co-Founder & Product Lead at SkyBizz Technologies.",
  location: "Lahore, Punjab, Pakistan",
  phone: "0323 1011927",
  phoneHref: "tel:+923231011927",
  email: "mabubakerchughtai120@gmail.com",
  linkedin: "https://www.linkedin.com/in/abubaker-chughtai-a386aa337",
  github: "https://github.com/abubaker-chughtai",
  facebook: "https://www.facebook.com/share/18eg42Yd5H/",
  instagram: "https://www.instagram.com/abubakerchughtai07",
  cofounderName: "Muhammad Aazib Shahbaz",
  cofounderUrl: "https://aazibshahbaz.me",
  siteUrl: "https://abubakerchughtai.me/",
  photoAvifUrl: `${import.meta.env.BASE_URL}abubaker-profile.avif`,
  photoUrl: `${import.meta.env.BASE_URL}abubaker-profile.webp`,
  photoWidth: 819,
  photoHeight: 1024,
  resumeUrl: `${import.meta.env.BASE_URL}Abubaker-Chughtai-Resume.pdf`,
  bio: `I’m a full-stack engineer and product builder in Lahore focused on reliable software for practical business and DIY workflows. I created BuildCalcs, a live public platform of ${metrics.buildcalcs.calculators} free home-improvement calculators and ${metrics.buildcalcs.guides} guides; I co-founded SchoolOS AI, where I lead technical architecture, testing, and deployment ahead of its first school pilot; and I co-founded SkyBizz Technologies with Muhammad Aazib Shahbaz, where I lead product across SkyBizz Desktop and SkyBizz Cloud. Alongside shipping software, I am completing a BS in Software Engineering at the University of Management and Technology (UMT), Lahore.`,
  focus: [
    "Reliable full-stack products with Next.js, TypeScript, Supabase, and PostgreSQL",
    "SaaS architecture and ERP workflow design grounded in real business operations",
    "Automated testing, accessibility, and fast static/edge web delivery",
  ],
};

export const stats = [
  { value: String(metrics.buildcalcs.calculators), label: "Live calculators on BuildCalcs" },
  { value: "02", label: "Companies co-founded" },
  { value: metrics.buildcalcs.unitTestsFormatted, label: "Automated unit tests on BuildCalcs" },
];
