import RazorPay from "razorpay";
import crypto from "crypto";
import mongoose from "mongoose";

import Payment from "../models/Payment.model.js";
import Registration from "../models/Registration.model.js";
import Event from "../../organizer/models/Event.model.js";
import Coupon from "../models/Coupon.model.js";

import {
  paymentCreating,
  paymentUpdating,
} from "../handlers/payment.handler.js";

import { createInvoice } from "../../user/controllers/invoice.controller.js";

import OrganizerNotification from "../../organizer/models/Notification.model.js"; // ✅ ADD THIS

const PLATFORM_FEE = 4;

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const validateMethodFields = (method, body) => {
  const allowedMethods = ["upi", "card", "google_pay"];
  if (!allowedMethods.includes(method)) {
    return `Invalid payment method. Allowed: ${allowedMethods.join(", ")}`;
  }

  if (method === "upi") {
    if (!body.upiId || !body.upiId.trim()) return "UPI ID is required";
  }

  if (method === "card") {
    if (!body.cardNumber || !body.cardHolder || !body.cvv) {
      return "Card details are required";
    }
  }

  return null;
};
const validateCouponFormat = (code) => {
  if (!code || !code.trim()) return "Coupon code is required";
  if (!/^[a-zA-Z0-9_\-]+$/.test(code.trim())) return "Invalid coupon format";
  return null;
};

const buildMethodConfig = (paymentMethod, upiId) => {
  if (paymentMethod === "upi") return { method: "upi", vpa: upiId };
  if (paymentMethod === "google_pay") return { method: "upi" };
  return { method: "card" };
};

const instance = new RazorPay({
  key_id: process.env.RAZOR_PAY_KEY_ID,
  key_secret: process.env.RAZOR_PAY_KEY_SECRET,
});

const safeSignatureEqual = (expected, received) => {
  if (typeof expected !== 'string' || typeof received !== 'string') return false;
  const expectedBuffer = Buffer.from(expected, 'utf8');
  const receivedBuffer = Buffer.from(received, 'utf8');
  return expectedBuffer.length === receivedBuffer.length &&
    crypto.timingSafeEqual(expectedBuffer, receivedBuffer);
};

const verifyPaymentSignature = (orderId, paymentId, signature) => {
  if (!process.env.RAZOR_PAY_KEY_SECRET) return false;
  const generated = crypto
    .createHmac('sha256', process.env.RAZOR_PAY_KEY_SECRET)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');
  return safeSignatureEqual(generated, signature);
};

const verifyWebhookSignature = (rawBody, signature) => {
  const secret = process.env.RAZOR_PAY_WEBHOOK_SECRET || process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret || !Buffer.isBuffer(rawBody)) return false;
  const generated = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
  return safeSignatureEqual(generated, signature);
};

const completeVerifiedPayment = async (paymentRecord, razorpayPayment) => {
  const paymentMethod = ['upi', 'card', 'wallet', 'netbanking', 'emi']
    .includes(razorpayPayment.method) ? razorpayPayment.method : undefined;

  const completedPayment = await Payment.findOneAndUpdate(
    { _id: paymentRecord._id, paymentStatus: 'pending' },
    {
      $set: {
        paymentStatus: 'completed',
        paymentIntentId: razorpayPayment.id,
        ...(paymentMethod ? { paymentMethod } : {}),
      },
    },
    { new: true }
  );

  if (!completedPayment) {
    return { alreadyCompleted: true, payment: paymentRecord };
  }

  const registration = await Registration.findOneAndUpdate(
    { _id: completedPayment.registrationId, userId: completedPayment.userId },
    { $set: { paymentStatus: 'completed', status: 'confirmed', paymentId: completedPayment._id } },
    { new: true }
  );

  if (!registration) throw new Error('Registration not found');

  await OrganizerNotification.create({
    organizerId: completedPayment.organizerId,
    type: 'payment_received',
    title: 'Payment Received',
    body: 'A user has successfully registered for your event.',
    refId: completedPayment.eventId,
    refType: 'Event',
    isRead: false,
    data: {
      registrationId: completedPayment.registrationId,
      paymentId: razorpayPayment.id,
      amount: completedPayment.total,
    },
  });

  const invoiceResult = await createInvoice(
    completedPayment.registrationId,
    completedPayment.userId,
    completedPayment._id,
  );

  return { alreadyCompleted: false, payment: completedPayment, invoiceResult };
};

// ✅ PAYMENT SCREEN
export const getPaymentInfoScreen = async (req, res) => {
  try {
    const userId = req.user.id;
    const eventId = req.params.eventId;

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ success: false });

    const existing = await Registration.findOne({
      event: eventId,
      user: mongoose.Types.ObjectId(userId), // ✅ FIX
    });

    if (existing) {
      return res
        .status(400)
        .json({ success: false, message: "Already registered" });
    }

    return res.json({ success: true, event });
  } catch (err) {
    res.status(500).json({ success: false });
  }
};

