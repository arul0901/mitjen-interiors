import heroDesktop480 from "../assets/home/hero-desktop-480.webp";
import heroDesktop768 from "../assets/home/hero-desktop-768.webp";
import heroDesktop1280 from "../assets/home/hero-desktop-1280.webp";
import heroDesktop1920 from "../assets/home/hero-desktop-1920.webp";
import heroMobile480 from "../assets/home/hero-mobile-480.webp";
import heroMobile768 from "../assets/home/hero-mobile-768.webp";
import heroSlide2 from "../assets/home/hero-slide-2.jpg";
import heroSlide3 from "../assets/home/hero-slide-3.jpg";
import heroSlide4 from "../assets/home/hero-slide-4.jpg";
import heroSlide5 from "../assets/home/hero-slide-5.jpg";

import roomLiving480 from "../assets/home/room-living-480.webp";
import roomLiving768 from "../assets/home/room-living-768.webp";
import roomLiving1280 from "../assets/home/room-living-1280.webp";

import roomKitchen480 from "../assets/home/room-kitchen-480.webp";
import roomKitchen768 from "../assets/home/room-kitchen-768.webp";
import roomKitchen1280 from "../assets/home/room-kitchen-1280.webp";

import roomBedroom480 from "../assets/home/room-bedroom-480.webp";
import roomBedroom768 from "../assets/home/room-bedroom-768.webp";
import roomBedroom1280 from "../assets/home/room-bedroom-1280.webp";

import roomWardrobe480 from "../assets/home/room-wardrobe-480.webp";
import roomWardrobe768 from "../assets/home/room-wardrobe-768.webp";
import roomWardrobe1280 from "../assets/home/room-wardrobe-1280.webp";

import roomDining480 from "../assets/home/room-dining-480.webp";
import roomDining768 from "../assets/home/room-dining-768.webp";
import roomDining1280 from "../assets/home/room-dining-1280.webp";

import roomStudy480 from "../assets/home/room-study-480.webp";
import roomStudy768 from "../assets/home/room-study-768.webp";
import roomStudy1280 from "../assets/home/room-study-1280.webp";

import projectPrithvi480 from "../assets/home/project-prithvi-480.webp";
import projectPrithvi768 from "../assets/home/project-prithvi-768.webp";
import projectPrithvi1280 from "../assets/home/project-prithvi-1280.webp";

import projectSampath480 from "../assets/home/project-sampath-480.webp";
import projectSampath768 from "../assets/home/project-sampath-768.webp";
import projectSampath1280 from "../assets/home/project-sampath-1280.webp";

import projectMahesh480 from "../assets/home/project-mahesh-detail-480.webp";
import projectMahesh768 from "../assets/home/project-mahesh-detail-768.webp";
import projectMahesh1280 from "../assets/home/project-mahesh-detail-1280.webp";

import spaceFoyer480 from "../assets/home/space-foyer-480.webp";
import spaceFoyer768 from "../assets/home/space-foyer-768.webp";
import spaceFoyer1280 from "../assets/home/space-foyer-1280.webp";

import spaceMedia480 from "../assets/home/space-media-480.webp";
import spaceMedia768 from "../assets/home/space-media-768.webp";
import spaceMedia1280 from "../assets/home/space-media-1280.webp";

import spacePowder480 from "../assets/home/space-powder-480.webp";
import spacePowder768 from "../assets/home/space-powder-768.webp";
import spacePowder1280 from "../assets/home/space-powder-1280.webp";

export interface GridPhotoCard {
  id: string;
  title: string;
  tag: string;
  src: string;
  srcSet: string;
  alt: string;
  href: string;
}

export interface CategoryGridSection {
  id: string;
  title: string;
  seeAllHref: string;
  items: GridPhotoCard[];
}

export interface MoveInStep {
  step: number;
  title: string;
  description: string;
  src: string;
  srcSet: string;
  alt: string;
}

