import mongoose from 'mongoose';

import Event from '../../organizer/models/Event.model.js';
import Registration from '../../user/models/Registration.model.js';
import Payment from '../../user/models/Payment.model.js';
import CheckIn from '../../user/models/CheckIn.model.js';
import Refund from '../../user/models/Refund.model.js';

// ═════════════════════════════════════════════════════════════
// 1. GET TICKET OVERVIEW
//    Screen: "Ticket Overview"
//    → event title + Confirmed + Tickets badges
//    → date, location
//    → Buyer 70/100, Revenue $2170
//    → About Event
//    → Recent Buyed Tickets list
//
//    GET /api/organizer/events/:eventId/ticket-overview
// ═════════════════════════════════════════════════════════════
const getTicketOverview = async (req, res) => {
  try {
    const organizerId = req.organizer.id;
    const { eventId } = req.params;


    const event = await Event.findOne({ _id: eventId, organizer: organizerId });
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    // Total ticket capacity
    const totalCapacity = event.ticketType === 'paid'
      ? event.ticketTiers?.reduce((sum, t) => sum + t.quantity, 0) || 0
      : 100; // default for free events

    // Total confirmed buyers
    const totalBuyers = await Registration.countDocuments({
      eventId,
      status: 'confirmed',
    });

    // Total revenue from completed payments
    const revenueResult = await Payment.aggregate([
      {
        $match: {
          eventId      : new mongoose.Types.ObjectId(eventId),
          paymentStatus: 'completed',
        },
      },
      { $group: { _id: null, total: { $sum: '$total' } } },
    ]);
    const totalRevenue = revenueResult[0]?.total || 0;

    // Recent Buyed Tickets — last 10 confirmed registrations
    const recentBuyers = await Registration.find({ eventId, status: 'confirmed' })
      .sort({ createdAt: -1 })
      .limit(10)
      .populate('userId', 'name email profileImage')
      .lean();


    return res.status(200).json({
      success: true,
      data   : {
        event: {
          id          : event._id,
          title       : event.title,
          description : event.description,
          category    : event.category,
          startDate   : event.startDate,
          startTime   : event.startTime,
          venueAddress: event.venueAddress || null,
          meetingLink : event.meetingLink  || null,
          eventType   : event.eventType,
          coverImage  : event.coverImage   || null,
          status      : event.status,      // "confirmed" badge
          ticketType  : event.ticketType,  // "Tickets" badge
        },

        // "Buyer 70/100" on screen
        buyer: {
          sold    : totalBuyers,
          capacity: totalCapacity,
          display : `${totalBuyers}/${totalCapacity}`,
        },

        // "Revenue $2170" on screen
        revenue: {
          amount : totalRevenue,
          display: `$${totalRevenue.toLocaleString()}`,
        },

        // "Recent Buyed Tickets" list on screen
        recentBuyers: recentBuyers.map((r) => ({
          registrationId: r._id,
          name          : r.userId?.name   || r.name,
          email         : r.userId?.email  || r.email,
          profileImage  : r.userId?.profileImage || null,
          ticketTier    : r.ticketTier,      // "VIP" / "General"
          registeredAt  : r.createdAt,       // frontend shows "2h ago"
        })),
      },
    });
  } catch (error) {
    console.error('[TICKET_OVERVIEW] Error', { error: error.message });
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// ═════════════════════════════════════════════════════════════
// 2. GET EVENT OVERVIEW  (Overview tab)
//    Screen: "Overview" tab
//    → Confirmed badge, Online badge
//    → Edit button
//    → Overview / Attendees tabs
//    → Attendees 70/100 + Revenue $2170
//    → About Event section
//    → Recent Registrations list
//    → Meeting button (for online events)
//
//    GET /api/organizer/events/:eventId/overview
// ═════════════════════════════════════════════════════════════
const getEventOverview = async (req, res) => {
  try {
    const organizerId = req.organizer.id;
    const { eventId } = req.params;


    // 🔥 DEBUG STEP 1: Check if event exists at all
const event = await Event.findById(eventId);


// 🔥 DEBUG STEP 2: Check organizer mismatch
if (event) {
}

    const totalCapacity = event.ticketType === 'paid'
      ? event.ticketTiers?.reduce((sum, t) => sum + t.quantity, 0) || 0
      : 100;

    // Run all in parallel
    const [
      totalAttendees,
      totalRevenue,
      checkedInCount,
      refundCount,
      noShowCount,
      recentRegistrations,
    ] = await Promise.all([
      // Attendees count
      Registration.countDocuments({ eventId, status: 'confirmed' }),

      // Revenue
      Payment.aggregate([
        {
          $match: {
            eventId      : new mongoose.Types.ObjectId(eventId),
            paymentStatus: 'completed',
          },
        },
        { $group: { _id: null, total: { $sum: '$total' } } },
      ]),

      // Checked In count
      CheckIn.countDocuments({ eventId, isCheckedIn: true }),

      // Refund count
      Refund.countDocuments({ eventId, status: { $in: ['pending', 'approved'] } }),

      // No Show — confirmed but not checked in
      Registration.countDocuments({
        eventId,
        status: 'confirmed',
        _id   : {
          $nin: (await CheckIn.distinct('registrationId', { eventId, isCheckedIn: true })),
        },
      }),

      // Recent Registrations list (View all)
      Registration.find({ eventId, status: 'confirmed' })
        .sort({ createdAt: -1 })
        .limit(10)
        .populate('userId', 'name email profileImage')
        .lean(),
    ]);

    const revenue = totalRevenue[0]?.total || 0;


    return res.status(200).json({
      success: true,
      data   : {
        event: {
          id          : event._id,
          title       : event.title,
          description : event.description,
          category    : event.category,
          startDate   : event.startDate,
          startTime   : event.startTime,
          venueAddress: event.venueAddress || null,
          meetingLink : event.meetingLink  || null,
          eventType   : event.eventType,   // "Online" badge
          coverImage  : event.coverImage   || null,
          status      : event.status,      // "Confirmed" badge
          ticketType  : event.ticketType,
          rules       : event.rules        || [],
          tags        : event.tags         || [],
        },

        // "Attendees 70/100" on overview screen
        attendees: {
          confirmed: totalAttendees,
          capacity : totalCapacity,
          display  : `${totalAttendees}/${totalCapacity}`,
        },

        // "Revenue $2170" on overview screen
        revenue: {
          amount : revenue,
          display: `$${revenue.toLocaleString()}`,
        },

        // Stats on Attendees tab within Overview
        // Registered 70 | Checked In 0 | Refund 1 | No Show 0
        attendeeStats: {
          registered: totalAttendees,
          checkedIn : checkedInCount,
          refund    : refundCount,
          noShow    : noShowCount,
        },

        // "Recent Registrations" list on overview screen
        recentRegistrations: recentRegistrations.map((r) => ({
          registrationId: r._id,
          name          : r.userId?.name   || r.name,
          email         : r.userId?.email  || r.email,
          profileImage  : r.userId?.profileImage || null,
          ticketTier    : r.ticketTier,
          registeredAt  : r.createdAt,
        })),

        // Show Meeting button only for online events
        hasMeeting: event.eventType === 'online',
      },
    });
  } catch (error) {
    console.error('[EVENT_OVERVIEW] Error', { error: error.message });
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// ═════════════════════════════════════════════════════════════
// 3. GET ATTENDEES STATS  (Attendees tab inside Overview)
//    Screen: Overview → Attendees tab
//    → Registered 70 | Checked In 0 | Refund 1 | No Show 0
//    → "Go to Attendees" button
//
//    GET /api/organizer/events/:eventId/attendees-stats
// ═════════════════════════════════════════════════════════════
const getAttendeesStats = async (req, res) => {
  try {
    const organizerId = req.organizer.id;
    const { eventId } = req.params;

    const event = await Event.findOne({ _id: eventId, organizer: organizerId });
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    const checkedInRegIds = await CheckIn.distinct('registrationId', {
      eventId,
      isCheckedIn: true,
    });

    const [registered, checkedIn, refund, noShow] = await Promise.all([
      Registration.countDocuments({ eventId, status: 'confirmed' }),
      CheckIn.countDocuments({ eventId, isCheckedIn: true }),
      Refund.countDocuments({ eventId, status: { $in: ['pending', 'approved'] } }),
      Registration.countDocuments({
        eventId,
        status: 'confirmed',
        _id   : { $nin: checkedInRegIds },
      }),
    ]);

    return res.status(200).json({
      success: true,
      data   : {
        registered,   // blue
        checkedIn,    // green
        refund,       // red
        noShow,       // orange
      },
    });
  } catch (error) {
    console.error('[ATTENDEES_STATS] Error', { error: error.message });
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

export {
  getTicketOverview,
  getEventOverview,
  getAttendeesStats
};
