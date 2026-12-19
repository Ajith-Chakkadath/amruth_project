import Event from "../../organizer/models/Event.model.js";
import Registration from "../models/Registration.model.js";
import mongoose from "mongoose";

// ═════════════════════════════════════════════════════════════
// HELPERS
// ═════════════════════════════════════════════════════════════

const getPagination = (query) => {
  const page = Math.max(1, parseInt(query.page) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(query.limit) || 10));
  const skip = (page - 1) * limit;
  return { page, limit, skip };
};

const formatPrice = (event) => {
  if (event.ticketType === "free") return "Free";
  if (!event.ticketTiers || event.ticketTiers.length === 0) return "Free";
  const minPrice = Math.min(...event.ticketTiers.map((t) => t.price));
  return `₹${minPrice}`;
};

const formatCard = (e) => ({
  id: e._id,
  title: e.title,
  category: e.category,
  eventType: e.eventType,
  startDate: e.startDate,
  startTime: e.startTime,
  venueAddress: e.venueAddress || null,
  meetingLink: e.meetingLink || null,
  coverImage: e.coverImage || null,
  price: formatPrice(e),
  ticketType: e.ticketType,
  ticketTiers: e.ticketTiers || [],
  attendeeCount: e.attendees?.length || 0,
  attendeeAvatars: e.attendees?.slice(0, 3).map((a) => a.user) || [],
  organizer: e.organizer,
  tags: e.tags || [],
});

// ─────────────────────────────────────────────────────────────
// Date chip → startDate filter
// Chips: upcoming | starting_soon | today | tomorrow |
//        weekend  | next_week     | next_weekend
// ─────────────────────────────────────────────────────────────
const buildDateFilter = (chip) => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  switch (chip) {
    case "today": {
      const end = new Date(today);
      end.setHours(23, 59, 59, 999);
      return { $gte: today, $lte: end };
    }
    case "tomorrow": {
      const start = new Date(today);
      start.setDate(start.getDate() + 1);
      const end = new Date(start);
      end.setHours(23, 59, 59, 999);
      return { $gte: start, $lte: end };
    }
    case "starting_soon": {
      const end = new Date(today);
      end.setDate(end.getDate() + 3);
      return { $gte: now, $lte: end };
    }
    case "weekend": {
      const day = today.getDay();
      const sat = new Date(today);
      sat.setDate(sat.getDate() + (day === 0 ? 0 : 6 - day));
      const sun = new Date(sat);
      sun.setDate(sun.getDate() + 1);
      sun.setHours(23, 59, 59, 999);
      return { $gte: sat, $lte: sun };
    }
    case "next_week": {
      const start = new Date(today);
      start.setDate(start.getDate() + 7);
      const end = new Date(start);
      end.setDate(end.getDate() + 6);
      end.setHours(23, 59, 59, 999);
      return { $gte: start, $lte: end };
    }
    case "next_weekend": {
      const day = today.getDay();
      const sat = new Date(today);
      sat.setDate(sat.getDate() + (day === 0 ? 0 : 6 - day) + 7);
      const sun = new Date(sat);
      sun.setDate(sun.getDate() + 1);
      sun.setHours(23, 59, 59, 999);
      return { $gte: sat, $lte: sun };
    }
    default: // "upcoming"
      return { $gte: now };
  }
};

// ─────────────────────────────────────────────────────────────
// Time of day → startTime regex filter
// startTime stored as "10:00 AM" in schema
// ─────────────────────────────────────────────────────────────
const buildTimeFilter = (chip) => {
  switch (chip) {
    case "morning":
      return { $regex: /^(0[6-9]|1[01]):[0-5][0-9] AM$/i };
    case "afternoon":
      return { $regex: /^(12:[0-5][0-9] PM|0[1-4]:[0-5][0-9] PM)$/i };
    case "evening":
      return { $regex: /^0[5-7]:[0-5][0-9] PM$/i };
    case "night":
      return { $regex: /^(0[8-9]|1[01]):[0-5][0-9] PM$/i };
    default:
      return undefined; // "any" — no filter
  }
};

