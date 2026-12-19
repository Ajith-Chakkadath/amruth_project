import mongoose from 'mongoose';

import Event from '../../organizer/models/Event.model.js';
import Registration from '../../user/models/Registration.model.js';
import Payment from '../../user/models/Payment.model.js';
import CheckIn from '../../user/models/CheckIn.model.js';
import Refund from '../../user/models/Refund.model.js';
import Invoice from '../../user/models/Invoice.model.js';
import { escapeRegex } from '../../utils/regex.js'
// ─────────────────────────────────────────────────────────────
// HELPER: build attendee card matching the screen layout
// Shows: name, email, event title, payment method,
//        ticket number, invoice button, VIP badge, status badge
// ─────────────────────────────────────────────────────────────
const formatAttendeeCard = (reg, checkIn, refund, invoice) => ({
  registrationId: reg._id,

  // User info (top of card)
  user: {
    id          : reg.userId?._id    || null,
    name        : reg.userId?.name   || reg.name,
    email       : reg.userId?.email  || reg.email,
    profileImage: reg.userId?.profileImage || null,
  },

  // Event title on card
  event: {
    id   : reg.eventId?._id   || reg.eventId,
    title: reg.eventId?.title || null,
  },

  // "Payment Method : SBI Bank Transfer"
  paymentMethod: formatPaymentMethod(reg.paymentId),

  // "Ticket Number : TMEETNEX-234MEET0087"
  ticketTier: reg.ticketTier,
  ticketCode: reg.ticketCode || null,

  // Registration status
  status       : reg.status,
  paymentStatus: reg.paymentStatus,

  // Check In button state
  isCheckedIn: checkIn?.isCheckedIn || false,
  checkedInAt: checkIn?.checkedInAt || null,

  // Refund badge + Approve/Reject buttons
  refund: refund
    ? {
        id          : refund._id,
        status      : refund.status,       // "pending" shows Approve/Reject
        amount      : refund.amount,
        reason      : refund.reason || null,
        rejectReason: refund.rejectReason || null,
      }
    : null,

  // "View Invoice" button
  invoice: invoice
    ? {
        id           : invoice._id,
        invoiceNumber: invoice.invoiceNumber,
        totalAmount  : invoice.totalAmount,
        pdfUrl       : invoice.pdfUrl || null,
      }
    : null,
});

// Map payment method to display label matching screen
const formatPaymentMethod = (payment) => {
  if (!payment) return null;
  switch (payment.paymentMethod) {
    case 'google_pay': return 'Google Pay';
    case 'upi'       : return `UPI${payment.upiId ? ' — ' + payment.upiId : ''}`;
    case 'card'      : return `Card **** ${payment.cardLast4 || ''}`;
    default          : return 'SBI Bank Transfer';
  }
};

