import Service from '../models/Service.js';
import Booking from '../models/Booking.js';
import User from '../models/User.js';
import { INITIAL_SERVICES } from '../services/seedData.js';
import { config } from '../config/index.js';

/**
 * Multilingual keywords dictionary for fast fallback classification
 */
const SERVICE_KEYWORDS = {
  electrician: [
    'electrician', 'electric', 'current', 'wire', 'wiring', 'switch', 'socket', 'plug',
    'light', 'bulb', 'fan', 'ac', 'cooler', 'geyser', 'refrigerator', 'fridge', 'short circuit',
    'mcb', 'tripping', 'power', 'fuse', 'bijli', 'pankha', 'batti', 'tar', 'chulha',
    'power cut', 'voltage', 'inverter', 'spark', 'chamak', 'bijlee', 'air conditioner',
    'cooling', 'thanda', 'heatin'
  ],
  plumbing: [
    'plumber', 'plumbing', 'pipe', 'leak', 'leaking', 'tap', 'drain', 'clog', 'clogged',
    'water', 'flush', 'toilet', 'bathroom', 'sink', 'shower', 'tank', 'paani', 'nal',
    'nalwala', 'seepage', 'overflow', 'gyser pipe', 'basin', 'commode', 'sewer'
  ],
  cleaning: [
    'clean', 'cleaning', 'deep clean', 'sweep', 'mop', 'maid', 'dust', 'dusting',
    'sofa', 'carpet', 'kitchen cleaning', 'washroom', 'bathroom cleaning', 'pest', 'germs',
    'safai', 'dhulai', 'ganda', 'kachra', 'sparkling', 'housekeeping', 'sanitization'
  ],
  carpenter: [
    'carpenter', 'wood', 'furniture', 'door', 'lock', 'handle', 'table', 'chair',
    'bed', 'wardrobe', 'shelf', 'hinge', 'cabinet', 'darwaza', 'talak', 'lakdi',
    'almirah', 'khati', 'repair wood'
  ],
  cooking: [
    'cook', 'cooking', 'chef', 'meal', 'food', 'breakfast', 'lunch', 'dinner', 'tiffin',
    'catering', 'party food', 'khana', 'rasoi', 'roti', 'sabzi', 'dal', 'biryani',
    'kitchen help', 'maharaj', 'bawarchee', 'banquet', 'recipe', 'thali', 'nashta',
    'menu', 'diet food', 'vegan', 'keto', 'healthy meal', 'home chef', 'bawarchi',
    'party cook', 'festival cooking', 'daily cook', 'monthly cook', 'meal prep'
  ],
  painting: [
    'paint', 'painting', 'painter', 'wall paint', 'house paint', 'room paint', 'colour',
    'color', 'whitewash', 'texture', 'putty', 'primer', 'waterproof', 'damp', 'seepage wall',
    'rang', 'rangai', 'peeling', 'crack wall', 'accent wall', 'distemper', 'emulsion',
    'wall finish', 'exterior paint', 'interior paint', 'deewar', 'wall art'
  ],
  mechanic: [
    'mechanic', 'car', 'bike', 'vehicle', 'engine', 'tyre', 'tire', 'brake', 'oil change',
    'car service', 'bike repair', 'scooter', 'motorcycle', 'auto', 'gaadi', 'car wash',
    'puncture', 'battery', 'clutch', 'gear', 'radiator', 'suspension', 'alignment',
    'washing machine', 'appliance repair', 'ac service', 'ac repair', 'compressor',
    'gas refill', 'refrigerator repair', 'microwave repair'
  ],
  gardening: [
    'garden', 'gardening', 'gardener', 'plant', 'plants', 'lawn', 'grass', 'tree',
    'hedge', 'landscaping', 'landscape', 'flower', 'pot', 'planter', 'terrace garden',
    'balcony garden', 'mowing', 'trimming', 'pruning', 'weed', 'compost', 'soil',
    'bageechi', 'bagicha', 'paudha', 'ped', 'ghas', 'hara bhara', 'indoor plant',
    'outdoor plant', 'kitchen garden', 'organic garden', 'bonsai', 'creeper'
  ]
};

