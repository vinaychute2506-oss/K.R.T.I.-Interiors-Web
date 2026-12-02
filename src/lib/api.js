import { fetchPublishedProjects, fetchPublishedProjectBySlug } from './portfolioApi';

export const SITE_SETTINGS = {
  title: "K.R.T.I. Interior & Turnkey Contracting Co.",
  description: "Premier interior contracting and bespoke architectural firm. Residential luxury, corporate offices, and complete turnkey execution with guaranteed milestone delivery.",
};

export const SERVICES = [
  {
    title: "Residential Interiors",
    slug: "residential-interiors",
    description: "Bespoke home interiors featuring smart layouts, custom master suites, modular kitchens, and premium wardrobe units fabricated in our dedicated production factories.",
    backgroundImage: "/images/residential_hero.png",
    icon: "Home"
  },
  {
    title: "Commercial Interiors",
    slug: "commercial-interiors",
    description: "Corporate workspaces, cafes, visual showrooms, and experience centers designed to optimize user paths, brand identity, and long-term durability.",
    backgroundImage: "/images/commercial_hero.png",
    icon: "Building"
  },
  {
    title: "Turnkey Renovation Solutions",
    slug: "turnkey-renovations",
    description: "Complete apartment and villa transformations including masonry re-structuring, plumbing revisions, modular fit-out, and premium detailing.",
    backgroundImage: "/images/turnkey_hero_after.png",
    icon: "Hammer"
  },
  {
    title: "Bespoke Furniture Joinery",
    slug: "bespoke-furniture-joinery",
    description: "Custom-made luxury furniture pieces, built-in cabinetry, and specialized woodwork crafted by master carpenters using premium materials.",
    backgroundImage: "/images/commercial_hero.png",
    icon: "Sofa"
  }
];

// CONCEPT IMAGERY & DEMO PORTFOLIO — Replace with verified K.R.T.I. project photography and details after client approval
export const PROJECTS = [
  {
    title: "Vihaan Heart & Super Specialty Hospital",
    slug: "vihaan-heart-super-specialty-hospital",
    featuredImage: "/images/krti-healthcare-lobby.jpg",
    projectType: "Healthcare",
    category: "Commercial",
    content: "Vihaan Heart & Super Specialty Hospital was envisioned as a modern healthcare facility that combines advanced medical infrastructure with patient-centric design principles. Spanning over 42,000 square feet, the project focused on creating a welcoming and stress-free environment while maintaining the highest standards of functionality, hygiene, and operational efficiency.<br/><br/>The design strategy emphasized intuitive wayfinding, natural lighting, spacious waiting lounges, premium consultation areas, and highly optimized clinical spaces. Every department was carefully planned to ensure seamless movement of patients, staff, and medical equipment while enhancing the overall healthcare experience.<br/><br/>The project incorporates modern finishes, durable materials, antimicrobial surfaces, and energy-efficient systems to create a healthcare environment that is both aesthetically refined and operationally sustainable.",
    projectFields: {
      projecttype: "Commercial",
      location: "Mumbai, Maharashtra",
      timeline: "14 Months",
      client: "Vihaan Healthcare Group",
      image1: "/images/vihaan-hospital-featured.jpg",
      image2: "/images/vihaan-hospital-lobby.jpg",
      image3: "/images/vihaan-hospital-corridor.jpg",
      image4: "/images/vihaan-hospital-before.jpg",
    },
    serviceTypes: ["Commercial", "Turnkey"]
  },
  {
    title: "Indiabulls Corporate Office",
    slug: "indiabulls-corporate-office",
    featuredImage: "/images/krti-commercial-office.jpg",
    projectType: "Corporate Office",
    category: "Commercial",
    content: "The Indiabulls Corporate Office project was designed to reflect the company's strong market presence, professional culture, and future-focused business vision. Spanning over 25,000 square feet, the workspace was planned to balance executive sophistication, employee productivity, and collaborative work environments.<br/><br/>The design incorporates premium materials, modern workspace planning, ergonomic solutions, and technology-enabled meeting areas. Open workstations, executive cabins, conference rooms, breakout zones, and client-facing spaces were strategically designed to create an efficient, inspiring, and high-performance workplace.",
    projectFields: {
      projecttype: "Commercial",
      location: "Lower Parel, Mumbai",
      timeline: "8 Months",
      client: "Indiabulls Housing Finance",
      image1: "/images/indiabulls-office-featured.jpg",
      image2: "/images/indiabulls-boardroom.jpg",
      image3: "/images/indiabulls-workspace.jpg",
      image4: "/images/indiabulls-office-before.jpg",
    },
    serviceTypes: ["Commercial"]
  },
  {
    title: "Aqua Retreat Falta, WB",
    slug: "aqua-retreat-falta-west-bengal",
    featuredImage: "/images/krti-residential-resort.jpg",
    projectType: "Residential / Resort",
    category: "Residential",
    content: "Aqua Retreat is a premium hospitality destination designed to offer guests a serene escape from urban life while embracing the natural beauty of Falta, West Bengal. Spread across 20,000 square feet, the project combines contemporary resort aesthetics with nature-inspired design elements to create an immersive relaxation experience.<br/><br/>The development features luxurious guest accommodations, landscaped outdoor spaces, wellness zones, recreational amenities, dining facilities, and waterfront-inspired experiences. The design philosophy focused on blending architecture with the surrounding environment while delivering comfort, elegance, and memorable guest experiences.",
    projectFields: {
      projecttype: "Residential",
      location: "Falta, West Bengal",
      timeline: "12 Months",
      client: "Aqua Retreat Group",
      image1: "/images/aqua-retreat-featured.jpg",
      image2: "/images/aqua-retreat-resort-view.jpg",
      image3: "/images/aqua-retreat-wellness-zone.jpg",
      image4: "/images/aqua-retreat-before.jpg",
    },
    serviceTypes: ["Residential", "Turnkey"]
  },
  {
    title: "Teo Lounge & Bar",
    slug: "teo-lounge-bar-punjabi-bagh",
    featuredImage: "/images/krti-hospitality-lounge.jpg",
    projectType: "Hospitality",
    category: "Commercial",
    content: "Teo Lounge & Bar was conceptualized as a premium nightlife and hospitality destination that combines sophisticated interiors, immersive ambiance, and modern luxury. Spread across 25,000 square feet in the heart of Punjabi Bagh, the venue was designed to deliver a memorable experience through its distinctive atmosphere, curated lighting, and high-end finishes.<br/><br/>The project features multiple seating experiences, a signature bar, VIP lounges, private dining areas, live entertainment zones, and dynamic social spaces. Every aspect of the project was carefully crafted to maximize guest comfort, operational efficiency, and visual impact while reinforcing the brand's premium identity.",
    projectFields: {
      projecttype: "Commercial",
      location: "Punjabi Bagh, New Delhi",
      timeline: "6 Months",
      client: "Teo Hospitality",
      image1: "/images/teo-lounge-featured.jpg",
      image2: "/images/teo-main-bar.jpg",
      image3: "/images/teo-vip-lounge.jpg",
      image4: "/images/teo-lounge-before.jpg",
    },
    serviceTypes: ["Commercial", "Turnkey"]
  }
];