export const HERO_MEDIA = {
  desktopSrc: heroDesktop1920,
  desktopSrcSet: `${heroDesktop480} 480w, ${heroDesktop768} 768w, ${heroDesktop1280} 1280w, ${heroDesktop1920} 1920w`,
  mobileSrcSet: `${heroMobile480} 480w, ${heroMobile768} 768w`,
  alt: "Open living and dining interior with slatted teak partition and natural daylight",
  headlineTop: "Interiors you’ll love.",
  headlineBottom: "Without the stress!",
};

export interface HeroSlide {
  id: string;
  src: string;
  srcSet?: string;
  mobileSrcSet?: string;
  alt: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "hero-1",
    src: heroDesktop1920,
    mobileSrcSet: `${heroMobile768} 768w, ${heroDesktop1920} 1920w`,
    alt: "Open living and dining interior with slatted teak partition and natural daylight",
  },
  {
    id: "hero-2",
    src: heroSlide2,
    alt: "Contemporary living room with fluted timber wall, bouclé sofa, and golden-hour sunlight",
  },
  {
    id: "hero-3",
    src: heroSlide3,
    alt: "Matte warm sand and walnut modular kitchen with Taj Mahal quartzite island",
  },
  {
    id: "hero-4",
    src: heroSlide4,
    alt: "Serene master bedroom with vertical slatted teak headboard and warm sconce lighting",
  },
  {
    id: "hero-5",
    src: heroSlide5,
    alt: "Grand villa foyer with double-height timber ceiling, walnut console, and travertine bench",
  },
];

export const PROPERTY_CITIES = [
  "Coimbatore",
  "Bangalore",
  "Chennai",
  "Erode",
  "Tiruppur",
  "Mysore",
  "Other",
];

export const WHY_CHOOSE_ITEMS = [
  {
    id: "guarantee",
    title: "45-Day Move-in Guarantee",
    src: roomDining480,
    alt: "Completed move-in ready dining interior",
  },
  {
    id: "warranty",
    title: "Flat 10-Year Warranty",
    src: roomKitchen480,
    alt: "Factory-finished modular kitchen cabinetry",
  },
  {
    id: "pricing",
    title: "No Hidden Costs",
    src: roomLiving480,
    alt: "Contemporary living room interior",
  },
  {
    id: "quality",
    title: "100% Custom Joinery",
    src: roomWardrobe480,
    alt: "Custom walk-in wardrobe joinery",
  },
];