const EMERGENCY_KEYWORDS = [
  'emergency', 'urgent', 'immediately', 'jaldi', 'turant', 'abhee', 'right now',
  'burst', 'pipe burst', 'flooding', 'short circuit', 'fire', 'sparking',
  'shock', 'gas leak', 'water overflowing', 'drowning', 'khatra', 'danger'
];

const TRACKING_KEYWORDS = [
  'where is my worker', 'track', 'tracking', 'status', 'kaha hai', 'kahan hai',
  'kab aayega', 'pahucha', 'arrival', 'pro location', 'booking status',
  'meri booking', 'kaha tak', 'otp', 'pin'
];

/**
 * Detect language of query (en, hi, hinglish)
 */
const detectLanguage = (text = '') => {
  const t = text.toLowerCase();
  if (/[\u0900-\u097F]/.test(t)) return 'hindi';
  const hinglishWords = ['hai', 'mera', 'meri', 'kaha', 'kahan', 'chahiye', 'karna', 'karo', 'paani', 'bijli', 'batao', 'aayega', 'nahi', 'ho', 'gaya', 'bahut', 'kharab'];
  if (hinglishWords.some(w => new RegExp(`\\b${w}\\b`, 'i').test(t))) return 'hinglish';
  return 'english';
};

/**
 * Call Groq Cloud API LLM
 */
async function callGroqLLM({ message, services, activeBooking, user, lang }) {
  if (!config.groqApiKey) return null;

  const servicesContext = services.map(s => 
    `- ID: "${s.id}", Name: "${s.name}" (Title: "${s.title}"), Starts at ₹${s.startingPrice}, Sub-packages: [${s.subServices?.map(sub => sub.name + ' (₹' + sub.price + ')').join(', ')}]`
  ).join('\n');

  const bookingContext = activeBooking
    ? `User has an active booking: ID #${activeBooking.bookingId}, Service: "${activeBooking.serviceName}" (${activeBooking.subServiceName}), Status: "${activeBooking.status}", Assigned Pro: "${activeBooking.professionalName}", Scheduled: "${activeBooking.date}", PIN: "${activeBooking.bookingOtp}".`
    : 'User does not currently have any active booking.';

  const systemPrompt = `You are the official AI Assistant for "HomeEase", a trusted home services platform in India.
You understand English, Hindi, and Hinglish seamlessly.

CURRENT DATABASE SERVICES:
${servicesContext}

CURRENT USER CONTEXT:
${bookingContext}
Logged in user: ${user ? `${user.name} (${user.email})` : 'Guest user'}

STRICT POLICIES & CONSTRAINTS:
1. You MUST NOT cancel or reschedule bookings directly. Politely guide the user to their "My Bookings" dashboard.
2. You MUST NOT accept or file complaints or support tickets directly. Guide them to rate completed bookings or call customer support.
3. If the user describes a problem (e.g., "AC cooling nahi ho rahi", "pipe leak", "bathroom dirty"), identify the matching service from the database (electrician, plumbing, cleaning, or carpenter), state the starting price, and recommend booking.
4. If the user asks where their worker is or asks for booking status, use the active booking details provided above.
5. If the user indicates an emergency (pipe burst, severe leak, sparking, fire hazard), mark "isEmergency": true and provide quick safety advice.
6. Keep answers friendly, concise, natural, and reply in the same language/script (English, Hindi, or Hinglish) as the user.

OUTPUT FORMAT:
Respond ONLY with a valid JSON object matching this schema:
{
  "reply": "Your conversational response in the user's language",
  "intent": "RECOMMEND_SERVICE" | "TRACK_BOOKING" | "EMERGENCY" | "MANAGEMENT_REDIRECT" | "SUPPORT_REDIRECT" | "GREETING",
  "matchedServiceId": "electrician" | "plumbing" | "cleaning" | "carpenter" | "cooking" | "painting" | "mechanic" | "gardening" | null,
  "isEmergency": boolean,
  "quickReplies": ["3 to 4 short action suggestions"]
}`;

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${config.groqApiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: config.groqModel || 'qwen/qwen3.8-27b',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: message }
      ],
      temperature: 0.2
    })
  });

  if (!response.ok) {
    const errText = await response.text();
    console.warn('[Groq API Error]:', errText);
    return null;
  }

  const data = await response.json();
  const rawContent = data.choices?.[0]?.message?.content?.trim();
  if (!rawContent) return null;

  try {
    // Clean code fences if present
    const cleaned = rawContent.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleaned);
  } catch (e) {
    // If not strict JSON, return parsed text reply
    return {
      reply: rawContent,
      intent: 'GREETING',
      matchedServiceId: null,
      isEmergency: false,
      quickReplies: ['⚡ Electrician', '🔧 Plumber', '🧹 Cleaning', '🍳 Cook', '🎨 Painter', '🔧 Mechanic', '🌿 Gardener']
    };
  }
}

