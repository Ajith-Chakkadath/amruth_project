import QRCode       from "qrcode";
import Event        from "../../organizer/models/Event.model.js";
import Registration from "../models/Registration.model.js";
import Payment      from "../models/Payment.model.js";
import Invoice      from "../models/Invoice.model.js";
import Refund       from "../models/Refund.model.js";

// ─────────────────────────────────────────────────────────────
// HELPER: payment gateway label for screen
// "Payment Gateway: Bank" shown on ticket detail
// ─────────────────────────────────────────────────────────────
const getGatewayLabel = (payment) => {
  if (!payment) return null;
  switch (payment.paymentMethod) {
    case "google_pay": return "Google Pay";
    case "upi"       : return `UPI${payment.upiId ? " — " + payment.upiId : ""}`;
    case "card"      : return `Card **** ${payment.cardLast4 || ""}`;
    default          : return "Razorpay";
  }
};

// ═════════════════════════════════════════════════════════════
// 1. GET TICKET DETAIL
//    Screen: My Events Tickets → tap event card
//    Shows:
//      - QR code (generated from ticketCode)
//      - Event title + description
//      - Date, Time, Location
//      - Ticket Details: Ticket No (TMEETNEX-234MEET0087), Quantity
//      - Payment Details: Gateway, Amount, Paid badge, View Invoice
//      - Rules & Regulations accordion
//      - Refund button
//
//    Registration uses eventId/userId fields; Payment uses registrationId.
//
//    GET /api/user/tickets/:registrationId
//    Auth: required
// ═════════════════════════════════════════════════════════════
export const getTicketDetail = async (req, res) => {
  try {
    const userId         = req.user.id;
    const registrationId = req.params.registrationId;

    if (!registrationId.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ success: false, message: "Invalid registration ID" });
    }


    const registration = await Registration.findOne({ _id: registrationId, userId })
      .populate("eventId", "title description startDate startTime venueAddress meetingLink eventType coverImage rules ticketTiers organizer refundPolicy")
      .lean();

    if (!registration) {
      return res.status(404).json({ success: false, message: "Ticket not found" });
    }

    const event = registration.eventId;

    // ── Generate QR code from ticketCode ─────────────────────
    // Organizer scans this QR to check in the attendee
    let qrCodeDataUrl = null;
    if (registration.ticketCode) {
      try {
        qrCodeDataUrl = await QRCode.toDataURL(registration.ticketCode, {
          width          : 300,
          margin         : 2,
          color          : { dark: "#000000", light: "#ffffff" },
          errorCorrectionLevel: "H",
        });
      } catch (qrErr) {
        console.error("[TICKET_DETAIL] QR generation failed", { error: qrErr.message });
      }
    }

    // ── Fetch related data in parallel ────────────────────────
    const [payment, invoice, refund] = await Promise.all([
      // Payment uses "registrationId" field
      Payment.findOne({ registrationId }).lean(),
      Invoice.findOne({ registrationId }).lean(),
      Refund.findOne({ registrationId }).lean(),
    ]);


    return res.status(200).json({
      success: true,
      data   : {
        registrationId: registration._id,
        status        : registration.status,
        paymentStatus : registration.paymentStatus,

        // QR code at top of ticket screen
        qrCode    : qrCodeDataUrl,
        ticketCode: registration.ticketCode || null,

        // Event info section
        event: {
          id          : event._id,
          title       : event.title,
          description : event.description,
          startDate   : event.startDate,
          startTime   : event.startTime,
          venueAddress: event.venueAddress || null,
          meetingLink : event.meetingLink  || null,
          eventType   : event.eventType,
          coverImage  : event.coverImage   || null,
        },

        // "Ticket Details" section
        // Ticket No: TMEETNEX-234MEET0087
        // Quantity: 2
        ticketDetails: {
          ticketNo   : registration.ticketCode || null,
          quantity   : 1,
          ticketTier : registration.ticketTier,
          ticketPrice: registration.ticketPrice,
        },

        // "Payment Details" section
        // Payment Gateway: Bank | Amount: $31 | Paid badge
        paymentDetails: payment
          ? {
              gateway        : getGatewayLabel(payment),
              amount         : payment.total,
              status         : payment.paymentStatus,   // "Paid" badge
              subTotal       : payment.subTotal,
              platformFee    : payment.platformFee,
              couponDiscount : payment.discount || 0,
            }
          : null,

        // "View Invoice" button
        invoice: invoice
          ? {
              id           : invoice._id,
              invoiceNumber: invoice.invoiceNumber,
              pdfUrl       : invoice.pdfUrl || null,
            }
          : null,

        // "Rules & Regulations" accordion
        rules: event.rules || [],

        // Refund info
        refund: refund
          ? {
              id    : refund._id,
              status: refund.status,
              amount: refund.amount,
            }
          : null,

        // Show Refund button only when:
        // - payment completed AND no refund request yet AND still confirmed
        canRefund:
          registration.paymentStatus === "completed" &&
          !refund &&
          registration.status === "confirmed",
      },
    });
  } catch (error) {
    console.error("[TICKET_DETAIL] Error", { error: error.message });
    return res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// ═════════════════════════════════════════════════════════════
// 2. GET MY TICKETS LIST
//    Screen: Tickets tab list — event card + "Tickets confirmed" badge
//
//    GET /api/user/tickets
//    Auth: required
// ═════════════════════════════════════════════════════════════
export const getMyTicketsList = async (req, res) => {
  try {
    const userId = req.user.id;

    const registrations = await Registration.find({
      userId       : userId,
      status       : { $in: ["confirmed", "cancelled"] },
      paymentStatus: { $in: ["completed", "not_required"] },
    })
      .populate("eventId", "title startDate startTime venueAddress eventType coverImage status")
      .sort({ createdAt: -1 })
      .lean();

    const filtered = registrations.filter((r) => r.eventId !== null);

    return res.status(200).json({
      success: true,
      data   : filtered.map((r) => ({
        registrationId: r._id,
        status        : r.status,
        ticketTier    : r.ticketTier,
        ticketCode    : r.ticketCode || null,
        ticketPrice   : r.ticketPrice,
        paymentStatus : r.paymentStatus,
        registeredAt  : r.createdAt,
        event: {
          id          : r.eventId._id,
          title       : r.eventId.title,
          startDate   : r.eventId.startDate,
          startTime   : r.eventId.startTime,
          venueAddress: r.eventId.venueAddress || null,
          eventType   : r.eventId.eventType,
          coverImage  : r.eventId.coverImage || null,
          status      : r.eventId.status,
        },
      })),
    });
  } catch (error) {
    console.error("[MY_TICKETS_LIST] Error", { error: error.message });
    return res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};