export const CATEGORY_GRIDS: CategoryGridSection[] = [
  {
    id: "offerings",
    title: "Interiors for Every Room",
    seeAllHref: "/services",
    items: [
      {
        id: "grid-kitchen",
        title: "Modular Kitchens",
        tag: "Matte sand & teak island",
        src: roomKitchen768,
        srcSet: `${roomKitchen480} 480w, ${roomKitchen768} 768w, ${roomKitchen1280} 1280w`,
        alt: "Matte sand and teak modular kitchen with stone breakfast island",
        href: "/services",
      },
      {
        id: "grid-living",
        title: "Living Rooms",
        tag: "Fluted timber & linen seating",
        src: roomLiving768,
        srcSet: `${roomLiving480} 480w, ${roomLiving768} 768w, ${roomLiving1280} 1280w`,
        alt: "Contemporary living room with fluted timber wall and linen sofa",
        href: "/services",
      },
      {
        id: "grid-bedroom",
        title: "Master Bedrooms",
        tag: "Warm veneer headboard wall",
        src: roomBedroom768,
        srcSet: `${roomBedroom480} 480w, ${roomBedroom768} 768w, ${roomBedroom1280} 1280w`,
        alt: "Master bedroom with upholstered headboard and warm timber millwork",
        href: "/services",
      },
      {
        id: "grid-wardrobe",
        title: "Walk-in Wardrobes",
        tag: "Fluted glass & warm LEDs",
        src: roomWardrobe768,
        srcSet: `${roomWardrobe480} 480w, ${roomWardrobe768} 768w, ${roomWardrobe1280} 1280w`,
        alt: "Walk-in wardrobe suite with fluted glass and warm strip lighting",
        href: "/services",
      },
      {
        id: "grid-dining",
        title: "Dining Spaces",
        tag: "Solid teak table & sideboard",
        src: roomDining768,
        srcSet: `${roomDining480} 480w, ${roomDining768} 768w, ${roomDining1280} 1280w`,
        alt: "Dining space with solid wood table and tailored sideboard",
        href: "/services",
      },
      {
        id: "grid-study",
        title: "Home Office & Study",
        tag: "Floor-to-ceiling shelving",
        src: roomStudy768,
        srcSet: `${roomStudy480} 480w, ${roomStudy768} 768w, ${roomStudy1280} 1280w`,
        alt: "Quiet home office study with floor-to-ceiling timber shelving",
        href: "/services",
      },
      {
        id: "grid-open-plan",
        title: "Open Living–Dining",
        tag: "Teak screen & stone floor",
        src: heroDesktop768,
        srcSet: `${heroDesktop480} 480w, ${heroDesktop768} 768w, ${heroDesktop1280} 1280w`,
        alt: "Open living-dining interior framed by teak partition",
        href: "/projects",
      },
      {
        id: "grid-custom-joinery",
        title: "Stone Vanity & Millwork",
        tag: "Carved marble basin & dark veneer",
        src: projectMahesh768,
        srcSet: `${projectMahesh480} 480w, ${projectMahesh768} 768w, ${projectMahesh1280} 1280w`,
        alt: "Carved marble vessel sink on dark timber vanity cabinet",
        href: "/projects",
      },
    ],
  },
  {
    id: "spaces",
    title: "Spaces We Craft",
    seeAllHref: "/projects",
    items: [
      {
        id: "space-study",
        title: "Home Office & Study",
        tag: "Built-in timber shelving & desk",
        src: roomStudy768,
        srcSet: `${roomStudy480} 480w, ${roomStudy768} 768w, ${roomStudy1280} 1280w`,
        alt: "Quiet home office study with floor-to-ceiling timber shelving",
        href: "/projects",
      },
      {
        id: "space-foyer",
        title: "Sculptural Foyer",
        tag: "Fluted teak console & travertine bench",
        src: spaceFoyer768,
        srcSet: `${spaceFoyer480} 480w, ${spaceFoyer768} 768w, ${spaceFoyer1280} 1280w`,
        alt: "Contemporary residence foyer with fluted teak console and travertine bench",
        href: "/projects",
      },
      {
        id: "space-open-living",
        title: "Open Living–Dining",
        tag: "Teak screen & travertine lounge",
        src: heroDesktop768,
        srcSet: `${heroDesktop480} 480w, ${heroDesktop768} 768w, ${heroDesktop1280} 1280w`,
        alt: "Open living-dining interior framed by fluted teak partition",
        href: "/projects",
      },
      {
        id: "space-media",
        title: "Bespoke Media Lounge",
        tag: "Vertical walnut slats & floating console",
        src: spaceMedia768,
        srcSet: `${spaceMedia480} 480w, ${spaceMedia768} 768w, ${spaceMedia1280} 1280w`,
        alt: "Luxury living lounge with vertical walnut slat wall and recessed LED lighting",
        href: "/projects",
      },
      {
        id: "space-powder",
        title: "Monolithic Stone Bath",
        tag: "Carved travertine basin & backlit mirror",
        src: spacePowder768,
        srcSet: `${spacePowder480} 480w, ${spacePowder768} 768w, ${spacePowder1280} 1280w`,
        alt: "Monolithic travertine vanity with fluted teak cabinetry and arched backlit mirror",
        href: "/projects",
      },
    ],
  },
];

