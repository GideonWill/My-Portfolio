import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaTimes, FaEye } from "react-icons/fa";
import { useEffect, useState, useRef } from "react";
import CinematicHero from "../components/CinematicHero";

const projects = [
  {
    title: "FarmersHaus",
    description:
      "A fresh produce storefront connecting local farmers with customers through an easy-to-browse online experience.",
    techStack: ["Web Development", "Responsive Design", "E-commerce"],
    demoLink: "https://farmershausorg.vercel.app/",
    image: "/images/farmershaus-cover.png",
    color: "bg-emerald-50 dark:bg-emerald-900/20",
    category: "Web Development",
    featured: true,
    hasLiveDemo: true,
  },
  {
    title: "Prive Ghana",
    description:
      "A live digital project for Prive Ghana. Visit the website to explore the complete experience.",
    techStack: ["Web Development", "Responsive Design"],
    demoLink: "https://priveghana.com",
    image: "/images/prive.jpeg",
    imageFit: "contain",
    color: "bg-slate-50 dark:bg-slate-900/20",
    category: "Web Development",
    featured: true,
    hasLiveDemo: true,
  },
  {
    title: "ENA Ointing Ltd",
    description:
      "A Ghanaian technology company website presenting custom software, web and mobile apps, cloud, and AI solutions.",
    techStack: ["Web Development", "Responsive Design", "Digital Products"],
    demoLink: "https://www.enaointingltd.com/",
    image: "/images/enaointingltd-hero.jpg",
    color: "bg-emerald-50 dark:bg-emerald-900/20",
    category: "Web Development",
    featured: true,
    hasLiveDemo: true,
  },
  // Graphic Design Projects
  {
    title: "Prive Ghana Campaign Design Collection",
    description:
      "A coordinated collection of Prive campaign artwork spanning pharmacy services, discreet delivery, health education, and the Safe Ghana education partnership.",
    techStack: ["Campaign Design", "Social Media Design", "Co-branding"],
    image: "/images/prive-safe-ghana-campaign.jpg",
    imageFit: "contain",
    imageBackground: "#8f0b49",
    color: "bg-gradient-to-br from-pink-50 to-sky-50 dark:from-pink-900/20 dark:to-sky-900/20",
    category: "Graphic Design",
    featured: true,
    showPreview: false,
    client: "Prive Ghana and Safe Ghana",
    role: "Graphic Designer",
    year: "Not specified",
    contribution:
      "Designed the submitted campaign artwork across pharmacy services, discreet delivery, health education, and the Prive–Safe Ghana partnership.",
    gallery: [
      { src: "/images/prive-safe-ghana-campaign.jpg", alt: "Prive and Safe Ghana education partnership campaign" },
      { src: "/images/prive-pharmacist-chat.jpg", alt: "Prive pharmacist chat campaign" },
      { src: "/images/prive-pharmacy-essentials.jpg", alt: "Prive pharmacy essentials delivery campaign" },
      { src: "/images/prive-licensed-pharmacies.jpg", alt: "Prive licensed pharmacy network campaign" },
      { src: "/images/prive-learn-real-answers.jpg", alt: "Prive Learn real answers campaign" },
      { src: "/images/prive-safe-ghana-partner-announcement.jpg", alt: "Prive and Safe Ghana education partnership announcement" },
      { src: "/images/prive-discreet-delivery.jpg", alt: "Prive discreet delivery campaign" },
    ],
  },
  {
    title: "The Church of Pentecost — Appreciation Citations",
    description:
      "A coordinated series of personalized appreciation citations recognizing the service and leadership of officers in the English Assembly, WHD, Kasoa Area.",
    techStack: ["Citation Design", "Print Design", "Typography", "Personalized Collateral"],
    image: "/images/cop-citation-elder-david-dotse.png",
    imageFit: "contain",
    imageBackground: "#f7f7f2",
    color: "bg-gradient-to-br from-amber-50 to-green-50 dark:from-amber-900/20 dark:to-green-900/20",
    category: "Graphic Design",
    featured: true,
    showPreview: false,
    client: "The Church of Pentecost — English Assembly, WHD, Kasoa Area",
    role: "Graphic Designer",
    year: "Not specified",
    contribution:
      "Created a consistent citation layout and personalized each piece with the honoree’s name, portrait, role, and message of appreciation.",
    gallery: [
      { src: "/images/cop-citation-elder-david-dotse.png", alt: "Citation honoring Elder David Dotse" },
      { src: "/images/cop-citation-dcns-jessica-appiah.png", alt: "Citation honoring DCNS Jessica Appiah" },
      { src: "/images/cop-citation-elder-lewis-ogunu.png", alt: "Citation honoring Elder Lewis Ogunu" },
      { src: "/images/cop-citation-elder-edmund-afoakwah.png", alt: "Citation honoring Elder Edmund Afoakwah" },
      { src: "/images/cop-citation-elder-joshua-kpogo.png", alt: "Citation honoring Elder Joshua Kpogo" },
      { src: "/images/cop-citation-dcns-rita-kpogo.png", alt: "Citation honoring DCNS Rita Kpogo" },
      { src: "/images/cop-citation-elder-emmanuel-kpogo.png", alt: "Citation honoring Elder Emmanuel Kpogo" },
      { src: "/images/cop-citation-dcns-rachael-kpogo.png", alt: "Citation honoring DCNS Rachael Kpogo" },
      { src: "/images/cop-citation-elder-isaac-osae.png", alt: "Citation honoring Elder Isaac Osae" },
      { src: "/images/cop-citation-dcn-faith-awuah.png", alt: "Citation honoring DCN Faith Awuah" },
      { src: "/images/cop-citation-elder-clement-randy-brobbey.png", alt: "Citation honoring Elder Clement Randy Brobbey" },
      { src: "/images/cop-citation-mrs-rhoda-dotse.png", alt: "Citation honoring Mrs. Rhoda Dotse" },
    ],
  },
  {
    title: "De Margo Interior Contractors — Company Profile",
    description:
      "A 20-page editorial profile introducing De Margo’s services, milestones, project portfolio, awards, and locations.",
    techStack: ["Editorial Design", "Publication Layout", "Canva"],
    image: "/images/demargo-profile-page-01.jpg",
    imageFit: "contain",
    imageBackground: "#f3eee6",
    color: "bg-gradient-to-br from-amber-50 to-stone-50 dark:from-amber-900/20 dark:to-stone-900/20",
    category: "Graphic Design",
    featured: true,
    showPreview: false,
    client: "De Margo Interior Contractors",
    role: "Editorial Designer",
    year: "2026",
    pageCount: 20,
    pdfLink: "/documents/demargo-company-profile.pdf",
    contribution:
      "Designed the complete 20-page publication from A to Z, including the cover, editorial layouts, project features, awards, and contact pages.",
    gallery: [
      { src: "/images/demargo-profile-page-01.jpg", alt: "Cover of the De Margo company profile" },
      { src: "/images/demargo-profile-page-03.jpg", alt: "About De Margo and its services" },
      { src: "/images/demargo-profile-page-10.jpg", alt: "Selected institutional and residential projects" },
      { src: "/images/demargo-profile-page-14.jpg", alt: "Interior design editorial feature" },
      { src: "/images/demargo-profile-page-19.jpg", alt: "De Margo locations and contact page" },
    ],
  },
  {
    title: "De Margo Brand Awareness & Marketing",
    description:
      "A collection of social and promotional graphics for De Margo Interior Contractors, spanning service campaigns, seasonal messages, referrals, and community events.",
    techStack: ["Brand Awareness", "Social Media Design", "Campaign Design"],
    image: "/images/demargo-october-welcome.jpg",
    imageFit: "contain",
    imageBackground: "#fff4e8",
    color: "bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20",
    category: "Graphic Design",
    featured: true,
    showPreview: false,
    client: "De Margo Interior Contractors",
    role: "Graphic Designer",
    year: "2026",
    contribution:
      "Created 14 branded social and campaign graphics covering services, customer referrals, seasonal content, community events, and breast-cancer-awareness outreach.",
    gallery: [
      { src: "/images/demargo-october-welcome.jpg", alt: "De Margo October welcome-month campaign" },
      { src: "/images/demargo-breast-cancer-screening.jpg", alt: "De Margo breast cancer awareness screening announcement" },
      { src: "/images/demargo-dm-away.jpg", alt: "De Margo direct-message inquiry campaign" },
      { src: "/images/demargo-breast-cancer-promo.jpg", alt: "De Margo breast cancer awareness promotional mockup" },
      { src: "/images/demargo-exercise-hangout.jpg", alt: "De Margo exercise and hangout event flyer" },
      { src: "/images/demargo-monday-resilience.jpg", alt: "De Margo Monday resilient-spirit campaign" },
      { src: "/images/demargo-monday-service.jpg", alt: "De Margo Monday service-awareness campaign" },
      { src: "/images/demargo-monday-motivation.jpg", alt: "De Margo Monday motivation campaign" },
      { src: "/images/demargo-hello-monday.jpg", alt: "De Margo Hello Monday promotional graphic" },
      { src: "/images/demargo-december-welcome.jpg", alt: "De Margo December welcome greeting" },
      { src: "/images/demargo-peduase-hiking.jpg", alt: "De Margo Peduase Lodge hiking event flyer" },
      { src: "/images/demargo-after-sales-service.jpg", alt: "De Margo after-sales curtain service campaign" },
      { src: "/images/demargo-referral-campaign.jpg", alt: "De Margo customer referral campaign" },
      { src: "/images/demargo-we-are-active.jpg", alt: "De Margo interior services brand-awareness post" },
    ],
  },
  {
    title: "Goldbites Cakes Flyer",
    description:
      "Professional flyer design for Goldbites Cakes showcasing their delicious cake offerings with modern typography and clean layout.",
    techStack: ["Adobe Illustrator", "Adobe Photoshop", "Canva", "Typography", "Brand Design"],
    image: "/images/Goldbites Cakes Flyer.jpg",
    color: "bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20",
    category: "Graphic Design",
    featured: true,
    showPreview: false
  },
  {
    title: "Hair Haven Salon Flyer",
    description:
      "Eye-catching flyer design for Hair Haven Salon featuring their hair services and styling expertise.",
    techStack: ["Adobe Illustrator", "Adobe Photoshop", "Canva", "Print Design", "Event Branding"],
    image: "/images/Hair Haven Salon Flyer.jpg",
    color: "bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20",
    category: "Graphic Design",
    featured: true,
    showPreview: false
  },
  {
    title: "Levi Innovations Business Flyer",
    description:
      "Professional business flyer design for Levi Innovations with elegant typography and brand consistency.",
    techStack: ["Adobe Illustrator", "Canva", "Typography", "Brand Identity", "Print Design"],
    image: "/images/Levi Innovations Business Flyer.jpg",
    color: "bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20",
    category: "Graphic Design",
    showPreview: false
  },
  {
    title: "Luminous Sanitation Services",
    description:
      "Creative flyer design for Luminous Sanitation Services showcasing their cleaning and sanitation expertise.",
    techStack: ["Adobe Illustrator", "Canva", "Logo Design", "Brand Identity", "Vector Graphics"],
    image: "/images/Luminous Sanitation Services.jpg",
    color: "bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20",
    category: "Graphic Design",
    featured: true,
    showPreview: false
  },
  {
    title: "Luxe NYC Fashion Flyer",
    description:
      "Compelling fashion flyer design for Luxe NYC that captures the essence of luxury fashion and attracts customers.",
    techStack: ["Adobe Photoshop", "Adobe Illustrator", "Canva", "Typography", "Book Design"],
    image: "/images/Luxe NYC Fashion Flyer.jpg",
    color: "bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20",
    category: "Graphic Design",
    featured: true,
    showPreview: false
  },
  {
    title: "Mother's Day Celebration Flyer",
    description:
      "Heartwarming flyer design for Mother's Day celebration event with beautiful typography and warm colors.",
    techStack: ["Adobe Creative Suite", "Canva", "Print Design", "Marketing", "Brand Design"],
    image: "/images/Mother's Day Celebration Flyer.jpg",
    color: "bg-gradient-to-br from-teal-50 to-blue-50 dark:from-teal-900/20 dark:to-blue-900/20",
    category: "Graphic Design",
    showPreview: false
  },
  {
    title: "Rossy Father's Day Flyer",
    description:
      "Special flyer design for Rossy Father's Day celebration with masculine colors and elegant design elements.",
    techStack: ["Adobe Illustrator", "Canva", "Typography", "Event Design", "Print Design"],
    image: "/images/Rossy Father's Day Flyer.jpg",
    color: "bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20",
    category: "Graphic Design",
    featured: true,
    showPreview: false
  },
  {
    title: "Rossy Graduation Flyer",
    description:
      "Celebratory graduation flyer design for Rossy with academic colors and achievement-focused messaging.",
    techStack: ["Adobe Photoshop", "Canva", "Typography", "Event Branding", "Print Design"],
    image: "/images/Rossy Graduation Flyer.jpg",
    color: "bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20",
    category: "Graphic Design",
    featured: true,
    showPreview: false
  },
  {
    title: "Tiny Trends Children's Store",
    description:
      "Playful flyer design for Tiny Trends children's store with vibrant colors and child-friendly design elements.",
    techStack: ["Adobe Illustrator", "Canva", "Color Theory", "Children's Design", "Brand Identity"],
    image: "/images/Tiny Trends Children's Store.jpg",
    color: "bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20",
    category: "Graphic Design",
    showPreview: false
  },
  {
    title: "Web Design Services Flyer",
    description:
      "Professional flyer design for web design services showcasing technical expertise and modern design approach.",
    techStack: ["Adobe Creative Suite", "Canva", "Web Design", "Marketing", "Brand Design"],
    image: "/images/Web Design Services Flyer.jpg",
    color: "bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20",
    category: "Graphic Design",
    featured: true,
    showPreview: false
  },
  {
    title: "Green Sphere Environmental Flyer",
    description:
      "Eco-friendly flyer design for Green Sphere environmental services with nature-inspired colors and messaging.",
    techStack: ["Adobe Illustrator", "Canva", "Environmental Design", "Typography", "Brand Identity"],
    image: "/images/Green Sphere Environmental Flyer.jpg",
    color: "bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20",
    category: "Graphic Design",
    showPreview: false
  },
  {
    title: "Authentic Smock Fashion Flyer",
    description:
      "Cultural fashion flyer design for Authentic Smock showcasing traditional Ghanaian clothing with modern appeal.",
    techStack: ["Adobe Photoshop", "Canva", "Cultural Design", "Fashion Branding", "Typography"],
    image: "/images/Authentic Smock Fashion Flyer.jpg",
    color: "bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20",
    category: "Graphic Design",
    featured: true,
    showPreview: false
  },
  {
    title: "ADAS Hub Technology Flyer",
    description:
      "Modern technology flyer design for ADAS Hub featuring their advanced driver assistance systems and tech solutions.",
    techStack: ["Adobe Illustrator", "Canva", "Technology Design", "Brand Identity", "Vector Graphics"],
    image: "/images/ADAS Hub Technology Flyer.jpg",
    color: "bg-gradient-to-br from-slate-50 to-gray-50 dark:from-slate-900/20 dark:to-gray-900/20",
    category: "Graphic Design",
    showPreview: false
  },
  {
    title: "Luminous Letterhead Design",
    description:
      "Professional letterhead design for Luminous Sanitation Services with clean typography and brand consistency.",
    techStack: ["Adobe Illustrator", "Canva", "Print Design", "Brand Identity", "Typography"],
    image: "/images/Letterhead Luminous.jpg",
    color: "bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20",
    category: "Graphic Design",
    featured: true,
    showPreview: false
  },
  {
    title: "Luminous Complementary Card",
    description:
      "Elegant complementary business card design for Luminous Sanitation Services with professional layout.",
    techStack: ["Adobe Illustrator", "Canva", "Print Design", "Brand Identity", "Typography"],
    image: "/images/Luminuos Complementary Card.jpg",
    color: "bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20",
    category: "Graphic Design",
    featured: true,
    showPreview: false
  },
  {
    title: "Honey Product Design",
    description:
      "Natural honey product packaging design with organic elements and premium visual appeal.",
    techStack: ["Adobe Illustrator", "Canva", "Product Design", "Packaging", "Brand Identity"],
    image: "/images/Honey.jpg",
    color: "bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20",
    category: "Graphic Design",
    featured: true,
    showPreview: false
  },
  {
    title: "Pepper Spice Design",
    description:
      "Spicy pepper product design with vibrant colors and bold typography for food packaging.",
    techStack: ["Adobe Illustrator", "Canva", "Food Design", "Packaging", "Typography"],
    image: "/images/Pepper.jpg",
    color: "bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20",
    category: "Graphic Design",
    featured: true,
    showPreview: false
  },
  {
    title: "Rice Product Design",
    description:
      "Premium rice product packaging design with clean, elegant layout and natural color scheme.",
    techStack: ["Adobe Illustrator", "Canva", "Food Design", "Packaging", "Brand Identity"],
    image: "/images/Rice.jpg",
    color: "bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20",
    category: "Graphic Design",
    featured: true,
    showPreview: false
  },
  {
    title: "Interior & Exterior Design",
    description:
      "Comprehensive interior and exterior design showcase featuring modern architectural concepts.",
    techStack: ["Adobe Photoshop", "Canva", "Architecture", "3D Design", "Visualization"],
    image: "/images/Int and Ext deco.jpg",
    color: "bg-gradient-to-br from-slate-50 to-gray-50 dark:from-slate-900/20 dark:to-gray-900/20",
    category: "Graphic Design",
    featured: true,
    showPreview: false
  },
  // Logo Design Projects
  {
    title: "NOVÉRA ESTATES Logo",
    description:
      "Luxurious real estate company logo featuring a sophisticated 3D golden 'N' symbol with elegant typography.",
    techStack: ["Adobe Illustrator", "Canva", "3D Design", "Typography", "Brand Identity"],
    image: "/images/Novera.jpg",
    color: "bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20",
    category: "Logo Design",
    featured: true,
    showPreview: false
  },
  {
    title: "Green Sphere Logo",
    description:
      "Environmental services logo featuring a vibrant 3D green sphere with nature-inspired leaf elements.",
    techStack: ["Adobe Illustrator", "Canva", "3D Design", "Environmental Branding", "Vector Graphics"],
    image: "/images/Greensphere Logo.jpg",
    color: "bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20",
    category: "Logo Design",
    featured: true,
    showPreview: false
  },
  {
    title: "iOWNA HOMES Logo",
    description:
      "Real estate company logo with stylized building silhouettes and modern typography design.",
    techStack: ["Adobe Illustrator", "Architectural Design", "Typography", "Brand Identity"],
    image: "/images/iowna.jpg",
    color: "bg-gradient-to-br from-brown-50 to-amber-50 dark:from-brown-900/20 dark:to-amber-900/20",
    category: "Logo Design",
    featured: true,
    showPreview: false
  },
  {
    title: "ELIANNA HOMES Logo",
    description:
      "Premium real estate logo with integrated house icon and E4H monogram in metallic silver and blue.",
    techStack: ["Adobe Illustrator", "Canva", "3D Design", "Luxury Branding", "Typography"],
    image: "/images/Elianna Homes.jpg",
    color: "bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900/20 dark:to-blue-900/20",
    category: "Logo Design",
    featured: true,
    showPreview: false
  },
  {
    title: "GIANTALL CONSTRUCTION Logo",
    description:
      "Construction company logo featuring a professional construction worker silhouette with clean typography.",
    techStack: ["Adobe Illustrator", "Industrial Design", "Typography", "Brand Identity"],
    image: "/images/giantall construction company ltd.jpg",
    color: "bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-900/20 dark:to-slate-900/20",
    category: "Logo Design",
    showPreview: false
  },
  {
    title: "MY PERSONAL SHOPPER Logo",
    description:
      "Personal shopping service logo with stylized hand holding shopping bag and integrated IV letters.",
    techStack: ["Adobe Illustrator", "Service Branding", "Typography", "Vector Graphics"],
    image: "/images/MyPersonalShopper.jpg",
    color: "bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20",
    category: "Logo Design",
    featured: true,
    showPreview: false
  },
  {
    title: "ROMAB AgriConsult Logo",
    description:
      "Agricultural consulting logo featuring a stylized tree with green leaves and professional typography.",
    techStack: ["Adobe Illustrator", "Agricultural Branding", "Nature Design", "Typography"],
    image: "/images/RomabAgriConsult.jpg",
    color: "bg-gradient-to-br from-green-50 to-lime-50 dark:from-green-900/20 dark:to-lime-900/20",
    category: "Logo Design",
    showPreview: false
  },
  {
    title: "MJAP Logo",
    description:
      "Elegant metallic logo design with stylized MJAP letters featuring 3D embossed effect and luxury aesthetic.",
    techStack: ["Adobe Illustrator", "Canva", "3D Design", "Metallic Effects", "Typography"],
    image: "/images/Mjap.jpg",
    color: "bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20",
    category: "Logo Design",
    featured: true,
    showPreview: false
  },
  {
    title: "Ephytech Logo",
    description:
      "Modern technology company logo featuring sleek typography and contemporary design elements.",
    techStack: ["Adobe Illustrator", "Canva", "Technology Branding", "Typography", "Vector Graphics"],
    image: "/images/Ephytech logo.png",
    color: "bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20",
    category: "Logo Design",
    featured: true,
    showPreview: false
  },
  {
    title: "Goldbites Logo",
    description:
      "Delicious bakery logo design featuring golden elements and appetizing visual appeal.",
    techStack: ["Adobe Illustrator", "Canva", "Food Branding", "Typography", "Vector Graphics"],
    image: "/images/Goldbites Logo.png",
    color: "bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20",
    category: "Logo Design",
    featured: true,
    showPreview: false
  },
  // Web Development Projects
  {
    title: "Demargo Interior Contractors",
    description:
      "Professional interior decor company website showcasing elegant design solutions and comprehensive interior decoration services.",
    techStack: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    demoLink: "https://demargointerior.com",
    image: "/images/Demargo Logo.jpg",
    imageFit: "contain",
    color: "bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20",
    category: "Web Development",
    featured: true,
    hasLiveDemo: true,
  },
  {
    title: "AMB360 Cleaning Agency",
    description:
      "Modern cleaning services agency website offering professional cleaning solutions with a clean, user-friendly interface.",
    techStack: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    demoLink: "https://amb360cleaning.com",
    image: "/images/amb360 logo.png",
    imageFit: "contain",
    color: "bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20",
    category: "Web Development",
    featured: true,
    hasLiveDemo: true,
  },
  {
    title: "Rossy's Enterprise Gifts & More",
    description:
      "An online storefront for thoughtful gifts and more, designed to make browsing and shopping easy.",
    techStack: ["E-commerce", "Responsive Design"],
    demoLink: "https://rossy-s-enterprise.vercel.app/",
    image: "/images/rossys logo.png",
    imageFit: "contain",
    imageBackground: "#fff",
    color: "bg-white",
    category: "Web Development",
    featured: true,
    hasLiveDemo: true,
  },
  {
    title: "Our Help Paige Foundation",
    description:
      "Nonprofit foundation website dedicated to supporting individuals with disabilities and promoting accessibility and inclusion in the community.",
    techStack: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    demoLink: "https://ourhelppaige.org",
    image: "/images/ourhelppaige-logo.png",
    color: "bg-gradient-to-br from-blue-50 to-teal-50 dark:from-blue-900/20 dark:to-teal-900/20",
    category: "Web Development",
    featured: true,
  },
  {
    title: "Let's Buy",
    description:
      "A modern e-commerce platform with advanced search and filtering capabilities.",
    techStack: ["React", "Node.js", "MongoDB", "Express"],
    githubLink: "https://github.com/GideonWill/LetsBuy",
    demoLink: "https://letsbuy-demo.com",
    showLiveDemo: false,
    image: "/images/let'sbuy.jpg",
    color: "bg-blue-50 dark:bg-blue-900/20",
    category: "Web Development",
    showPreview: false
  },
  {
    title: "Hop and Shop",
    description:
      "A modern e-commerce website with product browsing, shopping cart, and checkout features.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand"],
    githubLink: "https://github.com/GhOsCoDeR/HopAndShop_main.git",
    demoLink: "https://hopandshop-demo.com",
    showLiveDemo: false,
    image: "/images/hopandshop.jpg",
    color: "bg-red-50 dark:bg-red-900/20",
    category: "Web Development",
    showPreview: false
  },
  {
    title: "Mosaic Grove",
    description:
      "A community-driven platform for sustainable agriculture and empowering communities in Ghana.",
    techStack: ["React", "Firebase", "Tailwind CSS"],
    githubLink: "https://github.com/GideonWill/Mosaic-Grove.git",
    demoLink: "https://mosaicgrove.netlify.app/",
    image: "/images/mosaic.jpg",
    color: "bg-purple-50 dark:bg-purple-900/20",
    category: "Web Development",
  },
  {
    title: "Jopee Travel & Tours UI",
    description: "User Interface of an Online Transportation Booking System.",
    techStack: ["Figma", "UI/UX", "Mobile App"],
    githubLink: "https://github.com/GideonWill/jopee-main.git",
    demoLink:
      "https://www.figma.com/design/FsS5t1BzVmUXiloU6pmzyG/Jopee-Booking-system-(Copy)?node-id=0-1&t=U2xMSeVwpwf0MhbJ-1",
    image: "/images/jopee.jpg",
    color: "bg-teal-50 dark:bg-teal-900/20",
    category: "UI Design",
    featured: true,
  },
  {
    title: "User Profile and Setting Screens UI",
    description:
      "Intuitive user-friendly interface for an Interior Decoration app.",
    techStack: ["Figma", "UI/UX", "Mobile App"],
    githubLink: "https://github.com/GideonWill/profile-ui",
    demoLink:
      "https://www.figma.com/design/04MHAFSA79Z9LxJs1RXnDJ/User-profile-%26-Settings-screen?node-id=0-1&t=VnmqFtv1vTLevqpn-1",
    image: "/images/userprofile.jpg",
    color: "bg-indigo-50 dark:bg-indigo-900/20",
    category: "UI Design",
    featured: true,
  },
  {
    title: "UI/UX Design Portfolio",
    description:
      "Comprehensive collection of modern UI/UX designs showcasing various mobile and web interfaces.",
    techStack: ["Figma", "Adobe XD", "UI/UX", "Prototyping"],
    image: "/images/uiux.png",
    color: "bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20",
    category: "UI Design",
    featured: true,
    showPreview: false,
    hidden: true
  },
  {
    title: "Smoothie App UI",
    description:
      "Fresh and vibrant mobile app interface for a smoothie ordering application with modern design elements.",
    techStack: ["Figma", "UI/UX", "Mobile App", "Food Tech"],
    image: "/images/smoothie.jpg",
    color: "bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20",
    category: "UI Design",
    featured: true,
    showPreview: false,
    hidden: true
  },
  {
    title: "Modern Dashboard UI",
    description:
      "Clean and professional dashboard interface design with intuitive navigation and data visualization.",
    techStack: ["Figma", "UI/UX", "Dashboard Design", "Data Visualization"],
    image: "/images/t6.jpg",
    color: "bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20",
    category: "UI Design",
    featured: true,
    showPreview: false,
    hidden: true
  },
  {
    title: "Mother and Child Hospital",
    description:
      "A healthcare management system for mother and child care facilities.",
    techStack: ["PHP", "MySQL", "JavaScript"],
    githubLink: "https://github.com/GideonWill/MCH.git",
    demoLink: "https://hospital-demo.com",
    showLiveDemo: false,
    image: "/images/mch.jpg",
    color: "bg-green-50 dark:bg-green-900/20",
    category: "Web Development",
  },
  {
    title: "Contact Management System",
    description:
      "Modern contact management application with advanced search and organization features.",
    techStack: ["React", "Node.js", "MongoDB", "Express"],
    image: "/images/contact.jpg",
    color: "bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20",
    category: "Web Development",
    featured: true,
    showPreview: false,
    hidden: true
  },
  {
    title: "Digital Portfolio Platform",
    description:
      "Professional portfolio platform with modern design and responsive layout for showcasing creative work.",
    techStack: ["React", "Tailwind CSS", "Vite", "JavaScript"],
    image: "/images/dv.jpg",
    color: "bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20",
    category: "Web Development",
    featured: true,
    showPreview: false,
    hidden: true
  },
  {
    title: "Corporate Website",
    description:
      "Professional corporate website with modern design and responsive layout for business presentation.",
    techStack: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    image: "/images/co.jpg",
    color: "bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-900/20 dark:to-slate-900/20",
    category: "Web Development",
    featured: true,
    showPreview: false,
    hidden: true
  },
  {
    title: "Smoothie App UI",
    description:
      "A user interface for a smoothie ordering and delivery application.",
    techStack: ["Figma", "UI/UX", "Mobile App"],
    githubLink: "https://github.com/GideonWill/smoothie-app",
    demoLink:
      "https://www.figma.com/design/ec0cIDGJJrXw0KfgQCCEPZ/Smoothies?t=VnmqFtv1vTLevqpn-1",
    image: "/images/smoothie.jpg",
    color: "bg-pink-50 dark:bg-pink-900/20",
    category: "UI Design",
    featured: true
  },
  {
    title: "Hot Gobe App UI",
    description:
      "Food service application focusing on beans-based cuisine delivery with intuitive ordering and tracking interface.",
    techStack: ["Figma", "UI/UX", "Mobile App", "Food Delivery"],
    githubLink: "https://github.com/GideonWill/hot-gob3",
    demoLink:
      "https://www.figma.com/design/nQpIDtKOBZ71syiV0jU0Tv/Hot-Gob3?t=U2xMSeVwpwf0MhbJ-1",
    image: "/images/gob3.jpg",
    color: "bg-amber-50 dark:bg-amber-900/20",
    category: "UI Design",
    featured: true,
  },
  {
    title: "RAKO FOODS",
    description: "A food delivery and restaurant management platform.",
    techStack: ["React", "Node.js", "PostgreSQL"],
    githubLink: "https://github.com/GideonWill/rakofoods",
    demoLink: "https://rakofoods.netlify.app/",
    showLiveDemo: false,
    image: "/images/rako.jpg",
    color: "bg-orange-50 dark:bg-orange-900/20",
    category: "Web Development",
  },
  {
    title: "Plex Travel & Cargo",
    description:
      "A comprehensive travel and cargo management system with booking capabilities and real-time tracking.",
    techStack: ["React", "Node.js", "Tailwind CSS", "Express"],
    githubLink: "https://github.com/GideonWill/Travel-and-Tour-.git",
    demoLink: "https://plextravelandcargo.netlify.app/",
    showLiveDemo: false,
    image: "/images/t6.jpg",
    color: "bg-cyan-50 dark:bg-cyan-900/20",
    category: "Web Development",
  },
];