// ═════════════════════════════════════════════════════════════
// 1. GET ATTENDEES
//    Screen: Attendees Main
//    → Search bar
//    → Stats: Total 100 | Confirmed 70 | Refund 1 | CheckedIn 65
//    → Tabs: All | Refund | Check In
//    → Attendee cards
//
//    GET /api/organizer/events/:eventId/attendees
//    ?tab=all|refund|checkin
//    ?search=robert
//    ?page=1&limit=20
// ═════════════════════════════════════════════════════════════
const getAttendees = async (req, res) => {
  try {
    const organizerId = req.organizer.id;
    const { eventId } = req.params;
    const { tab = 'all', search, page = 1, limit = 20 } = req.query;


    const event = await Event.findOne({ _id: eventId, organizer: organizerId });
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    // ── Build filter based on active tab ──────────────────────
    let filter = { eventId };

    if (tab === 'refund') {
      // Show only attendees who have a pending/approved refund
      const refundRegIds = await Refund.distinct('registrationId', {
        eventId,
        status: { $in: ['pending', 'approved'] },
      });
      filter._id    = { $in: refundRegIds };
      filter.status = 'confirmed';

    } else if (tab === 'checkin') {
      // Show only confirmed attendees (for check-in action)
      filter.status = 'confirmed';

    } else {
      // All tab — show all confirmed + pending
      filter.status = { $in: ['confirmed', 'pending'] };
    }

    // Search by name or email
    if (search?.trim()) {
      filter.$or = [
        { name : { $regex: escapeRegex(search.trim()), $options: 'i' } },
        { email: { $regex: escapeRegex(search.trim()), $options: 'i' } },
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);

    // ── Fetch registrations ───────────────────────────────────
    const [registrations, total] = await Promise.all([
      Registration.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit))
        .populate('userId',    'name email profileImage')
        .populate('eventId',   'title')
        .populate('paymentId', 'paymentMethod upiId cardLast4')
        .lean(),
      Registration.countDocuments(filter),
    ]);

    // ── Fetch related records in parallel ─────────────────────
    const regIds = registrations.map((r) => r._id);

    const [checkIns, refunds, invoices] = await Promise.all([
      CheckIn.find({ registrationId: { $in: regIds }, eventId }).lean(),
      Refund.find ({ registrationId: { $in: regIds }, eventId }).lean(),
      Invoice.find({ registrationId: { $in: regIds }, eventId }).lean(),
    ]);

    // Build lookup maps
    const checkInMap = {};
    const refundMap  = {};
    const invoiceMap = {};
    checkIns.forEach((c) => { checkInMap[c.registrationId.toString()] = c; });
    refunds.forEach ((r) => { refundMap [r.registrationId.toString()] = r; });
    invoices.forEach((i) => { invoiceMap[i.registrationId.toString()] = i; });

    // ── Stats row (always based on full event data) ───────────
    const [statTotal, statConfirmed, statRefund, statCheckedIn] = await Promise.all([
      Registration.countDocuments({ eventId }),
      Registration.countDocuments({ eventId, status: 'confirmed' }),
      Refund.countDocuments({ eventId, status: { $in: ['pending', 'approved'] } }),
      CheckIn.countDocuments({ eventId, isCheckedIn: true }),
    ]);


    return res.status(200).json({
      success: true,
      data   : {
        // Stats row: Total 100 | Confirmed 70 | Refund 1 | CheckedIn 65
        stats: {
          total    : statTotal,
          confirmed: statConfirmed,
          refund   : statRefund,
          checkedIn: statCheckedIn,
        },

        attendees: registrations.map((r) => {
          const rid = r._id.toString();
          return formatAttendeeCard(
            r,
            checkInMap[rid],
            refundMap[rid],
            invoiceMap[rid]
          );
        }),

        pagination: {
          total,
          page      : Number(page),
          limit     : Number(limit),
          totalPages: Math.ceil(total / Number(limit)),
          hasMore   : Number(page) * Number(limit) < total,
        },
      },
    });
  } catch (error) {
    console.error('[ATTENDEES] Error', { error: error.message });
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// ═════════════════════════════════════════════════════════════
// 2. CHECK IN ATTENDEE
//    Screen: Attendees — "Check In" button on card
//
//    POST /api/organizer/events/:eventId/attendees/:registrationId/checkin
// ═════════════════════════════════════════════════════════════
const checkInAttendee = async (req, res) => {
  try {
    const organizerId    = req.organizer.id;
    const { eventId, registrationId } = req.params;


    const event = await Event.findOne({ _id: eventId, organizer: organizerId });
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    const registration = await Registration.findOne({
      _id   : registrationId,
      eventId,
      status: 'confirmed',
    });
    if (!registration) {
      return res.status(404).json({
        success: false,
        message: 'Registration not found or not confirmed',
      });
    }

    // Already checked in?
    const existing = await CheckIn.findOne({ registrationId, eventId });
    if (existing?.isCheckedIn) {
      return res.status(400).json({
        success: false,
        message: 'Attendee already checked in',
        data   : { checkedInAt: existing.checkedInAt },
      });
    }

    const checkIn = await CheckIn.findOneAndUpdate(
      { registrationId, eventId },
      {
        $set: {
          registrationId,
          eventId,
          userId     : registration.userId,
          organizerId,
          isCheckedIn: true,
          checkedInAt: new Date(),
          checkedInBy: organizerId,
        },
      },
      { upsert: true, new: true }
    );


    return res.status(200).json({
      success: true,
      message: 'Attendee checked in successfully',
      data   : {
        registrationId,
        isCheckedIn: true,
        checkedInAt: checkIn.checkedInAt,
      },
    });
  } catch (error) {
    console.error('[CHECKIN] Error', { error: error.message });
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// ═════════════════════════════════════════════════════════════
// 3. APPROVE REFUND
//    Screen: Refund tab — "Approve" button
//
//    POST /api/organizer/events/:eventId/attendees/:registrationId/refund/approve
// ═════════════════════════════════════════════════════════════
const approveRefund = async (req, res) => {
  try {
    const organizerId    = req.organizer.id;
    const { eventId, registrationId } = req.params;


    const event = await Event.findOne({ _id: eventId, organizer: organizerId });
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    const refund = await Refund.findOne({
      registrationId,
      eventId,
      status: 'pending',
    });
    if (!refund) {
      return res.status(404).json({ success: false, message: 'Pending refund not found' });
    }

    refund.status     = 'approved';
    refund.reviewedBy = organizerId;
    refund.reviewedAt = new Date();
    await refund.save();

    // Update registration to cancelled
    await Registration.findByIdAndUpdate(registrationId, {
      $set: { status: 'cancelled', paymentStatus: 'refunded' },
    });


    return res.status(200).json({
      success: true,
      message: 'Refund approved successfully',
      data   : {
        refundId: refund._id,
        status  : 'approved',
        amount  : refund.amount,
      },
    });
  } catch (error) {
    console.error('[REFUND_APPROVE] Error', { error: error.message });
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// ═════════════════════════════════════════════════════════════
// 4. REJECT REFUND
//    Screen: Refund tab — "Reject" button
//
//    POST /api/organizer/events/:eventId/attendees/:registrationId/refund/reject
//    Body: { rejectReason }
// ═════════════════════════════════════════════════════════════
const rejectRefund = async (req, res) => {
  try {
    const organizerId    = req.organizer.id;
    const { eventId, registrationId } = req.params;
    const { rejectReason } = req.body;


    const event = await Event.findOne({ _id: eventId, organizer: organizerId });
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    const refund = await Refund.findOne({
      registrationId,
      eventId,
      status: 'pending',
    });
    if (!refund) {
      return res.status(404).json({ success: false, message: 'Pending refund not found' });
    }

    refund.status       = 'rejected';
    refund.reviewedBy   = organizerId;
    refund.reviewedAt   = new Date();
    refund.rejectReason = rejectReason || null;
    await refund.save();

    // Revert paymentStatus back to completed
    await Registration.findByIdAndUpdate(registrationId, {
      $set: { paymentStatus: 'completed' },
    });


    return res.status(200).json({
      success: true,
      message: 'Refund rejected',
      data   : { refundId: refund._id, status: 'rejected' },
    });
  } catch (error) {
    console.error('[REFUND_REJECT] Error', { error: error.message });
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// ═════════════════════════════════════════════════════════════
// 5. REQUEST REFUND (User side)
//    User requests refund from event detail / my tickets
//
//    POST /api/user/registrations/:registrationId/refund
//    Body: { reason }
//    Auth: user required
// ═════════════════════════════════════════════════════════════
const requestRefund = async (req, res) => {
  try {
    const userId = req.user.id;
    const registrationId = req.params.registrationId;

    // ✅ SAFE (no crash even if no body)
    const reason = req.body?.reason || "User requested refund";

    const registration = await Registration.findOne({
      _id: registrationId,
      userId,
      paymentStatus: "completed",
    }).populate("eventId", "refundPolicy organizer");

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: "Registration not found",
      });
    }

    // ❌ No refund allowed
    if (registration.eventId?.refundPolicy === "no_refund") {
      return res.status(400).json({
        success: false,
        message: "This event does not allow refunds",
      });
    }

    // ❌ Already requested
    const existing = await Refund.findOne({ registrationId });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: `Refund already ${existing.status}`,
      });
    }

    // ✅ Get payment
    const payment = await Payment.findOne({ registrationId });
    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment record not found",
      });
    }

    // ✅ Create refund request
    const refund = await Refund.create({
      eventId: registration.eventId._id,
      userId,
      registrationId,
      paymentId: payment._id,
      organizerId: registration.eventId.organizer,
      amount: payment.total,
      reason,
      status: "pending",
    });

    // ⚠️ IMPORTANT FIX → NOT "refunded"
    await Registration.findByIdAndUpdate(registrationId, {
      $set: { paymentStatus: "refund_pending" },
    });

    return res.status(201).json({
      success: true,
      message: "Refund request submitted successfully",
      data: {
        refundId: refund._id,
        amount: refund.amount,
        status: refund.status,
      },
    });
  } catch (error) {
    console.error("[REFUND_REQUEST ERROR]", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

export {
  getAttendees,
  checkInAttendee,
  approveRefund,
  rejectRefund,
  requestRefund,
};