export const ESTIMATE_CARDS = [
  {
    id: "full-home",
    title: "Full Home Interiors",
    description: "Tentative cost for 2BHK, 3BHK, or villa interiors.",
    cta: "Get Free Estimate",
    href: "/contact",
    src: roomLiving480,
    alt: "Full home living room interior",
  },
  {
    id: "kitchen",
    title: "Modular Kitchen",
    description: "Instant layout & material estimate for your kitchen.",
    cta: "Get Free Estimate",
    href: "/contact",
    src: roomKitchen480,
    alt: "Modular kitchen interior",
  },
];

export const MOVE_IN_STEPS: MoveInStep[] = [
  {
    step: 1,
    title: "Meet Your Designer",
    description: "Share your floor plan for personalised 3D concepts and an itemised quote.",
    src: roomLiving768,
    srcSet: `${roomLiving480} 480w, ${roomLiving768} 768w, ${roomLiving1280} 1280w`,
    alt: "Living room 3D interior concept",
  },
  {
    step: 2,
    title: "Book Your Order",
    description: "Confirm your layout, finishes, and 45-day milestone schedule.",
    src: roomKitchen768,
    srcSet: `${roomKitchen480} 480w, ${roomKitchen768} 768w, ${roomKitchen1280} 1280w`,
    alt: "Modular kitchen finish selection",
  },
  {
    step: 3,
    title: "Finalise Your Design",
    description: "Approve site measurements, veneers, laminates, and hardware.",
    src: roomWardrobe768,
    srcSet: `${roomWardrobe480} 480w, ${roomWardrobe768} 768w, ${roomWardrobe1280} 1280w`,
    alt: "Wardrobe interior layout",
  },
  {
    step: 4,
    title: "Factory Production",
    description: "Precision CNC cutting, edge-banding, and quality checks.",
    src: projectMahesh768,
    srcSet: `${projectMahesh480} 480w, ${projectMahesh768} 768w, ${projectMahesh1280} 1280w`,
    alt: "Factory-finished wardrobe joinery",
  },
  {
    step: 5,
    title: "Installation & QC",
    description: "Site assembly and hinge, seam, and lighting inspection.",
    src: roomBedroom768,
    srcSet: `${roomBedroom480} 480w, ${roomBedroom768} 768w, ${roomBedroom1280} 1280w`,
    alt: "Completed master bedroom installation",
  },
  {
    step: 6,
    title: "Move In",
    description: "Ready-to-live handover backed by a 10-year warranty.",
    src: roomDining768,
    srcSet: `${roomDining480} 480w, ${roomDining768} 768w, ${roomDining1280} 1280w`,
    alt: "Ready-to-live dining room handover",
  },
];

export const LUXE_SHOWCASE = {
  eyebrow: "Bespoke Craftsmanship",
  title: "Introducing Mitjen",
  subtitle: "Architectural veneers, natural stone, fluted timber, and custom brass joinery.",
  cta: "Explore Luxe Interiors",
  href: "/projects",
  images: [
    { src: heroDesktop768, alt: "Mitjen Luxe living dining interior" },
    { src: roomDining768, alt: "Mitjen Luxe dining interior" },
    { src: roomWardrobe768, alt: "Mitjen Luxe walk-in wardrobe" },
  ],
};

export const END_TO_END_SOLUTIONS = [
  { id: "sol-1", label: "Modular Kitchen" },
  { id: "sol-2", label: "Wardrobes" },
  { id: "sol-3", label: "Crockery Units" },
  { id: "sol-4", label: "Living Seating" },
  { id: "sol-5", label: "TV Units" },
  { id: "sol-6", label: "Study Tables" },
  { id: "sol-7", label: "False Ceiling" },
  { id: "sol-8", label: "Lighting" },
  { id: "sol-9", label: "Wall Panelling" },
  { id: "sol-10", label: "Foyer Units" },
];