// ✅ PAYMENT INFO
export const getPaymentInfo = async (req, res) => {
  try {

    const userId = req.user?.id;
    const registrationId = req.params.registrationId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized - user not found",
      });
    }

    if (!registrationId || !registrationId.trim()) {
      return res.status(400).json({
        success: false,
        message: "Registration ID is required",
      });
    }

    if (!isValidObjectId(registrationId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid registration ID format",
      });
    }

    const registration = await Registration.findOne({
      _id: registrationId,
      userId: userId,
    }).populate(
      "eventId",
      "title startDate startTime eventType venueAddress meetingLink coverImage ticketTiers",
    );

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: "Registration not found",
      });
    }

    if (registration.paymentStatus === "completed") {
      return res.status(400).json({
        success: false,
        message: "Payment already completed",
      });
    }

    if (typeof registration.ticketPrice !== "number") {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket price",
      });
    }

    // ─────────────────────────────────────────
    // CALCULATIONS
    // ─────────────────────────────────────────
    const subTotal = registration.ticketPrice;
    const platformFee = PLATFORM_FEE;
    const couponDiscount = registration.couponDiscount || 0;

    const totalAmount = subTotal + platformFee - couponDiscount;

    // ─────────────────────────────────────────
    // RESPONSE (MATCHES UI)
    // ─────────────────────────────────────────
    return res.status(200).json({
      success: true,
      data: {
        event: {
          id: registration.eventId?._id,
          title: registration.eventId?.title,
          startDate: registration.eventId?.startDate,
          startTime: registration.eventId?.startTime,
          eventType: registration.eventId?.eventType,
          venueAddress: registration.eventId?.venueAddress || null,
          meetingLink: registration.eventId?.meetingLink || null,
          coverImage: registration.eventId?.coverImage || null,
        },

        ticket: {
          tier: registration.ticketTier || "GENERAL",
          price: subTotal,
          quantity: registration.quantity || 1,
        },

        coupon: {
          code: registration.couponCode || null,
          discount: couponDiscount,
        },

        priceBreakdown: {
          ticketPrice: subTotal,
          platformFee: platformFee,
          couponDiscount: couponDiscount,
          totalAmount: totalAmount,
        },
      },
    });
  } catch (error) {
    console.error("[PAYMENT_INFO ERROR]", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Server error",
    });
  }
};