// ═════════════════════════════════════════════════════════════
// 1. BANNER EVENT  — Home hero card
//    GET /api/user/events/banner
// ═════════════════════════════════════════════════════════════
export const getBannerEvent = async (req, res) => {
  try {
    const event = await Event.findOne({
      status: "published",
      startDate: { $gte: new Date() },
    })
      .sort({ startDate: 1 })
      .populate("organizer", "organizationName organizationLogo")
      .lean();

    if (!event)
      return res
        .status(404)
        .json({ success: false, message: "No upcoming events" });

    return res.status(200).json({ success: true, event: formatCard(event) });
  } catch (error) {
    console.error("getBannerEvent:", error.message);
    return res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

// ═════════════════════════════════════════════════════════════
// 2. ALL EVENTS  — Discover screen (search + category chips)
//    GET /api/user/events
//    ?search=  ?category=Tech  ?sort=dateTime|createdAt  ?page=  ?limit=
// ═════════════════════════════════════════════════════════════
export const getAllEvents = async (req, res) => {
  try {
    const { search, category, sort } = req.query;
    const { page, limit, skip } = getPagination(req.query);

    const query = {
      status: "published",
      startDate: { $gte: new Date() },
    };

    // Category chip — "All" means no filter
    if (category && category !== "All") {
      const cats = category
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean);

      query.category = cats.length === 1 ? cats[0] : { $in: cats };
    }

    // Search
    if (search?.trim()) {
      query.$text = { $search: search.trim() };
    }

    // Sorting
    const finalSort = search?.trim()
      ? { score: { $meta: "textScore" }, startDate: 1 }
      : sort === "createdAt"
        ? { createdAt: -1 }
        : { startDate: 1 };

    // Fetch events
    const [events, total] = await Promise.all([
      Event.find(query)
        .select(search?.trim() ? { score: { $meta: "textScore" } } : {})
        .populate("organizer", "organizationName organizationLogo")
        .sort(finalSort)
        .skip(skip)
        .limit(limit)
        .lean(),

      Event.countDocuments(query),
    ]);

    // ─────────────────────────────
    // Fetch attendees from registrations
    // ─────────────────────────────
    const eventIds = events.map((e) => e._id);

    const registrations = await Registration.find({
      eventId: { $in: eventIds },
      paymentStatus: "completed",
    })
      .populate("userId", "name profileImage email")
      .lean();

    // Group attendees by eventId
    const attendeeMap = {};

    registrations.forEach((reg) => {
      const eventId = reg.eventId.toString();

      if (!attendeeMap[eventId]) {
        attendeeMap[eventId] = [];
      }

      attendeeMap[eventId].push(reg.userId);
    });

    // Final formatted events
    const formattedEvents = events.map((event) => {
      const attendees = attendeeMap[event._id.toString()] || [];

      return {
        ...formatCard(event),

        attendeeCount: attendees.length,

        attendeeAvatars: attendees
          .slice(0, 3)
          .map((user) => ({
            profileImage: user?.profileImage,
            email: user?.email,
          }))
          .filter(Boolean),
      };
    });

    return res.status(200).json({
      success: true,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      hasMore: page * limit < total,

      events: formattedEvents,
    });
  } catch (error) {
    console.error("getAllEvents:", error.message);

    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// ═════════════════════════════════════════════════════════════
// 3. FILTERED EVENTS  — Filter modal (bottom sheet)
//    GET /api/user/events/filter
//    ?timeOfDay=any|morning|afternoon|evening|night
//    ?platform=any|online|physical
//    ?date=upcoming|starting_soon|today|tomorrow|weekend|next_week|next_weekend
//    ?category=Tech  ?search=  ?page=  ?limit=
// ═════════════════════════════════════════════════════════════
export const getFilteredEvents = async (req, res) => {
  try {
    const { timeOfDay, platform, date, category, search } = req.query;
    const { page, limit, skip } = getPagination(req.query);

    const query = { status: "published" };

    // Date chip
    query.startDate = buildDateFilter(date || "upcoming");

    // Platform (Any Platform / Online / In Place)
    if (platform && platform !== "any") query.eventType = platform;

    // Time of day
    const timeFilter = buildTimeFilter(timeOfDay);
    if (timeFilter) query.startTime = timeFilter;

    // Category
    if (category && category !== "All") {
      const cats = category
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean);
      query.category = cats.length === 1 ? cats[0] : { $in: cats };
    }

    // Search
    if (search?.trim()) query.$text = { $search: search.trim() };

    const finalSort = search?.trim()
      ? { score: { $meta: "textScore" }, startDate: 1 }
      : { startDate: 1 };

    const [events, total] = await Promise.all([
      Event.find(query)
        .select(search?.trim() ? { score: { $meta: "textScore" } } : {})
        .populate("organizer", "organizationName organizationLogo")
        .sort(finalSort)
        .skip(skip)
        .limit(limit)
        .lean(),
      Event.countDocuments(query),
    ]);

    return res.status(200).json({
      success: true,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      hasMore: page * limit < total,
      events: events.map(formatCard),
    });
  } catch (error) {
    console.error("getFilteredEvents:", error.message);
    return res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

// ═════════════════════════════════════════════════════════════
// 4. ONLINE EVENTS  — Home list + See All
//    GET /api/user/events/online
//    ?category=  ?search=  ?page=  ?limit=
// ═════════════════════════════════════════════════════════════
export const getOnlineEvents = async (req, res) => {
  try {
    const userId = req.user?.id || null;
    // console.log("REQ USER:", req.user);
    const { category, search, sort } = req.query;
    const { page, limit, skip } = getPagination(req.query);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const query = {
      status: "published",
      eventType: "online",
      startDate: { $gte: today },
    };

    // const query = { status: "published", eventType: "online", startDate: { $gte: new Date() } };
    if (category && category !== "All") query.category = category;
    if (search?.trim()) query.$text = { $search: search.trim() };

    const finalSort = search?.trim()
      ? { score: { $meta: "textScore" }, startDate: 1 }
      : sort === "createdAt"
        ? { createdAt: -1 }
        : { startDate: 1 };

    const [events, total] = await Promise.all([
      Event.find(query)
        .select(search?.trim() ? { score: { $meta: "textScore" } } : {})
        .populate("organizer", "organizationName organizationLogo")
        .sort(finalSort)
        .skip(skip)
        .limit(limit)
        .lean(),
      Event.countDocuments(query),
    ]);

    let registeredEventIds = new Set();

    // only check registrations if user logged in
    if (userId && events.length > 0) {
      const eventIds = events.map((event) => event._id);

      const registrations = await Registration.find({
        userId: userId,
        eventId: { $in: eventIds },
      }).select("eventId");

      registeredEventIds = new Set(
        registrations.map((r) => r.eventId.toString()),
      );
      // console.log("REGISTERED IDS:", [...registeredEventIds]);
    }

    // add isRegistered field
    const formattedEvents = events.map((event) => ({
      ...formatCard(event),
      isRegistered: registeredEventIds.has(event._id.toString()),
    }));

    return res.status(200).json({
      success: true,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      hasMore: page * limit < total,
      events: formattedEvents,
    });
  } catch (error) {
    console.error("getOnlineEvents:", error.message);
    return res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

// ═════════════════════════════════════════════════════════════
// 5. TICKET / PHYSICAL EVENTS  — Home list + See All
//    GET /api/user/events/tickets
//    ?category=  ?search=  ?page=  ?limit=
// ═════════════════════════════════════════════════════════════
export const getTicketEvents = async (req, res) => {
  try {
    const { category, search, sort } = req.query;
    const { page, limit, skip } = getPagination(req.query);

    const query = {
      status: "published",
      eventType: "physical",
      startDate: { $gte: new Date() },
    };
    if (category && category !== "All") query.category = category;
    if (search?.trim()) query.$text = { $search: search.trim() };

    const finalSort = search?.trim()
      ? { score: { $meta: "textScore" }, startDate: 1 }
      : sort === "createdAt"
        ? { createdAt: -1 }
        : { startDate: 1 };

    const [events, total] = await Promise.all([
      Event.find(query)
        .select(search?.trim() ? { score: { $meta: "textScore" } } : {})
        .populate("organizer", "organizationName organizationLogo")
        .sort(finalSort)
        .skip(skip)
        .limit(limit)
        .lean(),
      Event.countDocuments(query),
    ]);

    return res.status(200).json({
      success: true,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      hasMore: page * limit < total,
      events: events.map(formatCard),
    });
  } catch (error) {
    console.error("getTicketEvents:", error.message);
    return res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

// ═════════════════════════════════════════════════════════════
// 6. SINGLE EVENT  — Event Detail screen
//    Returns: full info + rules accordion + ticket tiers
//    GET /api/user/events/:id
// ═════════════════════════════════════════════════════════════
// export const getEventById = async (req, res) => {

//   try {

//     const { id } = req.params;

//     // userId may be undefined for unauthenticated requests — that's fine
//     const userId = req.user?.id || null;

//     if (!id.match(/^[0-9a-fA-F]{24}$/)) {
//       return res
//         .status(400)
//         .json({ success: false, message: "Invalid event ID" });
//     }

//     // Run event fetch + registration check in parallel
//     const [event, registration] = await Promise.all([
//       Event.findOne({ _id: id, status: "published" })
//         .populate("organizer", "organizationName organizationLogo location")
//         .populate("attendees.user", "name profileImage")
//         .lean(),

//       // Only query if user is logged in
//       userId
//         ? Registration.findOne({ event: id, user: userId })
//             .select("status paymentStatus ticketTier ticketCode")
//             .lean()
//         : Promise.resolve(null),
//     ]);

//     if (!event)
//       return res
//         .status(404)
//         .json({ success: false, message: "Event not found" });

//     console.log("Attendees:", event.attendees);

//     // ── Registration state for the Register / Registered button ──
//     // isRegistered = true only when payment is completed (for paid events)
//     // or status is confirmed (for free events)
//     const isRegistered =
//       registration?.status === "confirmed" &&
//       (event.ticketType === "free"
//         ? true
//         : registration?.paymentStatus === "completed");

//     return res.status(200).json({
//       success: true,
//       event: {
//         id: event._id,
//         title: event.title,
//         description: event.description,
//         category: event.category,
//         coverImage: event.coverImage || null,
//         eventType: event.eventType,
//         startDate: event.startDate,
//         startTime: event.startTime,
//         venueAddress: event.venueAddress || null,
//         meetingLink: event.meetingLink || null,
//         price: formatPrice(event),
//         ticketType: event.ticketType,
//         visibility: event.visibility,
//         refundPolicy: event.refundPolicy,
//         organizer: event.organizer,
//         attendeeCount: event.attendees?.length || 0,
//         attendeeAvatars: event.attendees?.slice(0, 3).map((a) => a.user) || [],
//         rules: event.rules || [],
//         ticketTiers:
//           event.ticketTiers?.map((tier) => ({
//             _id: tier._id,
//             name: tier.name,
//             price: tier.price,
//             quantity: tier.quantity,
//             sold: tier.sold,
//             available: tier.quantity - tier.sold,
//             isSoldOut: tier.quantity - tier.sold <= 0,
//           })) || [],
//         tags: event.tags || [],

//         // ── Registration state (drives Register vs Registered button) ──
//         isRegistered,
//         registration: registration
//           ? {
//               id: registration._id,
//               status: registration.status,
//               paymentStatus: registration.paymentStatus,
//               ticketTier: registration.ticketTier,
//               // ticketCode only visible after payment confirmed
//               ticketCode: isRegistered ? registration.ticketCode : null,
//             }
//           : null,
//       },
//     });
//   } catch (error) {
//     console.error("getEventById:", error.message);
//     return res
//       .status(500)
//       .json({ success: false, message: "Server error", error: error.message });
//   }
// };

export const getEventById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id || null;

    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: "Invalid event ID",
      });
    }

    // ─────────────────────────────
    // Fetch event + user registration
    // ─────────────────────────────
    const [event, registration] = await Promise.all([
      Event.findOne({ _id: id, status: "published" })
        .populate("organizer", "organizationName organizationLogo location")
        .lean(),

      userId
        ? Registration.findOne({
            eventId: id,
            userId: userId,
          })
            .select("status paymentStatus ticketTier ticketCode")
            .lean()
        : Promise.resolve(null),
    ]);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    const [attendeeCount, attendees] = await Promise.all([
      Registration.countDocuments({
        eventId: id,
        paymentStatus: "completed",
      }),
      Registration.find({
        eventId: id,
        paymentStatus: "completed",
      })
        .populate("userId", "name profileImage")
        .limit(3),
    ]);

    const attendeeAvatars = attendees.map((a) => a.userId);

    // ─────────────────────────────
    // Registration status
    // ─────────────────────────────
    const isRegistered =
      registration?.status === "confirmed" &&
      (event.ticketType === "free"
        ? true
        : registration?.paymentStatus === "completed");

    return res.status(200).json({
      success: true,
      event: {
        id: event._id,
        title: event.title,
        description: event.description,
        category: event.category,
        coverImage: event.coverImage || null,
        eventType: event.eventType,
        startDate: event.startDate,
        startTime: event.startTime,
        venueAddress: event.venueAddress || null,
        meetingLink: event.meetingLink || null,
        price: formatPrice(event),
        ticketType: event.ticketType,
        visibility: event.visibility,
        refundPolicy: event.refundPolicy,
        organizer: event.organizer,

        // ─────────────────────────────
        // FIXED ATTENDEES
        // ─────────────────────────────
        attendeeCount,
        attendeeAvatars,

        rules: event.rules || [],
        ticketTiers:
          event.ticketTiers?.map((tier) => ({
            _id: tier._id,
            name: tier.name,
            price: tier.price,
            quantity: tier.quantity,
            sold: tier.sold,
            available: tier.quantity - tier.sold,
            isSoldOut: tier.quantity - tier.sold <= 0,
          })) || [],
        tags: event.tags || [],

        isRegistered,

        registration: registration
          ? {
              id: registration._id,
              status: registration.status,
              paymentStatus: registration.paymentStatus,
              ticketTier: registration.ticketTier,
              ticketCode: isRegistered ? registration.ticketCode : null,
            }
          : null,
      },
    });
  } catch (error) {
    console.error("getEventById:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// ═════════════════════════════════════════════════════════════
// 7. CATEGORIES  — Dynamic category chips on Discover screen
//    GET /api/user/events/categories
// ═════════════════════════════════════════════════════════════
export const getCategories = async (req, res) => {
  try {
    const categories = await Event.distinct("category", {
      status: "published",
      startDate: { $gte: new Date() },
      category: { $nin: [null, ""] },
    });

    return res.status(200).json({
      success: true,
      categories: ["All", ...categories.sort()],
    });
  } catch (error) {
    console.error("getCategories:", error.message);
    return res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};
