// Comprehensive Services & Professionals Dataset extracted from HomeEase designs

export const SERVICE_CATEGORIES = [
  {
    id: "electrician",
    name: "Electrician",
    title: "Electrician Services",
    subtitle: "Fast, reliable electrical repairs, installations, and maintenance by certified experts.",
    icon: "bolt",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&auto=format&fit=crop&q=80",
    badge: "Verified Pros",
    rating: 4.8,
    reviewsCount: 1420,
    startingPrice: 299,
    description: "From fixing switchboards to full house rewiring, our licensed electricians ensure safe and guaranteed service.",
    subServices: [
      { id: "fan-light", name: "Fan & Light Repair/Install", price: 299, time: "30-45 mins", rating: 4.8, description: "Ceiling fan installation, tubelight, chandelier, and spotlight fitting.", popular: true, image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&auto=format&fit=crop&q=80" },
      { id: "switchboard", name: "Switchboard & Socket Repair", price: 199, time: "30 mins", rating: 4.7, description: "Fix burnt sockets, replace switches, MCB tripping issues.", popular: false, image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80" },
      { id: "appliance-wire", name: "Appliance Wiring & MCB", price: 499, time: "45-60 mins", rating: 4.9, description: "AC wiring, geyser installation, heavy load power points.", popular: true, image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&auto=format&fit=crop&q=80" },
      { id: "full-wiring", name: "Full Home Electrical Checkup", price: 999, time: "2-3 hours", rating: 4.9, description: "Comprehensive safety inspection, grounding & short circuit audit.", popular: false, image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&auto=format&fit=crop&q=80" }
    ],
    professionals: [
      {
        id: "elec-1",
        name: "Vikram Sharma",
        avatar: "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150&auto=format&fit=crop&q=80",
        rating: 4.9,
        reviewsCount: 184,
        experience: "8 years",
        completedJobs: 420,
        hourlyRate: 350,
        badge: "Certified Master",
        skills: ["Appliance Repair", "Circuit Breakers", "Wiring", "Emergency Fixes"],
        verified: true,
        available: true,
        responseTime: "15 mins",
        bio: "Licensed electrical technician with 8+ years specializing in residential safety, power backup, and modern smart home installations."
      },
      {
        id: "elec-2",
        name: "Arun Patel",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
        rating: 4.8,
        reviewsCount: 126,
        experience: "6 years",
        completedJobs: 290,
        hourlyRate: 300,
        badge: "Top Rated",
        skills: ["Lighting Fixtures", "Switches", "Inverter Setup"],
        verified: true,
        available: true,
        responseTime: "20 mins",
        bio: "Specialist in quick diagnostic repairs, decorative indoor lighting, and emergency power restoration."
      },
      {
        id: "elec-3",
        name: "Mohit Verma",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        rating: 4.7,
        reviewsCount: 95,
        experience: "4 years",
        completedJobs: 175,
        hourlyRate: 280,
        badge: "Fast Responder",
        skills: ["Wiring", "Fan Installation", "Appliance Points"],
        verified: true,
        available: true,
        responseTime: "10 mins",
        bio: "Punctual and detail-oriented electrician skilled in standard home electrical maintenance and safety fixtures."
      }
    ]
  },
  {
    id: "plumbing",
    name: "Plumbing",
    title: "Plumbing Services",
    subtitle: "Prompt solutions for leakages, pipe fittings, drain cleaning, and sanitary installations.",
    icon: "plumbing",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&auto=format&fit=crop&q=80",
    badge: "30-Min Arrival",
    rating: 4.9,
    reviewsCount: 1890,
    startingPrice: 249,
    description: "Expert plumbers for tap repair, clogged drains, toilet installation, and water tank pipeline issues.",
    subServices: [
      { id: "tap-mixer", name: "Tap & Shower Mixer Repair", price: 249, time: "30 mins", rating: 4.8, description: "Fix leaking taps, replacement of mixer cartridges, showerhead cleaning.", popular: true, image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&auto=format&fit=crop&q=80" },
      { id: "drain-clog", name: "Clogged Drain & Pipe Clearing", price: 449, time: "45 mins", rating: 4.9, description: "Chemical and motorized snake drain clearance for sinks and bathrooms.", popular: true, image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&auto=format&fit=crop&q=80" },
      { id: "toilet-sanitary", name: "Toilet & Commode Installation", price: 799, time: "1-2 hours", rating: 4.8, description: "Western/Indian commode fitting, flush tank repair, and seat replacement.", popular: false, image: "https://images.unsplash.com/photo-1585058177579-246e7f1e63aa?w=600&auto=format&fit=crop&q=80" },
      { id: "water-tank", name: "Water Tank Cleaning & Motor Connection", price: 1199, time: "2-3 hours", rating: 4.9, description: "Underground and rooftop tank deep cleaning, motor pump line connection.", popular: false, image: "https://images.unsplash.com/photo-1521207418485-99c705420785?w=600&auto=format&fit=crop&q=80" }
    ],
    professionals: [
      {
        id: "plumb-1",
        name: "Rajesh Sharma",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
        rating: 4.9,
        reviewsCount: 310,
        experience: "10 years",
        completedJobs: 580,
        hourlyRate: 350,
        badge: "Master Plumber",
        skills: ["Leak Detection", "Pipe Fitting", "Bathroom Renovation", "Water Pumps"],
        verified: true,
        available: true,
        responseTime: "15 mins",
        bio: "Decade of plumbing excellence solving complex hidden leaks, bathroom remodeling, and high-pressure water systems."
      },
      {
        id: "plumb-2",
        name: "Suresh Yadav",
        avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80",
        rating: 4.8,
        reviewsCount: 180,
        experience: "7 years",
        completedJobs: 340,
        hourlyRate: 300,
        badge: "Top Rated",
        skills: ["Drainage", "Tap Repair", "Sanitary Fittings"],
        verified: true,
        available: true,
        responseTime: "25 mins",
        bio: "Specialist in residential plumbing maintenance, rapid drainage clearance, and modern sanitary installations."
      }
    ]
  },
  {
    id: "carpenter",
    name: "Carpenter",
    title: "Carpenter Services",
    subtitle: "Precision woodworking, furniture repair, assembly, and custom storage solutions.",
    icon: "handyman",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&auto=format&fit=crop&q=80",
    badge: "Craftsman Quality",
    rating: 4.8,
    reviewsCount: 970,
    startingPrice: 349,
    description: "Experienced carpenters for furniture assembly, door locks, hinges, wardrobe repairs, and custom woodwork.",
    subServices: [
      { id: "furniture-repair", name: "Furniture Repair & Fixing", price: 349, time: "45 mins", rating: 4.8, description: "Chair/table stabilization, bed creak fix, drawer channel replacement.", popular: true, image: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=600&auto=format&fit=crop&q=80" },
      { id: "door-locks", name: "Door Repair & Lock Installation", price: 399, time: "45 mins", rating: 4.9, description: "Hinge alignment, new lock fitting, sliding door roller repair.", popular: true, image: "https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?w=600&auto=format&fit=crop&q=80" },
      { id: "wardrobe-cabinet", name: "Wardrobe & Cabinet Repair", price: 599, time: "1-2 hours", rating: 4.7, description: "Hydraulic hinge replacement, handle fittings, internal shelving fixes.", popular: false, image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&auto=format&fit=crop&q=80" },
      { id: "assembly", name: "Furniture Assembly (IKEA/UrbanLadder)", price: 699, time: "1-2 hours", rating: 4.9, description: "Quick flat-pack furniture assembly with specialized power tools.", popular: true, image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&auto=format&fit=crop&q=80" }
    ],
    professionals: [
      {
        id: "carp-1",
        name: "Dinesh Carpenter",
        avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80",
        rating: 4.9,
        reviewsCount: 220,
        experience: "12 years",
        completedJobs: 490,
        hourlyRate: 400,
        badge: "Master Craftsman",
        skills: ["Custom Woodwork", "Door Locks", "Modular Furniture", "Restoration"],
        verified: true,
        available: true,
        responseTime: "20 mins",
        bio: "Skilled artisan with 12+ years expertise in teak and ply woodwork, custom cabinetry, and precision furniture assembly."
      }
    ]
  },
  {
    id: "cleaning",
    name: "Cleaning",
    title: "Cleaning Services",
    subtitle: "Eco-friendly deep cleaning for pristine, sanitized, and refreshing spaces.",
    icon: "cleaning_services",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&auto=format&fit=crop&q=80",
    badge: "Eco-Friendly Chemicals",
    rating: 4.9,
    reviewsCount: 2310,
    startingPrice: 499,
    description: "Deep cleaning solutions for homes, kitchens, bathrooms, sofas, carpets, and post-construction cleaning.",
    subServices: [
      { id: "full-home-deep", name: "Full Home Deep Cleaning", price: 2499, time: "4-6 hours", rating: 4.9, description: "Complete floor scrubbing, cobweb removal, doors, windows, and dusting.", popular: true, image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&auto=format&fit=crop&q=80" },
      { id: "kitchen-deep", name: "Kitchen Deep Cleaning", price: 899, time: "2 hours", rating: 4.8, description: "Chimney degreasing, tile scrubbing, cabinet interior & appliance wipe-down.", popular: true, image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=600&auto=format&fit=crop&q=80" },
      { id: "bathroom-deep", name: "Bathroom Deep Cleaning", price: 499, time: "1 hour", rating: 4.9, description: "Hard-water stain removal, descaling, sanitization of WC and tiles.", popular: true, image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&auto=format&fit=crop&q=80" },
      { id: "sofa-carpet", name: "Sofa & Upholstery Shampooing", price: 799, time: "1.5 hours", rating: 4.8, description: "Fabric vacuum extraction, shampoo stain removal for 5-seater sofa.", popular: false, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&auto=format&fit=crop&q=80" }
    ],
    professionals: [
      {
        id: "clean-1",
        name: "Pooja & Team",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
        rating: 4.9,
        reviewsCount: 410,
        experience: "6 years",
        completedJobs: 820,
        hourlyRate: 350,
        badge: "Super Squad",
        skills: ["Deep Cleaning", "Sanitization", "Sofa Extraction", "Steam Cleaning"],
        verified: true,
        available: true,
        responseTime: "15 mins",
        bio: "Professional cleaning squad equipped with industrial vacuum cleaners, single disc machines, and hospital-grade sanitizers."
      }
    ]
  },
  {
    id: "cooking",
    name: "Cooking & Chef",
    title: "Cooking Services",
    subtitle: "Delicious home-cooked meals, diet plans, and party chefs tailored to your taste.",
    icon: "restaurant",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&auto=format&fit=crop&q=80",
    badge: "Hygienic & Fresh",
    rating: 4.8,
    reviewsCount: 880,
    startingPrice: 399,
    description: "Trained cooks and chefs for daily meals, North/South Indian dishes, healthy diet prep, and special party gatherings.",
    subServices: [
      { id: "daily-meal", name: "Daily Home Meal Preparation", price: 399, time: "1.5 hours", rating: 4.8, description: "Preparation of 2-3 dishes (Roti, Sabzi, Dal, Rice) for up to 4 people.", popular: true, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80" },
      { id: "party-cook", name: "Party & Gathering Chef", price: 1499, time: "3-4 hours", rating: 4.9, description: "Multi-course meal for 10-15 guests including starters and desserts.", popular: true, image: "https://images.unsplash.com/photo-1555244162-803834f70033?w=600&auto=format&fit=crop&q=80" },
      { id: "healthy-diet", name: "Keto & Fitness Meal Prep", price: 599, time: "2 hours", rating: 4.7, description: "Calorie-counted protein-rich healthy meal preparation according to your diet chart.", popular: false, image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&auto=format&fit=crop&q=80" }
    ],
    professionals: [
      {
        id: "cook-1",
        name: "Chef Anita Deshmukh",
        avatar: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=150&auto=format&fit=crop&q=80",
        rating: 4.9,
        reviewsCount: 195,
        experience: "9 years",
        completedJobs: 370,
        hourlyRate: 450,
        badge: "Executive Chef",
        skills: ["North Indian", "South Indian", "Mughlai", "Continental", "Diet Food"],
        verified: true,
        available: true,
        responseTime: "30 mins",
        bio: "Passionate culinary artist with hotel management background specializing in authentic home recipes, hygiene, and nutrition."
      }
    ]
  },
  {
    id: "gardening",
    name: "Gardening",
    title: "Gardening & Landscaping",
    subtitle: "Lush lawn care, plant trimming, organic fertilizing, and balcony setups.",
    icon: "yard",
    image: "/gardening-hero.jpg",
    badge: "Green Thumb Verified",
    rating: 4.7,
    reviewsCount: 650,
    startingPrice: 349,
    description: "Expert gardeners for lawn mowing, plant health checks, organic soil conditioning, and balcony garden design.",
    subServices: [
      { id: "lawn-mowing", name: "Lawn Mowing & Hedge Trimming", price: 499, time: "1-2 hours", rating: 4.8, description: "Grass cutting, border shaping, pruning overgrown shrubbery.", popular: true, image: "https://images.unsplash.com/photo-1592417817098-8f3d6eb22657?w=600&auto=format&fit=crop&q=80" },
      { id: "plant-care", name: "Plant Health & Organic Fertilizing", price: 349, time: "1 hour", rating: 4.7, description: "Pest control spray, root nourishment, organic compost addition.", popular: true, image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&auto=format&fit=crop&q=80" },
      { id: "balcony-setup", name: "Balcony Garden Transformation", price: 1299, time: "3 hours", rating: 4.9, description: "Planter arrangement, vertical trellis setup, drip irrigation advice.", popular: false, image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&auto=format&fit=crop&q=80" }
    ],
    professionals: [
      {
        id: "gard-1",
        name: "Ramesh Mali",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        rating: 4.8,
        reviewsCount: 140,
        experience: "8 years",
        completedJobs: 260,
        hourlyRate: 300,
        badge: "Plant Whisperer",
        skills: ["Lawn Maintenance", "Horticulture", "Pest Treatment", "Balcony Gardens"],
        verified: true,
        available: true,
        responseTime: "20 mins",
        bio: "Dedicated horticulturist specializing in seasonal plant rejuvenation, natural pest management, and exotic greenery maintenance."
      }
    ]
  },
  {
    id: "mechanic",
    name: "Mechanic",
    title: "Mechanic & Auto Care",
    subtitle: "Doorstep bike and car servicing, diagnostics, battery replacement, and breakdown support.",
    icon: "car_repair",
    image: "/mechanic-hero.jpg",
    badge: "Doorstep Auto Care",
    rating: 4.8,
    reviewsCount: 1120,
    startingPrice: 399,
    description: "Certified auto mechanics delivering on-demand bike/car diagnostics, engine oil change, tyre fixes, and jump-starts.",
    subServices: [
      { id: "bike-service", name: "Standard Two-Wheeler Service", price: 499, time: "1.5 hours", rating: 4.8, description: "Engine oil change, carburetor tuning, brake adjustment, spark plug clean.", popular: true, image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=600&auto=format&fit=crop&q=80" },
      { id: "car-checkup", name: "Comprehensive Car Diagnostic Check", price: 799, time: "2 hours", rating: 4.9, description: "OBD scanner check, fluid top-up, brake pad check, battery voltage test.", popular: true, image: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=600&auto=format&fit=crop&q=80" },
      { id: "jumpstart-battery", name: "Battery Jumpstart & Replacement", price: 399, time: "30 mins", rating: 4.9, description: "Instant roadside jumpstart or doorstep new battery delivery & installation.", popular: true, image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600&auto=format&fit=crop&q=80" }
    ],
    professionals: [
      {
        id: "mech-1",
        name: "Sunil Verma",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
        rating: 4.8,
        reviewsCount: 280,
        experience: "11 years",
        completedJobs: 620,
        hourlyRate: 380,
        badge: "Master Technician",
        skills: ["Engine Tuning", "Brake Overhaul", "Electricals", "Doorstep Diagnostics"],
        verified: true,
        available: true,
        responseTime: "20 mins",
        bio: "Automotive technician certified with leading automobile manufacturers, specializing in rapid doorstep troubleshooting."
      }
    ]
  },
  {
    id: "painting",
    name: "Painting",
    title: "Painting Services",
    subtitle: "Flawless interior & exterior home painting with dustless sanding and color consultation.",
    icon: "format_paint",
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=600&auto=format&fit=crop&q=80",
    badge: "Dustless Tech",
    rating: 4.9,
    reviewsCount: 1540,
    startingPrice: 999,
    description: "Professional painting services for single rooms, full homes, feature walls, texture design, and waterproof exterior coats.",
    subServices: [
      { id: "single-room", name: "Single Room Refresh Painting", price: 1999, time: "1 day", rating: 4.8, description: "2 coats of premium plastic emulsion, wall putty touch-up, floor masking.", popular: true, image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600&auto=format&fit=crop&q=80" },
      { id: "texture-wall", name: "Designer Feature & Texture Wall", price: 1499, time: "4-6 hours", rating: 4.9, description: "Artistic metallic, stucco, or geometric stencil texture finish.", popular: true, image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=600&auto=format&fit=crop&q=80" },
      { id: "waterproofing", name: "Ceiling & Wall Waterproofing Coat", price: 1299, time: "1 day", rating: 4.8, description: "Elastomeric damp-proof primer coat to prevent seepage and efflorescence.", popular: false, image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&auto=format&fit=crop&q=80" }
    ],
    professionals: [
      {
        id: "paint-1",
        name: "Manoj Kumar",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
        rating: 4.9,
        reviewsCount: 320,
        experience: "14 years",
        completedJobs: 510,
        hourlyRate: 420,
        badge: "Asian Paints Certified",
        skills: ["Interior Emulsion", "Textures", "Airless Spraying", "Waterproofing"],
        verified: true,
        available: true,
        responseTime: "30 mins",
        bio: "Master painting contractor with over a decade of luxury interior finishes, laser-guided masking, and dustless sanders."
      }
    ]
  }
];

export const INITIAL_BOOKINGS = [
  {
    id: "HE-94821",
    serviceId: "electrician",
    serviceName: "Electrician Services",
    subServiceName: "Fan & Light Repair/Install",
    professionalName: "Vikram Sharma",
    professionalAvatar: "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150&auto=format&fit=crop&q=80",
    professionalRating: 4.9,
    date: "Tomorrow, 10:30 AM",
    rawDate: "2026-09-06",
    timeSlot: "10:30 AM",
    address: "Flat 402, Sunshine Heights, Sector 62, Noida",
    status: "Confirmed",
    amount: 349,
    paymentMethod: "UPI (Paid)",
    bookingOtp: "4819",
    instructions: "Please ring the secondary bell upon arrival."
  },
  {
    id: "HE-83712",
    serviceId: "cleaning",
    serviceName: "Cleaning Services",
    subServiceName: "Bathroom Deep Cleaning",
    professionalName: "Pooja & Team",
    professionalAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    professionalRating: 4.9,
    date: "12 Sep 2026, 02:00 PM",
    rawDate: "2026-09-12",
    timeSlot: "02:00 PM",
    address: "Villa 14, Palm Meadows, Gurgaon",
    status: "In Progress",
    amount: 549,
    paymentMethod: "Credit Card (Paid)",
    bookingOtp: "7291",
    instructions: "Two attached bathrooms need hard-water descaling."
  },
  {
    id: "HE-71930",
    serviceId: "plumbing",
    serviceName: "Plumbing Services",
    subServiceName: "Tap & Shower Mixer Repair",
    professionalName: "Arjun Verma",
    professionalAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    professionalRating: 4.8,
    date: "28 Aug 2026, 11:00 AM",
    rawDate: "2026-08-28",
    timeSlot: "11:00 AM",
    address: "B-204, Green Glen Layout, Bellandur, Bangalore",
    status: "Completed",
    amount: 299,
    paymentMethod: "Cash on Delivery",
    bookingOtp: "1123",
    ratingGiven: null,
    instructions: "Fixed the kitchen sink mixer."
  }
];

export const INITIAL_WORKER_REQUESTS = [
  {
    id: "JOB-4019",
    customerName: "Sneha Reddy",
    serviceTitle: "Fan & Light Repair",
    scheduledTime: "Today at 03:00 PM",
    distance: "2.4 km away",
    address: "Tower 3, Apt 804, DLF Phase 5, Gurugram",
    amount: 350,
    status: "Pending Acceptance",
    customerPhone: "+91 98765 43210"
  },
  {
    id: "JOB-4020",
    customerName: "Amitabh Sen",
    serviceTitle: "Full Home Electrical Checkup",
    scheduledTime: "Today at 05:30 PM",
    distance: "4.1 km away",
    address: "House 52, Sector 15, Noida",
    amount: 999,
    status: "Confirmed",
    customerPhone: "+91 98111 22334"
  }
];

export const INITIAL_VERIFICATION_QUEUE = [
  {
    id: "VER-109",
    name: "Sunil Kumar",
    trade: "Electrician",
    experience: "7 Years",
    documentType: "Aadhaar + Govt Wireman License",
    status: "Pending",
    appliedDate: "Sep 04, 2026",
    city: "Delhi NCR"
  },
  {
    id: "VER-110",
    name: "Mohan Lal",
    trade: "Plumber",
    experience: "5 Years",
    documentType: "Aadhaar + ITI Certificate",
    status: "Pending",
    appliedDate: "Sep 03, 2026",
    city: "Mumbai"
  }
];
