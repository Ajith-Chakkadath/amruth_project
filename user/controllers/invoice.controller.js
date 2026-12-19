import mongoose from 'mongoose';

import Invoice from '../../user/models/Invoice.model.js';
import Registration from '../../user/models/Registration.model.js';
import Payment from '../../user/models/Payment.model.js';

// ─────────────────────────────────────────────────────────────
// HELPER: payment method display label for invoice
// ─────────────────────────────────────────────────────────────
const getMethodLabel = (payment) => {
  if (!payment) return 'Bank Transfer';

  switch (payment.paymentMethod) {
    case 'google_pay':
      return 'Google Pay';
    case 'upi':
      return `UPI — ${payment.upiId || ''}`;
    case 'card':
      return `Card **** ${payment.cardLast4 || ''}`;
    default:
      return 'SBI Bank Transfer';
  }
};

// ═════════════════════════════════════════════════════════════
// 1. CREATE INVOICE
// ═════════════════════════════════════════════════════════════
export const createInvoice = async (registrationId, userId, paymentId = null) => {
  try {

    // ✅ Fetch data safely
    const [registration, payment] = await Promise.all([
      Registration.findById(registrationId).populate(
        "eventId",
        "title organizer startDate"
      ),
      paymentId ? Payment.findById(paymentId) : null,
    ]);

    // ❌ Hard fail (better than silent return)
    if (!registration) {
      throw new Error("Registration not found");
    }

    const event = registration.eventId;

    if (!event) {
      throw new Error("Event not found in registration");
    }

    // ✅ Prevent duplicate invoice
    const existingInvoice = await Invoice.findOne({ registrationId });
    if (existingInvoice) {
      return {
        success: true,
        invoiceId: existingInvoice._id,
        invoiceNumber: existingInvoice.invoiceNumber,
      };
    }

    // ✅ Dates
    const issuedDate = new Date();
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 3);

    // ✅ Safe price handling
    const ticketPrice = registration.ticketPrice || 0;
    const totalAmount = payment?.total || ticketPrice;

    const invoice = await Invoice.create({
      registrationId,
      userId,
      eventId: event._id,
      organizerId: event.organizer,
      paymentId: payment?._id || null,

      issuedDate,
      dueDate,

      items: [
        {
          description: event.title || "Event Ticket",
          quantity: 1,
          unitPrice: ticketPrice,
          amount: ticketPrice,
        },
      ],

      totalAmount,
      paymentMethod: getMethodLabel(payment),

      accountHolderName: registration.name || "Attendee",
      accountCode: payment?.paymentIntentId
        ? payment.paymentIntentId.slice(-6)
        : null,

      ticketTier: registration.ticketTier || null,
      ticketCode: registration.ticketCode || null,

      status: "issued",
    });


    return {
      success: true,
      invoiceId: invoice._id,
      invoiceNumber: invoice.invoiceNumber,
    };
  } catch (error) {
    console.error("[INVOICE ERROR FULL]", error);

    return {
      success: false,
      error: error.message,
    };
  }
};

// ═════════════════════════════════════════════════════════════
// 3. GET INVOICE BY REGISTRATION
// ═════════════════════════════════════════════════════════════
export const getInvoiceByRegistration = async (req, res) => {
  try {
    const { registrationId } = req.params;


    const invoice = await Invoice.findOne({
      registrationId: new mongoose.Types.ObjectId(registrationId),
    })
      .populate('eventId', 'title startDate startTime venueAddress')
      .populate('userId', 'name email')
      .lean();

    if (!invoice) {
      return res.status(404).json({
        success: false,
        message: 'Invoice not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: formatInvoice(invoice),
    });
  } catch (error) {
    console.error('[INVOICE] Error by registration', error);
    return res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// ─────────────────────────────────────────────────────────────
// HELPER: format invoice
// ─────────────────────────────────────────────────────────────
const formatInvoice = (invoice) => ({
  id: invoice._id,
  invoiceNumber: invoice.invoiceNumber,

  event: {
    id: invoice.eventId?._id,
    title: invoice.eventId?.title,
    startDate: invoice.eventId?.startDate,
    startTime: invoice.eventId?.startTime,
    venue: invoice.eventId?.venueAddress || null,
  },

  issuedTo: {
    name: invoice.userId?.name || null,
    email: invoice.userId?.email || null,
  },

  issuedDate: invoice.issuedDate,
  dueDate: invoice.dueDate,

  items: invoice.items,
  totalAmount: invoice.totalAmount,

  paymentMethod: invoice.paymentMethod,
  accountHolderName: invoice.accountHolderName,
  accountCode: invoice.accountCode,

  ticketTier: invoice.ticketTier,
  ticketCode: invoice.ticketCode,
  status: invoice.status,

  pdfUrl: invoice.pdfUrl || null,
});
