import Service from '../models/Service.js';
import Booking from '../models/Booking.js';
import WorkerJob from '../models/WorkerJob.js';
import User from '../models/User.js';

export const INITIAL_SERVICES = [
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
      { id: "drain-clog", name: "Clogged Drain & Pipe Clearing", price: 449, time: "45 mins", rating: 4.9, description: "Chemical and motorized snake drain clearance for sinks and bathrooms.", popular: true, image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&auto=format&fit=crop&q=80" }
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
        skills: ["Leak Detection", "Pipe Fitting", "Water Tanks"],
        verified: true,
        available: true,
        responseTime: "10 mins",
        bio: "Senior master plumber with over 10 years experience solving complex water seepage, concealed pipeline leaks, and fittings."
      }
    ]
  },
  {
    id: "cleaning",
    name: "Cleaning",
    title: "Deep Cleaning & Sanitization",
    subtitle: "Professional home, kitchen, and bathroom deep scrubbing using mechanized equipment.",
    icon: "cleaning_services",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&auto=format&fit=crop&q=80",
    badge: "Eco-Friendly",
    rating: 4.9,
    reviewsCount: 2310,
    startingPrice: 499,
    description: "Trained and insured cleaners equipped with single-disc scrubbers and non-toxic sanitizing solutions.",
    subServices: [
      { id: "bathroom-deep", name: "Bathroom Deep Cleaning", price: 499, time: "60 mins", rating: 4.9, description: "Hard-water stain removal, floor scrubbing, tile grout descaling, mirror buffing.", popular: true, image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&auto=format&fit=crop&q=80" },
      { id: "kitchen-deep", name: "Kitchen Oil & Chimney Degreasing", price: 799, time: "90 mins", rating: 4.8, description: "Grease removal, countertop sanitization, gas stove, and sink detailing.", popular: true, image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=600&auto=format&fit=crop&q=80" }
    ],
    professionals: [
      {
        id: "clean-1",
        name: "Pooja & Team",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
        rating: 4.9,
        reviewsCount: 420,
        experience: "5 years",
        completedJobs: 890,
        hourlyRate: 400,
        badge: "Super Squad",
        skills: ["Deep Scrubbing", "Tile Buffing", "Non-Toxic Cleaning"],
        verified: true,
        available: true,
        responseTime: "20 mins",
        bio: "Specialist residential cleaning crew with commercial grade steam extractors and biodegradable sanitizers."
      }
    ]
  },
  {
    id: "carpenter",
    name: "Carpenter",
    title: "Carpentry & Furniture Assembly",
    subtitle: "Precision woodworking, door lock fittings, hinge repairs, and custom woodwork fixes.",
    icon: "carpenter",
    image: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=600&auto=format&fit=crop&q=80",
    badge: "Precision Tools",
    rating: 4.7,
    reviewsCount: 980,
    startingPrice: 349,
    description: "Experienced woodworkers for creaking doors, drawer channels, wardrobe handles, and modular setups.",
    subServices: [
      { id: "furniture-repair", name: "Chair, Bed & Table Repair", price: 349, time: "45 mins", rating: 4.7, description: "Tightening loose joints, leveling legs, fixing squeaks and wood polish touchups.", popular: true, image: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=600&auto=format&fit=crop&q=80" }
    ],
    professionals: [
      {
        id: "carp-1",
        name: "Dinesh Carpenter",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        rating: 4.8,
        reviewsCount: 210,
        experience: "9 years",
        completedJobs: 370,
        hourlyRate: 350,
        badge: "Furniture Specialist",
        skills: ["Lock Fitting", "Custom Modular", "Hinge Alignment"],
        verified: true,
        available: true,
        responseTime: "25 mins",
        bio: "Master artisan skilled in all types of engineered wood, teak repairs, and security hardware installation."
      }
    ]
  },
  {
    id: "cooking",
    name: "Cook",
    title: "Home Cook & Chef Services",
    subtitle: "Professional cooks for daily meals, party catering, and special occasion preparations.",
    icon: "restaurant",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&auto=format&fit=crop&q=80",
    badge: "Hygiene Certified",
    rating: 4.8,
    reviewsCount: 1150,
    startingPrice: 399,
    description: "Verified home cooks and trained chefs for daily tiffin, party meals, festival cooking, and dietary-specific preparations.",
    subServices: [
      { id: "daily-cook", name: "Daily Home Cook (Monthly)", price: 4999, time: "1-2 hours/day", rating: 4.8, description: "Dedicated cook for breakfast, lunch, and dinner on a monthly subscription basis.", popular: true, image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&auto=format&fit=crop&q=80" },
      { id: "party-cook", name: "Party & Event Catering", price: 1999, time: "3-5 hours", rating: 4.9, description: "Professional chef service for house parties, birthdays, kitty parties, and festivals.", popular: true, image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&auto=format&fit=crop&q=80" },
      { id: "one-time-meal", name: "One-Time Meal Preparation", price: 399, time: "1-2 hours", rating: 4.7, description: "Single-visit meal preparation including grocery shopping assistance.", popular: false, image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&auto=format&fit=crop&q=80" },
      { id: "special-diet", name: "Special Diet & Health Meals", price: 599, time: "1-2 hours", rating: 4.8, description: "Diabetic-friendly, Jain, vegan, keto, or medical diet meal preparation by trained cooks.", popular: false, image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&auto=format&fit=crop&q=80" }
    ],
    professionals: [
      {
        id: "cook-1",
        name: "Sunita Devi",
        avatar: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=150&auto=format&fit=crop&q=80",
        rating: 4.9,
        reviewsCount: 320,
        experience: "12 years",
        completedJobs: 680,
        hourlyRate: 300,
        badge: "Master Chef",
        skills: ["North Indian", "South Indian", "Chinese", "Party Catering"],
        verified: true,
        available: true,
        responseTime: "30 mins",
        bio: "Experienced home chef specializing in North Indian, South Indian, and Continental cuisines. Expert in large-scale party catering."
      },
      {
        id: "cook-2",
        name: "Ramesh Yadav",
        avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80",
        rating: 4.8,
        reviewsCount: 195,
        experience: "7 years",
        completedJobs: 410,
        hourlyRate: 250,
        badge: "Top Rated",
        skills: ["Mughlai", "Tandoori", "Street Food", "Baking"],
        verified: true,
        available: true,
        responseTime: "20 mins",
        bio: "Specialist in Mughlai and tandoori cuisine with extensive catering experience for weddings and corporate events."
      }
    ]
  },
  {
    id: "painting",
    name: "Painter",
    title: "House Painting & Wall Finishing",
    subtitle: "Interior and exterior painting, texture finishes, waterproofing, and wall art services.",
    icon: "format_paint",
    image: "https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=600&auto=format&fit=crop&q=80",
    badge: "Premium Finish",
    rating: 4.7,
    reviewsCount: 870,
    startingPrice: 999,
    description: "Licensed painters for fresh coats, texture painting, crack filling, waterproofing, and decorative wall finishes.",
    subServices: [
      { id: "room-paint", name: "Single Room Painting", price: 999, time: "4-6 hours", rating: 4.7, description: "Complete repainting of one room including primer, putty, and 2-coat finish.", popular: true, image: "https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=600&auto=format&fit=crop&q=80" },
      { id: "full-house-paint", name: "Full House Painting", price: 4999, time: "2-4 days", rating: 4.8, description: "Complete interior painting package with color consultation, furniture covering, and cleanup.", popular: true, image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600&auto=format&fit=crop&q=80" },
      { id: "texture-wall", name: "Texture & Accent Wall", price: 1499, time: "3-4 hours", rating: 4.9, description: "Designer texture finishes, stencil art, and accent walls with premium materials.", popular: false, image: "https://images.unsplash.com/photo-1615529328331-f8917597711f?w=600&auto=format&fit=crop&q=80" },
      { id: "waterproofing", name: "Waterproofing & Damp Treatment", price: 1999, time: "1-2 days", rating: 4.8, description: "Chemical waterproofing for walls, terraces, and bathrooms to prevent seepage and dampness.", popular: false, image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&auto=format&fit=crop&q=80" }
    ],
    professionals: [
      {
        id: "paint-1",
        name: "Mohammad Arif",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
        rating: 4.8,
        reviewsCount: 245,
        experience: "15 years",
        completedJobs: 520,
        hourlyRate: 400,
        badge: "Master Painter",
        skills: ["Interior Design", "Texture Finish", "Waterproofing", "Color Consultation"],
        verified: true,
        available: true,
        responseTime: "30 mins",
        bio: "Award-winning master painter with 15+ years specializing in luxury residential interiors, Italian textures, and premium finishes."
      },
      {
        id: "paint-2",
        name: "Suresh Kumar",
        avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
        rating: 4.7,
        reviewsCount: 180,
        experience: "10 years",
        completedJobs: 340,
        hourlyRate: 350,
        badge: "Verified Pro",
        skills: ["Exterior Painting", "Crack Repair", "Primer Specialist"],
        verified: true,
        available: true,
        responseTime: "25 mins",
        bio: "Experienced in full-house painting projects, exterior coatings, and weatherproofing treatments."
      }
    ]
  },
  {
    id: "mechanic",
    name: "Mechanic",
    title: "Vehicle & Appliance Mechanic",
    subtitle: "Car servicing, bike repair, home appliance repair, and AC/washing machine maintenance.",
    icon: "build",
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600&auto=format&fit=crop&q=80",
    badge: "Certified Technician",
    rating: 4.7,
    reviewsCount: 1040,
    startingPrice: 349,
    description: "Skilled mechanics for car servicing, bike repairs, washing machine fixes, AC gas refills, and general appliance maintenance.",
    subServices: [
      { id: "car-service", name: "Car Basic Service & Checkup", price: 999, time: "2-3 hours", rating: 4.8, description: "Oil change, filter replacement, brake check, fluid top-up, and general inspection.", popular: true, image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600&auto=format&fit=crop&q=80" },
      { id: "bike-repair", name: "Bike & Scooter Repair", price: 349, time: "1-2 hours", rating: 4.7, description: "Puncture repair, chain adjustment, brake servicing, and general tune-up.", popular: true, image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop&q=80" },
      { id: "ac-repair", name: "AC Service & Gas Refill", price: 599, time: "1-2 hours", rating: 4.9, description: "AC deep cleaning, gas refill, compressor check, and cooling optimization.", popular: true, image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&auto=format&fit=crop&q=80" },
      { id: "washing-machine", name: "Washing Machine Repair", price: 449, time: "1-2 hours", rating: 4.7, description: "Drum repair, water inlet valve replacement, motor issues, and vibration fixes.", popular: false, image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=600&auto=format&fit=crop&q=80" }
    ],
    professionals: [
      {
        id: "mech-1",
        name: "Ravi Tiwari",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
        rating: 4.9,
        reviewsCount: 290,
        experience: "11 years",
        completedJobs: 610,
        hourlyRate: 400,
        badge: "Expert Mechanic",
        skills: ["Car Servicing", "AC Repair", "Engine Diagnostics", "Brake Systems"],
        verified: true,
        available: true,
        responseTime: "20 mins",
        bio: "Certified automotive technician with 11+ years handling all car brands, AC systems, and home appliance repairs."
      },
      {
        id: "mech-2",
        name: "Ajay Gupta",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
        rating: 4.7,
        reviewsCount: 165,
        experience: "6 years",
        completedJobs: 280,
        hourlyRate: 300,
        badge: "Top Rated",
        skills: ["Bike Repair", "Washing Machine", "Refrigerator", "Electrical Appliances"],
        verified: true,
        available: true,
        responseTime: "25 mins",
        bio: "Specialist in two-wheeler servicing and home appliance repairs including washing machines and refrigerators."
      }
    ]
  },
  {
    id: "gardening",
    name: "Gardener",
    title: "Gardening & Landscaping",
    subtitle: "Plant care, lawn maintenance, terrace garden setup, and landscaping design services.",
    icon: "yard",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&auto=format&fit=crop&q=80",
    badge: "Green Expert",
    rating: 4.8,
    reviewsCount: 760,
    startingPrice: 299,
    description: "Professional gardeners for lawn mowing, plant care, terrace garden setup, tree trimming, and seasonal planting services.",
    subServices: [
      { id: "lawn-care", name: "Lawn Mowing & Maintenance", price: 299, time: "1-2 hours", rating: 4.8, description: "Regular lawn mowing, edging, weed removal, and grass health treatment.", popular: true, image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&auto=format&fit=crop&q=80" },
      { id: "terrace-garden", name: "Terrace & Balcony Garden Setup", price: 1499, time: "3-5 hours", rating: 4.9, description: "Complete terrace garden design with planters, soil, drainage, and seasonal plants.", popular: true, image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&auto=format&fit=crop&q=80" },
      { id: "tree-trimming", name: "Tree & Hedge Trimming", price: 499, time: "1-3 hours", rating: 4.7, description: "Professional tree pruning, hedge shaping, and overgrown branch removal.", popular: false, image: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=600&auto=format&fit=crop&q=80" },
      { id: "plant-care", name: "Indoor Plant Care & Consultation", price: 349, time: "1 hour", rating: 4.8, description: "Expert advice on indoor plants, pest treatment, repotting, and watering schedules.", popular: false, image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&auto=format&fit=crop&q=80" }
    ],
    professionals: [
      {
        id: "gard-1",
        name: "Mohan Lal",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        rating: 4.9,
        reviewsCount: 210,
        experience: "14 years",
        completedJobs: 490,
        hourlyRate: 250,
        badge: "Master Gardener",
        skills: ["Landscaping", "Terrace Gardens", "Organic Farming", "Tree Surgery"],
        verified: true,
        available: true,
        responseTime: "30 mins",
        bio: "Expert horticulturist with 14+ years in residential landscaping, terrace garden design, and organic kitchen garden setups."
      },
      {
        id: "gard-2",
        name: "Priya Verma",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
        rating: 4.8,
        reviewsCount: 145,
        experience: "5 years",
        completedJobs: 260,
        hourlyRate: 200,
        badge: "Plant Specialist",
        skills: ["Indoor Plants", "Balcony Gardens", "Pest Control", "Seasonal Planting"],
        verified: true,
        available: true,
        responseTime: "20 mins",
        bio: "Certified plant care specialist focusing on urban balcony gardens, indoor greenery, and sustainable gardening practices."
      }
    ]
  }
];

export const seedDatabase = async () => {
  try {
    const serviceCount = await Service.countDocuments();
    if (serviceCount === 0) {
      console.log('[Seeder] Populating initial service catalog in MongoDB...');
      await Service.insertMany(INITIAL_SERVICES);
      console.log('[Seeder] Services seeded successfully!');
    }

    const bookingCount = await Booking.countDocuments();
    if (bookingCount === 0) {
      console.log('[Seeder] Populating initial demo bookings in MongoDB...');
      await Booking.create({
        bookingId: "HE-90421",
        customerName: "Priyanshu",
        customerEmail: "priyanshu@example.com",
        customerPhone: "+91 98765 43210",
        serviceId: "electrician",
        serviceName: "Electrician Services",
        subServiceName: "Fan & Light Repair/Install",
        professionalId: "elec-1",
        professionalName: "Vikram Sharma",
        professionalAvatar: "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150&auto=format&fit=crop&q=80",
        professionalRating: 4.9,
        date: "Tomorrow, 10:30 AM",
        rawDate: "2026-09-10",
        timeSlot: "10:30 AM",
        address: "Flat 402, Sunshine Heights, Sector 62, Noida",
        status: "Confirmed",
        amount: 349,
        paymentMethod: "UPI (Paid)",
        bookingOtp: "4819",
        instructions: "Please ring the secondary bell upon arrival."
      });
      console.log('[Seeder] Demo booking seeded successfully!');
    }

    const jobCount = await WorkerJob.countDocuments();
    if (jobCount === 0) {
      console.log('[Seeder] Populating initial worker jobs in MongoDB...');
      await WorkerJob.create([
        {
          jobId: "JOB-4019",
          customerName: "Sneha Reddy",
          customerPhone: "+91 98765 43210",
          serviceTitle: "Fan & Light Repair",
          scheduledTime: "Today at 03:00 PM",
          distance: "2.4 km away",
          address: "Tower 3, Apt 804, DLF Phase 5, Gurugram",
          amount: 350,
          status: "Pending Acceptance"
        },
        {
          jobId: "JOB-4020",
          customerName: "Amitabh Sen",
          customerPhone: "+91 98111 22334",
          serviceTitle: "Full Home Electrical Checkup",
          scheduledTime: "Today at 05:30 PM",
          distance: "4.1 km away",
          address: "House 52, Sector 15, Noida",
          amount: 999,
          status: "Confirmed"
        }
      ]);
      console.log('[Seeder] Worker jobs seeded successfully!');
    }

    const userCount = await User.countDocuments();
    if (userCount === 0) {
      console.log('[Seeder] Populating default platform users in MongoDB...');
      await User.create([
        {
          name: "Priyanshu",
          email: "priyanshu@example.com",
          password: "password123",
          phone: "+91 98765 43210",
          role: "consumer",
          address: "Flat 402, Sunshine Heights, Sector 62, Noida"
        },
        {
          name: "Vikram Sharma (Electrician Pro)",
          email: "vikram.elec@homeease.com",
          password: "password123",
          phone: "+91 98111 22334",
          role: "worker",
          address: "Sector 18, Noida (Master Electrician, 8+ Years)"
        },
        {
          name: "HomeEase Admin",
          email: "admin@homeease.com",
          password: "admin123",
          phone: "+91 99999 88888",
          role: "admin",
          address: "HQ Central Command, Cyber City, Gurugram"
        }
      ]);
      console.log('[Seeder] Default users seeded successfully!');
    }
  } catch (err) {
    console.error('[Seeder] Error during database seeding:', err.message);
  }
};