const ProjectCard = ({ project, index, onImageClick }) => {
  const isUiDesign = project.category === "UI Design";
  const isGraphicDesign = project.category === "Graphic Design";
  const isLogoDesign = project.category === "Logo Design";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-[0_12px_36px_rgba(20,34,57,0.08)] transition-shadow duration-300 hover:shadow-[0_18px_48px_rgba(20,34,57,0.14)] dark:bg-gray-800"
    >
      <div className="absolute top-3 right-3 z-10 flex flex-col items-end gap-2">
        <span
          className={`rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-slate-800 shadow-sm backdrop-blur-md dark:bg-gray-900/85 dark:text-white ${isGraphicDesign ? "text-violet-700 dark:text-violet-300" : isLogoDesign ? "text-orange-700 dark:text-orange-300" : isUiDesign ? "text-indigo-700 dark:text-indigo-300" : "text-blue-700 dark:text-blue-300"}`}
        >
          {project.category}
        </span>
        {project.featured && (
          <span className="rounded-full bg-slate-900/85 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-white backdrop-blur-md dark:bg-white/90 dark:text-slate-900">
            Featured
          </span>
        )}
      </div>

      <div
        className={`projects-card-image relative overflow-hidden bg-slate-100 touch-target dark:bg-gray-700 ${project.image ? "cursor-pointer" : ""}`}
        onClick={() => project.image && onImageClick && onImageClick(project)}
      >
        {project.gallery?.length > 1 && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-slate-950/80 px-3 py-1.5 text-[11px] font-semibold text-white shadow-sm">
            {project.pageCount
              ? `${project.pageCount}-page profile`
              : `${project.gallery.length} designs`}
          </span>
        )}
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className={`h-full w-full ${isGraphicDesign || isUiDesign || isLogoDesign
              ? "object-contain bg-white p-4 dark:bg-gray-800"
              : project.imageFit === "contain"
              ? "object-contain"
              : "object-cover"
              } transform transition-[transform,filter] duration-700 group-hover:scale-[1.04] group-hover:blur-[1px]`}
            style={project.imageBackground ? { backgroundColor: project.imageBackground } : undefined}
            loading="lazy"
            decoding="async"
            onError={(e) => {
              e.target.src = "/images/front book cover.jpg";
            }}
          />
        ) : (
          <div className="portfolio-project-image-brand h-full">
            <span className="portfolio-project-brand">
              <strong>PRIVE</strong>
              <span>GHANA / DIGITAL EXPERIENCE</span>
            </span>
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="mb-2 text-lg font-semibold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-xl">
          {project.title}
        </h3>
        <p className="mb-5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-gray-300">
          {project.description}
        </p>
        <div className="mb-5 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 dark:bg-gray-700 dark:text-gray-200"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap gap-2">
          {project.githubLink &&
            project.title !== "User Profile and Setting Screens UI" &&
            project.title !== "Smoothie App UI" &&
            !isGraphicDesign && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 touch-target dark:bg-slate-700 dark:hover:bg-blue-600"
              >
                <FaGithub size={14} />
                <span>Code</span>
              </a>
            )}
          {project.demoLink && project.showLiveDemo !== false && (
            <a
              href={project.demoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-md bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 touch-target dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              <FaExternalLinkAlt size={12} />
              <span>{project.title === "Prive Ghana" ? "Visit Prive Ghana" : "Live Demo"}</span>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const visibleProjects = projects.filter((p) => !p.hidden);

const Projects = () => {
  const filters = ["Web Development", "UI Design", "Graphic Design", "Logo Design"];
  const [filter, setFilter] = useState(() => {
    const requestedFilter = new URLSearchParams(window.location.search).get("category");
    return filters.includes(requestedFilter) ? requestedFilter : "Web Development";
  });
  const filteredProjects = visibleProjects.filter(
    (project) => project.category === filter
  );
  const categoriesRef = useRef(null);
  const [startX, setStartX] = useState(0);
  const [currentCategoryIndex, setCurrentCategoryIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedGalleryImage, setSelectedGalleryImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [likedProjects, setLikedProjects] = useState(new Set());

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!selectedGalleryImage) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedGalleryImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedGalleryImage]);

  // Modal functions
  const openModal = (project) => {
    setSelectedProject(project);
    setSelectedGalleryImage(null);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedProject(null);
    setSelectedGalleryImage(null);
    setIsModalOpen(false);
    document.body.style.overflow = 'unset';
  };

  const toggleLike = (projectId) => {
    setLikedProjects(prev => {
      const newLiked = new Set(prev);
      if (newLiked.has(projectId)) {
        newLiked.delete(projectId);
      } else {
        newLiked.add(projectId);
      }
      return newLiked;
    });
  };

  // Handle touch swipe for category switching
  const handleTouchStart = (e) => {
    setStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    const endX = e.changedTouches[0].clientX;
    const diffX = startX - endX;

    // If swipe is significant enough (more than 50px)
    if (Math.abs(diffX) > 50) {
      if (diffX > 0) {
        // Swipe left - go to next category
        const nextIndex = Math.min(currentCategoryIndex + 1, filters.length - 1);
        setCurrentCategoryIndex(nextIndex);
        setFilter(filters[nextIndex]);
      } else {
        // Swipe right - go to previous category
        const prevIndex = Math.max(currentCategoryIndex - 1, 0);
        setCurrentCategoryIndex(prevIndex);
        setFilter(filters[prevIndex]);
      }
    }
  };

  const statCategoryMap = {
    "Flyers Designed": "Graphic Design",
    "Logos Created": "Logo Design",
    "Web Projects": "Web Development",
    "UI Designs": "UI Design"
  };

  const handleStatClick = (label) => {
    const category = statCategoryMap[label];
    if (!category) return;
    const index = filters.indexOf(category);
    setFilter(category);
    setCurrentCategoryIndex(index >= 0 ? index : 0);
    categoriesRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  // Handle swipe on project cards
  const handleCardSwipe = (info, project, index) => {
    // If swipe is significant enough
    if (Math.abs(info.offset.x) > 50) {
      // Could implement project navigation, details expansion, etc.
      console.log(`Swiped on project: ${project.title}`);
    }
  };

  return (
    <div className="portfolio-consistent-page portfolio-projects min-h-screen bg-gray-50 dark:bg-gray-900">
      <CinematicHero
        scene="projects-hero"
        eyebrow="Selected work / 2026"
        title="My Projects"
        description="A selection of digital products, web experiences, interfaces, and visual design work."
        ctaLabel="Browse selected projects"
        href="#projects-catalog"
      />

      {/* Statistics Section */}
      <div className="py-8 sm:py-12 bg-slate-50 dark:bg-gray-900 mobile-container">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mobile-spacing">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              A snapshot of my work
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Browse by discipline to explore projects in detail.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {[
              { label: "Flyers Designed", value: "18+", color: "from-purple-400 to-pink-500" },
              { label: "Logos Created", value: "11+", color: "from-orange-400 to-red-500" },
              { label: "Web Projects", value: "13+", color: "from-blue-400 to-cyan-500" },
              { label: "UI Designs", value: "8+", color: "from-indigo-400 to-purple-500" }
            ].map((stat, index) => (
              <motion.button
                key={stat.label}
                type="button"
                onClick={() => handleStatClick(stat.label)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-4 sm:p-6 bg-white dark:bg-gray-800 rounded-xl shadow-[0_8px_28px_rgba(20,34,57,0.07)] hover:shadow-[0_14px_36px_rgba(20,34,57,0.12)] transition-shadow duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-700 sm:mb-4 sm:h-16 sm:w-16">
                  <span className="text-lg sm:text-2xl font-bold text-white">{stat.value}</span>
                </div>
                <h3 className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-300 leading-tight">{stat.label}</h3>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Projects Section with Filter */}
      <div
        id="projects-catalog"
        className="py-10 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        {/* Category Filter */}
        <div
          ref={categoriesRef}
          className="mb-8 sm:mb-12 flex justify-center"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="inline-flex max-w-full flex-wrap justify-center gap-1 rounded-xl bg-white/80 p-1.5 shadow-[0_8px_28px_rgba(20,34,57,0.07)] backdrop-blur-lg dark:bg-gray-800">
            {filters.map((category, index) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`rounded-md px-3 py-2 text-xs font-medium transition-all duration-300 sm:px-4 md:px-6 md:py-2.5 sm:text-sm ${filter === category
                  ? "bg-blue-700 text-white shadow-md"
                  : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
                  }`}
                onClick={() => {
                  setFilter(category);
                  setCurrentCategoryIndex(index);
                }}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Mobile swipe instruction - only shown on small screens */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="md:hidden text-center mb-6 text-xs text-gray-500 dark:text-gray-400"
        >
          <p>Swipe left/right to change categories</p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {filteredProjects.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 col-span-full"
            >
              <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400">
                No projects found in this category.
              </p>
            </motion.div>
          ) : (
            filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                className="touch-pan-y"
                whileTap={{ scale: 0.98 }}
              >
                <ProjectCard project={project} index={index} onImageClick={openModal} />
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* Behance-style Detailed Project View */}
      {isModalOpen && selectedProject && (
        <div className="fixed inset-0 z-50 bg-gray-900 overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-16">
                {/* Left side - Profile and Title */}
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">GK</span>
                  </div>
                  <div>
                    <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {selectedProject.title}
                    </h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {selectedProject.category} • Portfolio Project
                    </p>
                  </div>
                </div>

                {/* Right side - Actions */}
                <div className="flex items-center space-x-3">
                  <button
                    onClick={closeModal}
                    className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                  >
                    <FaTimes size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 md:py-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
              {/* Main Image/Content Area */}
              <div className="lg:col-span-2">
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                  {selectedProject.gallery?.length > 0 ? (
                    <div className="p-4 sm:p-6 md:p-8">
                      <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">
                        {selectedProject.pageCount ? "Page Previews" : "Project Gallery"}
                      </h2>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
                        {selectedProject.gallery.map((image) => (
                          <figure
                            key={image.src}
                            className="overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-700"
                          >
                            <button
                              type="button"
                              className="block w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500"
                              aria-label={`View ${image.alt} full size`}
                              onClick={() => setSelectedGalleryImage(image)}
                            >
                              <img
                                src={image.src}
                                alt=""
                                className="h-auto w-full object-contain"
                                loading="lazy"
                              />
                            </button>
                            <figcaption className="px-3 py-2 text-sm text-gray-700 dark:text-gray-300">
                              {image.alt}
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="projects-modal-image-frame bg-gray-100 dark:bg-gray-700 flex items-center justify-center p-4 sm:p-6 md:p-8">
                      {selectedProject.image ? (
                        <img
                          src={selectedProject.image}
                          alt={selectedProject.title}
                          className="max-h-full max-w-full object-contain"
                          onError={(e) => {
                            e.target.src = "/images/front book cover.jpg";
                            e.target.alt = "Design placeholder";
                          }}
                        />
                      ) : (
                        <div className="portfolio-project-image-brand flex h-full w-full">
                          <span className="portfolio-project-brand">
                            <strong>PRIVE</strong>
                            <span>GHANA / DIGITAL EXPERIENCE</span>
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Project Description */}
                <div className="mt-4 sm:mt-6 md:mt-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 sm:p-6">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">
                    About This Project
                  </h2>
                  <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed mb-4 sm:mb-6">
                    {selectedProject.description}
                  </p>
                  {selectedProject.contribution && (
                    <div className="mb-4 sm:mb-6">
                      <h3 className="mb-2 text-base font-semibold text-gray-900 dark:text-white">
                        My Contribution
                      </h3>
                      <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                        {selectedProject.contribution}
                      </p>
                    </div>
                  )}

                  {/* Project Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-4 sm:pt-6 border-t border-gray-200 dark:border-gray-700">
                    <div className="text-center">
                      <div className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white">
                        {selectedProject.pageCount || selectedProject.gallery?.length || 1}
                      </div>
                      <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                        {selectedProject.pageCount
                          ? "Pages"
                          : selectedProject.gallery?.length
                          ? "Designs"
                          : "Project"}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white">
                        {selectedProject.techStack.length}
                      </div>
                      <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Technologies</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white">
                        {selectedProject.year || "2024"}
                      </div>
                      <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Year</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white">
                        {selectedProject.category === "Graphic Design" ? "Design" :
                          selectedProject.category === "Logo Design" ? "Branding" :
                            selectedProject.category === "UI Design" ? "Interface" : "Development"}
                      </div>
                      <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Category</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-4 sm:space-y-6">
                {/* Project Info */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 sm:p-6">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
                    Project Details
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Category</label>
                      <div className={`mt-1 px-3 py-1 rounded-full text-sm font-medium inline-block ${selectedProject.category === "Graphic Design"
                        ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white"
                        : selectedProject.category === "Logo Design"
                          ? "bg-gradient-to-r from-orange-500 to-red-500 text-white"
                          : selectedProject.category === "UI Design"
                            ? "bg-purple-500 text-white"
                            : "bg-blue-500 text-white"
                        }`}>
                        {selectedProject.category}
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Client</label>
                      <p className="mt-1 text-sm text-gray-900 dark:text-white">
                        {selectedProject.client || "Portfolio Showcase"}
                      </p>
                    </div>

                    {selectedProject.role && (
                      <div>
                        <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Role</label>
                        <p className="mt-1 text-sm text-gray-900 dark:text-white">
                          {selectedProject.role}
                        </p>
                      </div>
                    )}

                    <div>
                      <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Year</label>
                      <p className="mt-1 text-sm text-gray-900 dark:text-white">
                        {selectedProject.year || "2024"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Technologies */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Technologies Used
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Actions
                  </h3>
                  <div className="space-y-3">
                    {selectedProject.pdfLink && (
                      <a
                        href={selectedProject.pdfLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                      >
                        <FaExternalLinkAlt size={14} />
                        <span>Open full profile (PDF)</span>
                      </a>
                    )}
                    {selectedProject.githubLink && (
                      <a
                        href={selectedProject.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-700 transition-colors"
                      >
                        <FaGithub size={16} />
                        <span>View Code</span>
                      </a>
                    )}
                    {selectedProject.demoLink &&
                      selectedProject.showLiveDemo !== false && (
                      <a
                        href={selectedProject.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full flex items-center justify-center space-x-2 px-4 py-2 text-white rounded-md transition-colors ${selectedProject.category === "Graphic Design"
                          ? "bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600"
                          : selectedProject.category === "Logo Design"
                            ? "bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                            : "bg-blue-600 hover:bg-blue-500"
                          }`}
                      >
                        <FaExternalLinkAlt size={14} />
                        <span>{selectedProject.category === "Graphic Design" || selectedProject.category === "Logo Design" ? "View Design" : "Live Demo"}</span>
                      </a>
                    )}
                    <button
                      onClick={() => toggleLike(selectedProject.title)}
                      className={`w-full flex items-center justify-center space-x-2 px-4 py-2 border rounded-md transition-colors ${likedProjects.has(selectedProject.title)
                        ? "border-red-500 text-red-500 bg-red-50 dark:bg-red-900/20"
                        : "border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                        }`}
                    >
                      <svg className={`w-4 h-4 ${likedProjects.has(selectedProject.title) ? "fill-current" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      <span>{likedProjects.has(selectedProject.title) ? "Liked" : "Like Project"}</span>
                    </button>
                  </div>
                </div>

                {/* More Like This */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    More Like This
                  </h3>
                  <div className="space-y-3">
                    {visibleProjects.filter(p => p.category === selectedProject.category && p.title !== selectedProject.title).slice(0, 3).map((project) => (
                      <div
                        key={project.title}
                        className="flex cursor-pointer items-center space-x-3 rounded-lg p-2 transition-colors hover:bg-gray-50 dark:hover:bg-gray-700"
                        onClick={() => {
                          closeModal();
                          openModal(project);
                        }}
                      >
                        {project.image ? (
                          <img
                            src={project.image}
                            alt={project.title}
                            className="h-12 w-12 rounded-lg object-cover"
                            onError={(e) => {
                              e.target.src = "/images/front book cover.jpg";
                            }}
                          />
                        ) : (
                          <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-900 text-[8px] font-bold tracking-wider text-white">
                            PRIVE
                          </span>
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                            {project.title}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {project.category}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {selectedGalleryImage && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/95 p-4"
          onClick={() => setSelectedGalleryImage(null)}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Full-size preview: ${selectedGalleryImage.alt}`}
            className="relative flex max-h-full max-w-full flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedGalleryImage(null)}
              className="absolute -right-2 -top-2 z-10 rounded-full bg-white p-2 text-slate-900 shadow-lg transition-colors hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400 sm:right-0 sm:top-0"
              aria-label="Close full-size image"
              autoFocus
            >
              <FaTimes size={20} />
            </button>
            <img
              src={selectedGalleryImage.src}
              alt={selectedGalleryImage.alt}
              className="max-h-[82vh] max-w-full rounded-lg object-contain"
            />
            <p className="mt-3 text-center text-sm text-white">
              {selectedGalleryImage.alt}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
