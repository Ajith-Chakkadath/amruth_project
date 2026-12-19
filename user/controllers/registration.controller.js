import crypto from "crypto";
import Event from "../../organizer/models/Event.model.js";
import Registration from "../models/Registration.model.js";

const PLATFORM_FEE = 4;

const generateTicketCode = () =>
  "TKT-" + crypto.randomBytes(4).toString("hex").toUpperCase();




export const submitRegistration = async (req, res) => {
  try {
    const userId = req.user.id;
    const eventId = req.params.eventId;

    const {
      name,
      email,
      phone,
      place,
      rememberMe,
      ticketTier, // ✅ coming from frontend
    } = req.body;

    // ✅ Validation
    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: "Name and email are required",
      });
    }

    // ✅ Fetch event
    const event = await Event.findOne({
      _id: eventId,
      status: "published",
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    // ✅ Check existing registration
    const existing = await Registration.findOne({ eventId, userId });

    if (existing) {
      if (existing.paymentStatus === "completed") {
        return res.status(400).json({
          success: false,
          message: "You are already registered for this event",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Registration already started",
        data: {
          registrationId: existing._id,
          status: existing.status,
          paymentStatus: existing.paymentStatus,
        },
      });
    }

    // ─────────────────────────────
    // ✅ FREE EVENT
    // ─────────────────────────────
    if (event.ticketType === "free") {
      const ticketCode = generateTicketCode();

      const registration = await Registration.create({
        eventId,
        userId,
        name,
        email,
        phone: phone || null,
        place: place || null,
        rememberMe: rememberMe || false,

        ticketTier: "Free",
        ticketPrice: 0,

        status: "confirmed",
        paymentStatus: "not_required",
        ticketCode,
      });

      return res.status(201).json({
        success: true,
        message: "Successfully registered!",
        data: {
          registrationId: registration._id,
          ticketCode,
          isPaid: false,
        },
      });
    }

    // ─────────────────────────────
    // ✅ PAID EVENT (FIXED)
    // ─────────────────────────────

    // 🔴 Ensure tier is sent
    if (!ticketTier) {
      return res.status(400).json({
        success: false,
        message: "ticketTier is required for paid events",
      });
    }

    // 🔍 Find matching tier
    const selectedTier = event.ticketTiers.find(
      (tier) =>
        tier.name.toLowerCase() === ticketTier.toLowerCase()
    );

    if (!selectedTier) {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket tier selected",
      });
    }

    // ⚠️ Optional: prevent overbooking
    if (selectedTier.sold >= selectedTier.quantity) {
      return res.status(400).json({
        success: false,
        message: "Tickets sold out for this tier",
      });
    }

    // ✅ Create registration with correct price
    const registration = await Registration.create({
      eventId,
      userId,
      name,
      email,
      phone: phone || null,
      place: place || null,
      rememberMe: rememberMe || false,

      ticketTier: selectedTier.name,
      ticketPrice: selectedTier.price, // ✅ FIXED HERE

      status: "pending",
      paymentStatus: "pending",
    });

    return res.status(201).json({
      success: true,
      message: "Registration started. Proceed to payment.",
      data: {
        registrationId: registration._id,
        isPaid: false,
      },
    });

  } catch (error) {
    console.error("[SUBMIT REGISTRATION ERROR]", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const getRegistrationStatus = async (req, res) => {
  try {
    const userId = req.user.id;
    const eventId = req.params.eventId;

    const registration = await Registration.findOne({ eventId, userId });

    if (!registration) {
      return res.json({
        success: true,
        isRegistered: false,
        registration: null,
      });
    }

    const isRegistered =
      registration.paymentStatus === "completed" ||
      registration.paymentStatus === "not_required";

    return res.json({
      success: true,
      isRegistered,
      registration,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// ═════════════════════════════════════════════════════════════
// 3. GET MY REGISTRATIONS
//    Screen: Events tab — upcoming / past
//
//    GET /api/user/registrations?tab=upcoming|past
//    Auth: required
// ═════════════════════════════════════════════════════════════
export const getMyRegistrations = async (req, res) => {
  try {
    const userId        = req.user.id;
    const { tab = 'upcoming' } = req.query;
    const now           = new Date();

    const registrations = await Registration.find({
      userId,
      status: { $in: ['confirmed', 'pending'] },
    })
      .populate({
        path    : 'eventId',
        match   : tab === 'past' ? { startDate: { $lt: now } } : { startDate: { $gte: now } },
        select  : 'title category eventType startDate startTime venueAddress meetingLink coverImage ticketType organizer',
        populate: { path: 'organizer', select: 'organizationName organizationLogo' },
      })
      .sort({ createdAt: -1 });

    const filtered = registrations.filter((r) => r.eventId !== null);

    return res.status(200).json({
      success      : true,
      registrations: filtered.map((r) => ({
        id           : r._id,
        status       : r.status,
        paymentStatus: r.paymentStatus,
        ticketTier   : r.ticketTier,
        ticketCode   : r.ticketCode || null,
        registeredAt : r.createdAt,
        event        : r.eventId,
      })),
    });
  } catch (error) {
    console.error('[MY_REGISTRATIONS] Error', { error: error.message });
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// ═════════════════════════════════════════════════════════════
// 4. CANCEL REGISTRATION
//    DELETE /api/user/registrations/:registrationId
//    Auth: required
// ═════════════════════════════════════════════════════════════
export const cancelRegistration = async (req, res) => {
  try {
    const userId         = req.user.id;
    const registrationId = req.params.registrationId;

    const registration = await Registration.findOne({ _id: registrationId, userId });
    if (!registration) {
      return res.status(404).json({ success: false, message: 'Registration not found' });
    }
    if (registration.status === 'cancelled') {
      return res.status(400).json({ success: false, message: 'Already cancelled' });
    }

    await Registration.findByIdAndUpdate(registrationId, { $set: { status: 'cancelled' } });
    await Event.findByIdAndUpdate(registration.eventId, {
      $pull: { attendees: { user: userId } },
    });

    return res.status(200).json({ success: true, message: 'Registration cancelled' });
  } catch (error) {
    console.error('[CANCEL_REGISTRATION] Error', { error: error.message });
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