/**
 * Main AI Chat Assistant Controller
 */
export const handleAIChat = async (req, res, next) => {
  try {
    const { message, context = {} } = req.body;
    const user = req.user; // If authenticated

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Message content is required'
      });
    }

    const cleanMsg = message.trim().toLowerCase();
    const lang = detectLanguage(message);

    // Fetch live services from MongoDB
    let services = await Service.find();
    if (!services || services.length === 0) {
      services = INITIAL_SERVICES;
    }

    // Fetch user's latest booking from MongoDB
    let activeBooking = null;
    if (user) {
      activeBooking = await Booking.findOne({
        $or: [{ user: user._id }, { customerEmail: user.email }],
        status: { $ne: 'Cancelled' }
      }).sort({ createdAt: -1 });
    }

    if (!activeBooking) {
      activeBooking = await Booking.findOne({
        status: { $ne: 'Cancelled' }
      }).sort({ createdAt: -1 });
    }

    // Attempt Groq LLM Inference first
    let groqResult = null;
    try {
      groqResult = await callGroqLLM({
        message,
        services,
        activeBooking,
        user,
        lang
      });
    } catch (llmErr) {
      console.warn('[Groq LLM call failed, using built-in NLU]:', llmErr.message);
    }

    // 1. If Groq responded with structured output, assemble enriched payload
    if (groqResult && groqResult.reply) {
      let serviceCard = null;
      let workers = null;
      let trackingCard = null;
      let emergencyCard = null;

      // Match Service
      const targetServiceId = groqResult.matchedServiceId || (
        SERVICE_KEYWORDS.electrician.some(k => cleanMsg.includes(k)) ? 'electrician' :
        SERVICE_KEYWORDS.plumbing.some(k => cleanMsg.includes(k)) ? 'plumbing' :
        SERVICE_KEYWORDS.cleaning.some(k => cleanMsg.includes(k)) ? 'cleaning' :
        SERVICE_KEYWORDS.carpenter.some(k => cleanMsg.includes(k)) ? 'carpenter' :
        SERVICE_KEYWORDS.cooking.some(k => cleanMsg.includes(k)) ? 'cooking' :
        SERVICE_KEYWORDS.painting.some(k => cleanMsg.includes(k)) ? 'painting' :
        SERVICE_KEYWORDS.mechanic.some(k => cleanMsg.includes(k)) ? 'mechanic' :
        SERVICE_KEYWORDS.gardening.some(k => cleanMsg.includes(k)) ? 'gardening' : null
      );

      if (targetServiceId && (groqResult.intent === 'RECOMMEND_SERVICE' || !groqResult.intent)) {
        const matchedService = services.find(s => s.id === targetServiceId) || INITIAL_SERVICES.find(s => s.id === targetServiceId);
        if (matchedService) {
          serviceCard = {
            id: matchedService.id,
            name: matchedService.name,
            title: matchedService.title,
            subtitle: matchedService.subtitle,
            icon: matchedService.icon,
            startingPrice: matchedService.startingPrice,
            rating: matchedService.rating,
            badge: matchedService.badge,
            subServices: (matchedService.subServices || []).slice(0, 3)
          };

          workers = (matchedService.professionals || []).slice(0, 2).map(p => ({
            id: p.id,
            name: p.name,
            avatar: p.avatar,
            rating: p.rating,
            experience: p.experience,
            hourlyRate: p.hourlyRate,
            badge: p.badge,
            responseTime: p.responseTime,
            skills: p.skills || []
          }));
        }
      }

      // Tracking Card
      if (groqResult.intent === 'TRACK_BOOKING' || TRACKING_KEYWORDS.some(kw => cleanMsg.includes(kw))) {
        if (activeBooking) {
          trackingCard = {
            bookingId: activeBooking.bookingId,
            serviceName: activeBooking.serviceName,
            subServiceName: activeBooking.subServiceName,
            status: activeBooking.status,
            professionalName: activeBooking.professionalName,
            professionalAvatar: activeBooking.professionalAvatar,
            professionalRating: activeBooking.professionalRating,
            bookingOtp: activeBooking.bookingOtp,
            scheduledTime: activeBooking.date
          };
        }
      }

      // Emergency Card
      if (groqResult.isEmergency || groqResult.intent === 'EMERGENCY' || EMERGENCY_KEYWORDS.some(kw => cleanMsg.includes(kw))) {
        const emergencyCat = targetServiceId || (/pipe|water|leak|flood|drain/i.test(cleanMsg) ? 'plumbing' : 'electrician');
        const s = services.find(srv => srv.id === emergencyCat) || INITIAL_SERVICES[0];
        emergencyCard = {
          title: `Emergency ${s?.name || 'Rapid'} Dispatch`,
          eta: '15 - 30 Minutes Arrival',
          startingPrice: (s?.startingPrice || 299) + 100,
          serviceId: emergencyCat,
          safetyTip: emergencyCat === 'electrician' ? 'Turn off main MCB switch if sparking occurs.' : 'Shut off the main water valve immediately.'
        };
      }

      return res.status(200).json({
        success: true,
        source: 'groq_llm',
        model: config.groqModel || 'qwen/qwen3.8-27b',
        reply: groqResult.reply,
        intent: groqResult.intent || (isEmergency ? 'EMERGENCY' : (trackingCard ? 'TRACK_BOOKING' : (serviceCard ? 'RECOMMEND_SERVICE' : 'GREETING'))),
        serviceCard,
        workers,
        trackingCard,
        emergencyCard,
        quickReplies: groqResult.quickReplies && groqResult.quickReplies.length > 0 ? groqResult.quickReplies : ['Book Service', 'Check Prices', 'Track Booking']
      });
    }

    // 2. High-Accuracy Built-in NLU Fallback (if Groq network is unreachable)
    // Check constraints
    if (/(cancel|reschedule|delete|badalna|date change)/i.test(cleanMsg) && /(booking|appointment)/i.test(cleanMsg)) {
      const reply = lang === 'hindi'
        ? "बुकिंग रद्द या पुनर्निर्धारित करने के लिए कृपया अपने 'My Bookings' सेक्शन का उपयोग करें। क्या आप वहाँ जाना चाहते हैं?"
        : (lang === 'hinglish'
          ? "Bookings ko cancel ya reschedule karne ke liye aap directly 'My Bookings' dashboard me jaa sakte hain. Main waha navigate karne me madad kar sakta hoon."
          : "For your security, bookings can be modified or rescheduled directly from your 'My Bookings' dashboard. Would you like to navigate there?");

      return res.status(200).json({
        success: true,
        source: 'builtin_nlu',
        intent: 'MANAGEMENT_REDIRECT',
        reply,
        quickReplies: ['Go to My Bookings', 'Find a New Service', 'Track Current Booking']
      });
    }

    if (/(complaint|shikayat|ticket|grievance|refund issue)/i.test(cleanMsg)) {
      const reply = lang === 'hindi'
        ? "सेवा प्रतिक्रिया के लिए आप पूर्ण बुकिंग पर रेटिंग दे सकते हैं, या हमारी 24x7 ग्राहक सहायता टीम से संपर्क कर सकते हैं।"
        : (lang === 'hinglish'
          ? "Service quality feedback ke liye aap completed booking par Rate & Review de sakte hain, ya customer support helpline par contact kar sakte hain."
          : "For feedback or assistance with a completed job, you can submit a rating under 'My Bookings' or contact our 24/7 HomeEase helpline.");

      return res.status(200).json({
        success: true,
        source: 'builtin_nlu',
        intent: 'SUPPORT_REDIRECT',
        reply,
        quickReplies: ['Rate Completed Job', 'Call Support', 'Book New Service']
      });
    }

    // Emergency
    const isEmergency = EMERGENCY_KEYWORDS.some(kw => cleanMsg.includes(kw));
    if (isEmergency) {
      const emergencyCategory = /pipe|water|leak|flood|drain|sink|tank/i.test(cleanMsg) ? 'plumbing' : 'electrician';
      const service = services.find(s => s.id === emergencyCategory) || INITIAL_SERVICES[0];

      const reply = lang === 'hindi'
        ? "⚠️ यह एक आपातकालीन स्थिति लग रही है! होमईज़ 30-मिनट एक्सप्रेस डिस्पैच उपलब्ध है। कृपया सुरक्षित रहें और नीचे दिए गए आपातकालीन सेवा बटन पर टैप करें।"
        : (lang === 'hinglish'
          ? "⚠️ Ye ek emergency lag rahi hai! HomeEase Emergency 30-min express dispatch available hai. Kripya safe rahein aur urgent technician dispatch karein."
          : "⚠️ This appears to be an urgent emergency request! HomeEase Priority 30-Min Dispatch is available for immediate doorstep assistance.");

      return res.status(200).json({
        success: true,
        source: 'builtin_nlu',
        intent: 'EMERGENCY',
        reply,
        emergencyCard: {
          title: `Emergency ${service?.name || 'Rapid'} Dispatch`,
          eta: '15 - 30 Minutes Arrival',
          startingPrice: (service?.startingPrice || 299) + 100,
          serviceId: emergencyCategory,
          safetyTip: emergencyCategory === 'electrician' ? 'Turn off main MCB power switch immediately if sparking occurs.' : 'Shut off the main water valve to prevent overflow.'
        },
        quickReplies: ['Book Emergency Pro', 'Call Emergency Hotline', 'Find Regular Service']
      });
    }

    // Tracking
    const isTracking = TRACKING_KEYWORDS.some(kw => cleanMsg.includes(kw));
    if (isTracking) {
      if (activeBooking) {
        const reply = lang === 'hindi'
          ? `आपकी बुकिंग #${activeBooking.bookingId} (${activeBooking.serviceName}) का वर्तमान स्टेटस है: "${activeBooking.status}"। आपके विशेषज्ञ हैं ${activeBooking.professionalName}।`
          : (lang === 'hinglish'
            ? `Aapki booking #${activeBooking.bookingId} (${activeBooking.serviceName}) ka current status "${activeBooking.status}" hai. Assigned professional: ${activeBooking.professionalName}.`
            : `Your booking #${activeBooking.bookingId} for ${activeBooking.serviceName} is currently "${activeBooking.status}". Technician: ${activeBooking.professionalName}.`);

        return res.status(200).json({
          success: true,
          source: 'builtin_nlu',
          intent: 'TRACK_BOOKING',
          reply,
          trackingCard: {
            bookingId: activeBooking.bookingId,
            serviceName: activeBooking.serviceName,
            subServiceName: activeBooking.subServiceName,
            status: activeBooking.status,
            professionalName: activeBooking.professionalName,
            professionalAvatar: activeBooking.professionalAvatar,
            professionalRating: activeBooking.professionalRating,
            bookingOtp: activeBooking.bookingOtp,
            scheduledTime: activeBooking.date
          },
          quickReplies: ['Open Live Tracker', 'Book Another Service', 'My Bookings']
        });
      }
    }

    // Service Recommendation
    let matchedCatId = null;
    for (const [catId, keywords] of Object.entries(SERVICE_KEYWORDS)) {
      if (keywords.some(kw => cleanMsg.includes(kw))) {
        matchedCatId = catId;
        break;
      }
    }

    if (matchedCatId) {
      const service = services.find(s => s.id === matchedCatId) || INITIAL_SERVICES.find(s => s.id === matchedCatId);
      const workers = (service?.professionals || []).slice(0, 2).map(p => ({
        id: p.id,
        name: p.name,
        avatar: p.avatar,
        rating: p.rating,
        experience: p.experience,
        hourlyRate: p.hourlyRate,
        badge: p.badge,
        responseTime: p.responseTime,
        skills: p.skills || []
      }));

      const reply = lang === 'hindi'
        ? `आपकी आवश्यकता के अनुसार, हम **${service?.title || service?.name}** की सलाह देते हैं। शुरुआती मूल्य ₹${service?.startingPrice || 299} है। नीचे उपलब्ध विशेषज्ञों में से चुनें:`
        : (lang === 'hinglish'
          ? `Aapke problem ke liye **${service?.title || service?.name}** best rahega. Starting price ₹${service?.startingPrice || 299} hai. Available verified professionals niche diye gaye hain:`
          : `Based on your description, I recommend **${service?.title || service?.name}**. Estimated pricing starts from ₹${service?.startingPrice || 299} with 100% verified professionals.`);

      return res.status(200).json({
        success: true,
        source: 'builtin_nlu',
        intent: 'RECOMMEND_SERVICE',
        reply,
        serviceCard: {
          id: service?.id,
          name: service?.name,
          title: service?.title,
          subtitle: service?.subtitle,
          icon: service?.icon,
          startingPrice: service?.startingPrice,
          rating: service?.rating,
          badge: service?.badge,
          subServices: (service?.subServices || []).slice(0, 3)
        },
        workers,
        quickReplies: [`Book ${service?.name}`, 'Check Price Breakdown', 'View All Services']
      });
    }

    // Fallback Greeting
    const fallbackReply = lang === 'hindi'
      ? "मैं होमईज़ एआई सहायक हूँ। आप इलेक्ट्रीशियन, प्लंबर, डीप क्लीनिंग, कारपेंटर, कुक, पेंटर, मैकेनिक या माली सेवा के लिए बता सकते हैं। आप क्या काम करवाना चाहते हैं?"
      : (lang === 'hinglish'
        ? "Main HomeEase AI Assistant hoon. Main Electrician, Plumber, Deep Cleaning, Carpenter, Cook, Painter, Mechanic, ya Gardener services find aur book karne me madad kar sakta hoon. Kripya apni requirement batayein."
        : "I am your HomeEase AI Assistant. I can help you discover certified electricians, plumbers, cleaners, carpenters, cooks, painters, mechanics, and gardeners, check pricing, or track bookings. How can I help you today?");

    return res.status(200).json({
      success: true,
      source: 'builtin_nlu',
      intent: 'GREETING',
      reply: fallbackReply,
      quickReplies: ['⚡ Electrician', '🔧 Plumber', '🧹 Cleaning', '🪚 Carpenter', '🍳 Cook', '🎨 Painter', '🔧 Mechanic', '🌿 Gardener']
    });

  } catch (error) {
    next(error);
  }
};