export const SPONSORS = [
  { title: "6d technologies", featuredImage: "/logos/6d technologies.jpg" },
  { title: "Amiga Informatics", featuredImage: "/logos/Amiga Informatics.jpg" },
  { title: "Athira Technologies", featuredImage: "/logos/Athira Technologies.jpg" },
  { title: "Novel Office", featuredImage: "/logos/Novel Office.jpg" },
  { title: "Quickbill", featuredImage: "/logos/Quickbill.jpg" },
  { title: "adrenalin", featuredImage: "/logos/adrenalin.png" },
  { title: "amoeba", featuredImage: "/logos/amoeba.jpg" },
  { title: "askit", featuredImage: "/logos/askit.jpg" },
  { title: "bbsi", featuredImage: "/logos/bbsi.jpg" },
  { title: "bharatPe", featuredImage: "/logos/bharatPe.png" },
  { title: "dm consultancy", featuredImage: "/logos/dm consultancy.png" },
  { title: "funda space", featuredImage: "/logos/funda space.jpg" },
  { title: "indiabull housing finance", featuredImage: "/logos/indiabull housing finance.png" },
  { title: "innov", featuredImage: "/logos/innov.png" },
  { title: "intugine", featuredImage: "/logos/intugine.png" }
];

export const BLOG_POSTS = [
  {
    title: "The Rise of Minimalist Luxury in Modern Office Design",
    slug: "minimalist-luxury-office-design",
    excerpt: "Discover how top corporate spaces are blending stark minimalism with premium materials to foster productivity and well-being.",
    date: "July 12, 2026",
    featuredImage: "/images/indiabulls-office-featured.jpg"
  },
  {
    title: "Choosing the Right Materials for Turnkey Healthcare Projects",
    slug: "materials-turnkey-healthcare",
    excerpt: "An in-depth look at antimicrobial surfaces, seamless flooring, and durable wall claddings essential for modern hospitals.",
    date: "June 24, 2026",
    featuredImage: "/images/vihaan-hospital-featured.jpg"
  },
  {
    title: "Hospitality Design: Crafting the Perfect Guest Experience",
    slug: "hospitality-design-guest-experience",
    excerpt: "From acoustic planning to ambient lighting, learn how the right interior design choices transform a lounge or bar into a destination.",
    date: "May 18, 2026",
    featuredImage: "/images/teo-lounge-featured.jpg"
  }
];

// --- API Helper Functions ---

export async function getHomePage() {
  return {
    title: SITE_SETTINGS.title,
    description: SITE_SETTINGS.description,
  };
}

export async function getProjects(limit = null) {
  const dbProjects = await fetchPublishedProjects();
  const source = dbProjects.length > 0
    ? dbProjects
    : PROJECTS.map(p => ({ ...p, isConcept: true }));
  if (limit) return source.slice(0, limit);
  return source;
}

export async function getProjectBySlug(slug) {
  const dbProject = await fetchPublishedProjectBySlug(slug);
  if (dbProject) return dbProject;

  // Fallback to local concept portfolio only when DB has no published projects
  const dbProjects = await fetchPublishedProjects();
  if (dbProjects.length === 0) {
    const local = PROJECTS.find(p => p.slug === slug);
    return local ? { ...local, isConcept: true } : null;
  }
  return null;
}

export async function getServices() {
  return SERVICES;
}

export async function getServiceBySlug(slug) {
  return SERVICES.find(s => s.slug === slug) || null;
}

export async function getSponsors() {
  return SPONSORS;
}

export async function getBlogPosts() {
  return BLOG_POSTS;
}
