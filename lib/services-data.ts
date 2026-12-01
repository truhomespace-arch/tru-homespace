export interface ServiceOffering {
  title: string;
  description: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  detail: string;
}

export interface ServicePageData {
  slug: string;
  title: string;
  href: string;
  tagline: string;
  subtitle: string;
  heroImage: string;
  heroAlt: string;
  secondaryImage: string;
  secondaryAlt: string;
  overviewTitle: string;
  overviewBody: string;
  deliverables: string[];
  offerings: ServiceOffering[];
  process: ServiceProcessStep[];
}

export const SERVICE_PAGES: ServicePageData[] = [
  {
    slug: "interior-design",
    title: "Interior Design",
    href: "/services/interior-design",
    tagline: "Holistic Living & Spatial Styling",
    subtitle:
      "Warm, functional, and Vastu-conscious interiors tailored for Hyderabad homes, villas, and contemporary apartments.",
    heroImage: "/images/int_hom1.jpg",
    heroAlt:
      "Open-plan Indian living and dining interior with fluted wood divider and linen sectional sofa",
    secondaryImage: "/images/hero-bedroom.jpg",
    secondaryAlt:
      "Serene Indian master bedroom with teak slatted headboard and handloom bedding",
    overviewTitle: "Spaces designed around your family's daily rhythm.",
    overviewBody:
      "Our Interior Design service covers every room of your residence—from welcoming foyers and sunlit living lounges to serene master suites and sacred pooja rooms. We combine warm Burma teak, natural marble, handloom textiles, and layered lighting for timeless Indian living.",
    deliverables: [
      "Complete room-by-room spatial & furniture layouts",
      "Color, fabric, stone, and veneer material boards",
      "Curated furniture, rugs, drapery & artwork sourcing",
      "Turnkey installation and white-glove home styling",
    ],
    offerings: [
      {
        title: "Living & Formal Lounges",
        description:
          "Balanced seating layouts, custom coffee tables, dhurrie rugs, and conversational lighting tailored for hosting and relaxing.",
      },
      {
        title: "Master & Guest Bedrooms",
        description:
          "Calming mineral palettes, upholstered headboards, acoustic drapery, and restful ambient lighting.",
      },
      {
        title: "Dining & Crockery Spaces",
        description:
          "Solid teakwood dining tables, rattan cane chairs, and backlit crockery display units.",
      },
      {
        title: "Pooja Room & Sacred Niches",
        description:
          "Carved wooden jali doors, brass bells, warm backlit marble backdrops, and serene storage drawers.",
      },
      {
        title: "Soft Furnishings & Drapery",
        description:
          "Bespoke sheer and blackout curtains, handloom cushions, and custom upholstery coordinated to your palette.",
      },
      {
        title: "End-to-End Home Styling",
        description:
          "Curated planters, brass accents, ceramic vessels, and framed artwork placed before handover.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Lifestyle Brief",
        detail:
          "Understanding your family routines, storage needs, and aesthetic preferences.",
      },
      {
        step: "02",
        title: "Moodboards & 3D",
        detail:
          "Presenting spatial layouts, physical fabric/wood samples, and 3D views.",
      },
      {
        step: "03",
        title: "Execution & Styling",
        detail:
          "Coordinating fabrication, deliveries, and final decor placement on site.",
      },
    ],
  },
  {
    slug: "modular-furniture",
    title: "Modular Furniture",
    href: "/services/modular-furniture",
    tagline: "Precision Kitchens, Wardrobes & Storage",
    subtitle:
      "Factory-finished modular kitchens, floor-to-ceiling wardrobes, and bespoke storage built for durability in Indian homes.",
    heroImage: "/images/int_des4.jpg",
    heroAlt:
      "Modern Indian modular kitchen with fluted glass pantry, built-in appliances, and quartz countertop",
    secondaryImage: "/images/int_Des3.jpg",
    secondaryAlt:
      "Contemporary grey modular kitchen with dark granite breakfast counter and warm under-cabinet lighting",
    overviewTitle: "Engineered ergonomics paired with warm wood & stone craft.",
    overviewBody:
      "We design and fabricate custom modular furniture using moisture-resistant BWP marine plywood, HDHMR boards, and soft-close branded hardware. Every millimeter is calibrated for Indian cooking habits, heavy cookware storage, and clutter-free bedrooms.",
    deliverables: [
      "Ergonomic modular kitchen layouts & appliance integration",
      "Floor-to-ceiling sliding & hinged wardrobe designs",
      "Moisture-resistant BWP / HDHMR core material specs",
      "Precision factory edge-banding & 10-year hardware warranty",
    ],
    offerings: [
      {
        title: "Modular Kitchens",
        description:
          "L-shaped, U-shaped, parallel, and island kitchens with tall pantry towers, corner carousels, and built-in hobs.",
      },
      {
        title: "Custom Wardrobes",
        description:
          "Floor-to-ceiling sliding, hinged, and walk-in wardrobes with sensor lighting, saree trays, and locker drawers.",
      },
      {
        title: "TV & Media Consoles",
        description:
          "Floating drawers, concealed wire management, and backlit fluted glass showcase cabinets.",
      },
      {
        title: "Study & Home Office Units",
        description:
          "Built-in work desks, overhead book storage, and ergonomic lighting for quiet productivity.",
      },
      {
        title: "Utility & Tall Pantry Towers",
        description:
          "Dedicated pull-out larders, appliance garages, and laundry organization units.",
      },
      {
        title: "Vanities & Dressing Tables",
        description:
          "Moisture-sealed teak and laminate bathroom vanities paired with concealed mirror storage.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Site Laser Measure",
        detail:
          "Exact millimeter site measurements after plastering and plumbing points.",
      },
      {
        step: "02",
        title: "Carcass & Finish Sign-off",
        detail:
          "Finalizing internal compartments, laminates, acrylics, or veneers.",
      },
      {
        step: "03",
        title: "Factory Build & Fit-Out",
        detail:
          "Precision CNC cutting, clean installation, and alignment checks.",
      },
    ],
  },
  {
    slug: "wall-and-ceiling",
    title: "Wall & Ceiling",
    href: "/services/wall-and-ceiling",
    tagline: "Architectural Surfaces, Paneling & Cove Lighting",
    subtitle:
      "Gypsum false ceilings, fluted wood paneling, CNC jali partitions, and textured wall finishes that define a room's character.",
    heroImage: "/images/int_des5.jpg",
    heroAlt:
      "Luxury living room featuring backlit wooden display partition, marble TV backdrop, and recessed ceiling cove lighting",
    secondaryImage: "/images/int_des2.jpg",
    secondaryAlt:
      "Backlit plaster archway and fluted breakfast bar with warm indirect cove illumination",
    overviewTitle: "Sculpting light, shadow, and texture across every surface.",
    overviewBody:
      "Walls and ceilings frame the atmosphere of your home. From crisp gypsum false ceilings with warm recessed LED coves to Burma teak fluted walls, marble TV backdrops, and decorative wooden partitions, we craft architectural surfaces that feel rich and cohesive.",
    deliverables: [
      "Reflected ceiling & layered cove lighting plans",
      "Fluted timber, veneer & marble accent wall elevations",
      "CNC-cut wooden & brass jali room dividers",
      "Textured limewash, stucco, and designer wallpaper curation",
    ],
    offerings: [
      {
        title: "False Ceiling & Cove Lighting",
        description:
          "Multi-level gypsum and POP ceilings engineered for concealed AC ducts, spotlights, and warm perimeter coves.",
      },
      {
        title: "Fluted Wood & Veneer Paneling",
        description:
          "Vertical teak slats and natural wood veneers adding warmth and acoustic softness to living rooms and bedrooms.",
      },
      {
        title: "Backlit Display Partitions",
        description:
          "Floor-to-ceiling open wooden dividers with integrated warm shelf lighting separating foyer, living, and dining zones.",
      },
      {
        title: "Marble & Stone Feature Walls",
        description:
          "Book-matched marble, travertine, and fluted stone claddings for TV units and entrance foyers.",
      },
      {
        title: "Textured Paints & Wallpapers",
        description:
          "Hand-troweled mineral textures, subtle metallic finishes, and curated botanical or geometric wallpapers.",
      },
      {
        title: "Arched Doorways & Niches",
        description:
          "Soft architectural arches and recessed illuminated display niches that elevate transitional corridors.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Elevation & Lighting Study",
        detail:
          "Mapping ceiling heights, AC vents, beam drops, and ambient light zones.",
      },
      {
        step: "02",
        title: "Surface Sampling",
        detail:
          "Approving veneer grains, fluted profiles, paint swatches, and LED warmth.",
      },
      {
        step: "03",
        title: "Crafted Installation",
        detail:
          "Precision framing, seamless putty finishing, and fixture calibration.",
      },
    ],
  },
  {
    slug: "architectural-services",
    title: "Architectural Services",
    href: "/services/architectural-services",
    tagline: "Space Planning, 3D Visualization & Turnkey Execution",
    subtitle:
      "Comprehensive residential planning, Vastu-aligned layouts, technical MEP drawings, and disciplined on-site supervision.",
    heroImage: "/images/int_des2.jpg",
    heroAlt:
      "Architectural arched opening connecting living space to modern modular kitchen with balanced lighting",
    secondaryImage: "/images/about-studio.jpg",
    secondaryAlt:
      "Architectural floor plans, Burma teak samples, brass hardware, and stone swatches on studio table",
    overviewTitle: "Technical rigor behind every effortless interior.",
    overviewBody:
      "Great interiors stand on sound architectural planning. Whether you are customizing a bare-shell apartment or remodeling an independent villa in Hyderabad, we prepare build-ready drawings, structural modifications, electrical and plumbing layouts, and supervise execution end to end.",
    deliverables: [
      "Detailed 2D floor plans & civil modification drawings",
      "Vastu-aligned room zoning and daylight optimization",
      "Electrical, plumbing, HVAC & false ceiling working drawings",
      "Photorealistic 3D renders & weekly site supervision",
    ],
    offerings: [
      {
        title: "Space Planning & Civil Layout",
        description:
          "Optimizing wall placements, corridor widths, and open-plan flow to maximize usable square footage.",
      },
      {
        title: "Vastu-Conscious Design",
        description:
          "Thoughtful placement of kitchens, master bedrooms, pooja spaces, and entrances aligned with Vastu guidelines.",
      },
      {
        title: "3D Visualization & Walkthroughs",
        description:
          "High-resolution 3D renders so you can experience materials, proportions, and lighting before work begins.",
      },
      {
        title: "MEP & Working Drawings",
        description:
          "Build-ready electrical switchboard layouts, plumbing points, tiling grids, and carpentry shop drawings.",
      },
      {
        title: "BOQ & Budget Estimation",
        description:
          "Transparent bills of quantities breaking down materials, finishes, and labor timelines clearly.",
      },
      {
        title: "Site Supervision & Audits",
        description:
          "Regular quality inspections by our project engineers to ensure workmanship matches every drawing.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Site Audit & Feasibility",
        detail:
          "Reviewing structural beams, shafts, daylight orientation, and Vastu needs.",
      },
      {
        step: "02",
        title: "3D & Working Drawings",
        detail:
          "Delivering complete architectural, electrical, plumbing, and millwork sets.",
      },
      {
        step: "03",
        title: "Turnkey Supervision",
        detail:
          "Tracking milestones, contractor coordination, and final snag resolution.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServicePageData {
  const match = SERVICE_PAGES.find((s) => s.slug === slug);
  if (!match) {
    throw new Error(`Unknown service slug: ${slug}`);
  }
  return match;
}
