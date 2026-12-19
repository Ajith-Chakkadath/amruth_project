


import crypto from 'crypto';
import mongoose from 'mongoose';

import Payment from '../models/Payment.model.js';
import Registration from '../models/Registration.model.js';
import Event from '../../organizer/models/Event.model.js';
import Coupon from '../models/Coupon.model.js';
import Invoice from '../models/Invoice.model.js';

const PLATFORM_FEE = 4;

// ✅ Generate Ticket Code
const generateTicketCode = () =>
  'TKT-' + crypto.randomBytes(4).toString('hex').toUpperCase();

// ✅ Payment Method Label
const getMethodLabel = (payment) => {
  if (!payment) return 'Bank Transfer';
  switch (payment.paymentMethod) {
    case 'google_pay': return 'Google Pay';
    case 'upi': return `UPI — ${payment.upiId || ''}`;
    case 'card': return `Card **** ${payment.cardLast4 || ''}`;
    default: return 'Bank Transfer';
  }
};


// ═════════════════════════════════════════════════════════════
// ✅ CREATE PAYMENT (PENDING)
// ═════════════════════════════════════════════════════════════
export const paymentCreating = async (
  registrationId,
  sessionId,
  userId,
  eventId,
  subTotal,
  discount,
  total,
  paymentMethod,
  upiId,
  cardLast4,
  cardHolder,
  couponCode
) => {
  try {

    await Payment.deleteMany({ registrationId, paymentStatus: 'pending' });

    await Payment.create({
      registrationId,
      userId,
      eventId,
      sessionId,
      currency: process.env.CURRENCY || 'INR',
      subTotal,
      platformFee: PLATFORM_FEE,
      discount: discount || 0,
      couponCode: couponCode || null,
      total,
      paymentMethod,
      upiId: ['upi', 'google_pay'].includes(paymentMethod) ? upiId || null : null,
      cardLast4: paymentMethod === 'card' ? cardLast4 : null,
      cardHolder: paymentMethod === 'card' ? cardHolder : null,
      paymentStatus: 'pending',
    });

    return { success: true };
  } catch (error) {
    console.error('[PAYMENT_HANDLER][CREATING ERROR]', error.message);
    return { success: false, message: 'Error creating payment' };
  }
};


// ═════════════════════════════════════════════════════════════
// ✅ UPDATE PAYMENT (AFTER SUCCESS)
// ═════════════════════════════════════════════════════════════
export const paymentUpdating = async (paymentRecord, razorpayPaymentId) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {

    // ✅ Update payment
    paymentRecord.paymentStatus = 'completed';
    paymentRecord.paymentIntentId = razorpayPaymentId || '';
    await paymentRecord.save({ session });

    // ✅ Get registration
    const registration = await Registration.findById(paymentRecord.registrationId).session(session);
    if (!registration) throw new Error('Registration not found');

    // ✅ Get event
    const event = await Event.findById(paymentRecord.eventId).session(session);
    if (!event) throw new Error('Event not found');

    // ✅ Check tickets
    const tier = event.ticketTiers?.find(
      (t) => t.name === registration.ticketTier
    );

    if (tier && tier.quantity - tier.sold <= 0) {
      throw new Error('Tickets sold out');
    }

    // ✅ Generate ticket
    const ticketCode = generateTicketCode();

    // ✅ Update registration
    registration.status = 'confirmed';
    registration.paymentStatus = 'completed';
    registration.paymentId = paymentRecord._id;
    registration.ticketCode = ticketCode;
    await registration.save({ session });

    // ✅ Update event attendees
    await Event.findByIdAndUpdate(
      paymentRecord.eventId,
      {
        $push: {
          attendees: {
            user: paymentRecord.userId,
            ticketTier: registration.ticketTier,
            joinedAt: new Date(),
          },
        },
        ...(tier && { $inc: { 'ticketTiers.$[el].sold': 1 } }),
      },
      {
        session,
        arrayFilters: tier ? [{ 'el.name': registration.ticketTier }] : [],
      }
    );

    // ✅ Coupon usage
    if (paymentRecord.couponCode) {
      await Coupon.findOneAndUpdate(
        { code: paymentRecord.couponCode },
        { $inc: { usageCount: 1 } },
        { session }
      );
    }

    await session.commitTransaction();

    // ✅ Create Invoice (outside transaction)
    try {
      await Invoice.create({
        registrationId: registration._id,
        userId: paymentRecord.userId,
        eventId: paymentRecord.eventId,
        organizerId: event.organizer,
        paymentId: paymentRecord._id,
        issuedDate: new Date(),
        dueDate: new Date(),
        items: [
          {
            description: event.title || 'Event Ticket',
            quantity: 1,
            unitPrice: registration.ticketPrice,
            amount: registration.ticketPrice,
          },
        ],
        totalAmount: paymentRecord.total,
        paymentMethod: getMethodLabel(paymentRecord),
        accountHolderName: registration.name,
        accountCode: razorpayPaymentId?.slice(-6) || null,
        ticketTier: registration.ticketTier,
        ticketCode,
        status: 'issued',
      });
    } catch (err) {
      console.error('Invoice creation failed (non-critical)');
    }

    return {
      success: true,
      ticketCode,
      registrationId: registration._id,
    };

  } catch (error) {
    await session.abortTransaction();

    console.error('[PAYMENT_HANDLER][UPDATING ERROR]', error.message);

    return {
      success: false,
      message: error.message,
    };
  } finally {
    session.endSession();
  }
};