// ✅ APPLY COUPON
export const applyCoupon = async (req, res) => {
  try {
    const userId = req.user?.id;
    const { registrationId, couponCode } = req.body;

    if (!registrationId || !couponCode) {
      return res.status(400).json({
        success: false,
        message: "registrationId and couponCode are required",
      });
    }

    const registration = await Registration.findOne({
      _id: registrationId,
      userId: userId,
    });

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: "Registration not found",
      });
    }

    const coupon = await Coupon.findOne({
      code: couponCode,
      eventId: registration.eventId, // ✅ THIS FIXES YOUR ISSUE
    });

    if (!coupon) {
      return res.status(404).json({
        success: false,
        message: "Invalid coupon code",
      });
    }

    // Expiry check
    if (coupon.validUntil && new Date(coupon.validUntil) < new Date()) {
      return res.status(400).json({
        success: false,
        message: "Coupon has expired",
      });
    }

    // ✅ FIXED: eventId consistency
    if (
      coupon.eventId &&
      registration.eventId &&
      coupon.eventId.toString() !== registration.eventId.toString()
    ) {
      return res.status(400).json({
        success: false,
        message: "Coupon not valid for this event",
      });
    }

    // -------------------------
    // CALCULATE DISCOUNT
    // -------------------------
    let discount = 0;

    if (coupon.discountType === "percentage") {
      discount = (registration.ticketPrice * coupon.discountValue) / 100;
    } else if (coupon.discountType === "fixed") {
      discount = coupon.discountValue;
    }

    discount = Math.min(discount, registration.ticketPrice);

    // -------------------------
    // SAVE
    // -------------------------
    registration.couponCode = coupon.code;
    registration.couponDiscount = discount;

    await registration.save();

    return res.json({
      success: true,
      message: "Coupon applied successfully",
      data: {
        couponCode: registration.couponCode,
        couponDiscount: registration.couponDiscount,
      },
    });
  } catch (err) {
    console.error("Apply Coupon Error:", err);
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

export const createRazorPayOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const { registrationId, couponCode } = req.body; // ✅ removed paymentMethod

    if (!registrationId) {
      return res.status(400).json({
        success: false,
        message: "Registration ID is required",
      });
    }

    const registration = await Registration.findOne({
      _id: registrationId,
      userId,
    });

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: "Registration not found",
      });
    }

    if (registration.paymentStatus === "completed") {
      return res.status(400).json({
        success: false,
        message: "Payment already completed",
      });
    }

    const event = await Event.findById(registration.eventId);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    const subTotal = registration.ticketPrice || 0;
    const platformFee = PLATFORM_FEE;

    let discountAmount = registration.couponDiscount || 0;

    const total = Math.max(0, subTotal + platformFee - discountAmount);
    const amountInPaise = Math.round(total * 100);

    const order = await instance.orders.create({
      amount: amountInPaise,
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
      notes: {
        registrationId: registrationId.toString(),
        userId: userId.toString(),
        eventId: registration.eventId.toString(),
      },
    });

    await Payment.create({
      registrationId,
      userId,
      organizerId: event.organizer,
      eventId: registration.eventId,
      sessionId: order.id,
      subTotal,
      platformFee,
      discount: discountAmount,
      total,
      paymentStatus: "pending",
      paymentMethod: null, // ✅ IMPORTANT
    });

    return res.status(200).json({
      success: true,
      data: {
        orderId: order.id,
        amount: amountInPaise,
        currency: "INR",
        keyId: process.env.RAZOR_PAY_KEY_ID,
      },
    });
  } catch (error) {
    console.error("[CREATE_ORDER ERROR]", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const verifyRazorPayPayment = async (req, res) => {
  const {
    razorPay_order_id,
    razorPay_payment_id,
    razorPay_signature,
    registrationId,
  } = req.body;

  try {
    if (!razorPay_order_id || !razorPay_payment_id || !razorPay_signature) {
      return res.status(400).json({
        success: false,
        message: "Missing payment fields",
      });
    }

    if (!isValidObjectId(registrationId) || !verifyPaymentSignature(
      razorPay_order_id,
      razorPay_payment_id,
      razorPay_signature,
    )) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment signature",
      });
    }

    const paymentRecord = await Payment.findOne({
      sessionId: razorPay_order_id,
      userId: req.user.id,
      registrationId,
    });

    if (!paymentRecord) {
      return res.status(404).json({
        success: false,
        message: "Payment record not found",
      });
    }

    if (paymentRecord.paymentStatus === "completed") {
      return res.status(200).json({
        success: true,
        message: "Already verified",
      });
    }

    const razorpayPayment = await instance.payments.fetch(razorPay_payment_id);
    const razorpayOrder = await instance.orders.fetch(razorPay_order_id);
    if (
      razorpayPayment.order_id !== razorPay_order_id ||
      razorpayPayment.status !== 'captured' ||
      razorpayPayment.amount !== Math.round(paymentRecord.total * 100) ||
      razorpayPayment.currency !== (paymentRecord.currency || 'INR') ||
      razorpayOrder.amount !== razorpayPayment.amount ||
      razorpayOrder.currency !== razorpayPayment.currency
    ) {
      return res.status(400).json({ success: false, message: 'Payment verification failed' });
    }

    const completion = await completeVerifiedPayment(paymentRecord, razorpayPayment);
    const invoiceResult = completion.invoiceResult || {};

    return res.status(200).json({
      success: true,
      message: "Payment verified successfully",
      data: {
        transactionId: razorPay_payment_id,
        orderId: razorPay_order_id,
        paymentMethod: razorpayPayment.method, // ✅ return actual method
        invoiceNumber: invoiceResult.invoiceNumber || null,
      },
    });
  } catch (err) {
    console.error("[VERIFY ERROR]", err);
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ✅ WEBHOOK
export const razorpayWebhook = async (req, res) => {
  const signature = req.headers['x-razorpay-signature'];
  if (!verifyWebhookSignature(req.rawBody, signature)) {
    return res.status(401).json({ success: false, message: 'Invalid webhook signature' });
  }

  try {
    const event = req.body?.event;
    const razorpayPayment = req.body?.payload?.payment?.entity;
    if (!['payment.captured', 'order.paid'].includes(event) || !razorpayPayment?.order_id || !razorpayPayment?.id) {
      return res.status(200).json({ success: true, message: 'Webhook ignored' });
    }

    const paymentRecord = await Payment.findOne({ sessionId: razorpayPayment.order_id });
    if (!paymentRecord || paymentRecord.paymentStatus === 'completed') {
      return res.status(200).json({ success: true });
    }

    const fetchedPayment = await instance.payments.fetch(razorpayPayment.id);
    if (
      fetchedPayment.order_id !== paymentRecord.sessionId ||
      fetchedPayment.status !== 'captured' ||
      fetchedPayment.amount !== Math.round(paymentRecord.total * 100) ||
      fetchedPayment.currency !== (paymentRecord.currency || 'INR')
    ) {
      return res.status(400).json({ success: false, message: 'Payment verification failed' });
    }

    await completeVerifiedPayment(paymentRecord, fetchedPayment);
    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('[WEBHOOK ERROR]', error.message);
    return res.status(500).json({ success: false, message: 'Webhook processing failed' });
  }
};

// ✅ PAYMENT DETAILS
export const getPaymentDetails = async (req, res) => {
  try {
    const userId = req.user.id;
    const registrationId = req.params.registrationId;

    const paymentRecord = await Payment.findOne({
      registrationId: mongoose.Types.ObjectId(registrationId), // ✅ FIX
      userId: mongoose.Types.ObjectId(userId), // ✅ FIX
    });

    if (!paymentRecord) {
      return res.status(404).json({ success: false });
    }

    return res.json({ success: true, paymentRecord });
  } catch (err) {
    res.status(500).json({ success: false });
  }
};
