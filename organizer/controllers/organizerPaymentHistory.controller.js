

import mongoose from "mongoose";
import Event from "../models/Event.model.js";
import Payment from "../../user/models/Payment.model.js";
import Registration from "../../user/models/Registration.model.js";
import PaymentMethod from "../models/PaymentMethod.model.js";
import { successResponse, errorResponse } from "../../utils/apiResponse.js";
import asyncHandler from "../../utils/asyncHandler.js";


// ─────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────
const formatCurrency = (amount) => {
  if (amount >= 1000000) return `₹${(amount / 1000000).toFixed(1)}M`;
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(1)}K`;
  return `₹${amount.toFixed(2)}`;
};

const maskAccount = (acc) => (acc ? `****${String(acc).slice(-4)}` : null);


// ═════════════════════════════════════════════
// 1. ORGANIZER PAYMENT DASHBOARD
// GET /api/organizer/payment-history
// ═════════════════════════════════════════════
export const getPaymentHistory = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id;
  const { page = 1, limit = 10 } = req.query;
  const skip = (page - 1) * limit;

  // 1. Get organizer events
  const events = await Event.find({
    organizer: organizerId,
    status: { $in: ["published", "completed"] },
  }).select("_id title").lean();

  const eventIds = events.map((e) => e._id);

  // 2. Get payments
  const [payments, total] = await Promise.all([
    Payment.find({
      eventId: { $in: eventIds },
      paymentStatus: "completed",
    })
      .populate("userId", "name profileImage")
      .populate("registrationId", "ticketTier quantity")
      .populate("eventId", "title startDate")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),

    Payment.countDocuments({
      eventId: { $in: eventIds },
      paymentStatus: "completed",
    }),
  ]);

  // 3. Revenue per event
  const earningsPerEvent = await Payment.aggregate([
    {
      $match: {
        eventId: { $in: eventIds },
        paymentStatus: "completed",
      },
    },
    {
      $group: {
        _id: "$eventId",
        total: { $sum: "$total" },
        count: { $sum: 1 },
      },
    },
    {
      $lookup: {
        from: "events",
        localField: "_id",
        foreignField: "_id",
        as: "event",
      },
    },
    { $unwind: "$event" },
  ]);

  const totalEarnings = earningsPerEvent.reduce((sum, e) => sum + e.total, 0);

  // 4. Payment methods
  const methods = await PaymentMethod.find({
    organizer: organizerId,
    isActive: true,
  }).lean();

  return successResponse(res, 200, "Payment history fetched", {
    totalEarnings,
    totalEarningsFormatted: formatCurrency(totalEarnings),

    paymentMethods: methods.map((m) => ({
      id: m._id,
      type: m.type || "Bank",
      accountNumber: maskAccount(m.accountNumber),
      holderName: m.holderName,
      ifsc: m.ifsc,
      isDefault: m.isDefault,
    })),

    eventsBreakdown: earningsPerEvent.map((e) => ({
      eventId: e._id,
      eventTitle: e.event.title,
      revenue: e.total,
      revenueFormatted: formatCurrency(e.total),
      attendees: e.count,
    })),

    transactions: payments.map((p) => ({
      id: p._id,
      attendee: {
        name: p.userId?.name,
        profileImage: p.userId?.profileImage || null,
      },
      event: {
        id: p.eventId?._id,
        title: p.eventId?.title,
        startDate: p.eventId?.startDate,
      },
      amount: p.total,
      amountFormatted: formatCurrency(p.total),
      method: p.paymentMethod,
      transactionId: p.transactionId,
      status: p.paymentStatus,
      paidAt: p.updatedAt,
    })),

    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / limit),
      hasMore: page * limit < total,
    },
  });
});


// ═════════════════════════════════════════════
// 2. EVENT PAYMENT HISTORY (IMPORTANT)
// GET /api/organizer/payment-history/:eventId
// ═════════════════════════════════════════════
export const getEventPaymentHistory = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id;
  const { eventId } = req.params;
  const { page = 1, limit = 20 } = req.query;
  const skip = (page - 1) * limit;

  // Validate ownership
  const event = await Event.findOne({
    _id: eventId,
    organizer: organizerId,
  });

  if (!event) {
    return errorResponse(res, 404, "Event not found or access denied");
  }

  // Payments
  const [payments, total] = await Promise.all([
    Payment.find({
      eventId,
      paymentStatus: "completed",
    })
      .populate("userId", "name profileImage")
      .populate("registrationId", "ticketTier quantity")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),

    Payment.countDocuments({
      eventId,
      paymentStatus: "completed",
    }),
  ]);

  // Revenue
  const revenueData = await Payment.aggregate([
    {
      $match: {
        eventId: new mongoose.Types.ObjectId(eventId),
        paymentStatus: "completed",
      },
    },
    {
      $group: {
        _id: null,
        total: { $sum: "$total" },
      },
    },
  ]);

  const revenue = revenueData[0]?.total || 0;

  return successResponse(res, 200, "Event payments fetched", {
    event: {
      id: event._id,
      title: event.title,
      startDate: event.startDate,
    },

    totalRevenue: revenue,
    totalRevenueFormatted: formatCurrency(revenue),
    totalTransactions: total,

    payments: payments.map((p) => ({
      id: p._id,
      attendee: {
        name: p.userId?.name,
        profileImage: p.userId?.profileImage || null,
      },
      ticket: {
        tier: p.registrationId?.ticketTier,
        quantity: p.registrationId?.quantity,
      },
      amount: p.total,
      amountFormatted: formatCurrency(p.total),
      method: p.paymentMethod,
      transactionId: p.transactionId,
      paidAt: p.updatedAt,
    })),

    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / limit),
      hasMore: page * limit < total,
    },
  });
});


// ═════════════════════════════════════════════
// 3. PAYMENT METHODS (UNCHANGED BUT CLEAN)
// ═════════════════════════════════════════════
export const getPaymentMethods = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id;

  const methods = await PaymentMethod.find({
    organizer: organizerId,
    isActive: true,
  });

  return successResponse(res, 200, "Payment methods fetched", {
    paymentMethods: methods.map((m) => ({
      id: m._id,
      type: m.type,
      accountNumber: maskAccount(m.accountNumber),
      holderName: m.holderName,
      ifsc: m.ifsc,
      isDefault: m.isDefault,
    })),
  });
});

export const addPaymentMethod = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id;
  let { accountNumber, holderName, ifsc, type = "Bank" } = req.body;

  // ── Required fields ──
  if (!accountNumber || !holderName || !ifsc) {
    return errorResponse(res, 400, "All fields are required");
  }

  // ── Normalize ──
  accountNumber = accountNumber.replace(/\s/g, "");
  holderName = holderName.trim();
  ifsc = ifsc.toUpperCase().trim();

  // ── Validation ──
  if (!/^\d{9,18}$/.test(accountNumber)) {
    return errorResponse(res, 400, "Invalid account number (9-18 digits)");
  }

  if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifsc)) {
    return errorResponse(res, 400, "Invalid IFSC code");
  }

  // ── Duplicate check ──
  const exists = await PaymentMethod.findOne({
    organizer: organizerId,
    accountNumber,
    isActive: true,
  });

  if (exists) {
    return errorResponse(res, 400, "Account already exists");
  }

  // ── Default logic ──
  const count = await PaymentMethod.countDocuments({
    organizer: organizerId,
    isActive: true,
  });

  const method = await PaymentMethod.create({
    organizer: organizerId,
    accountNumber,
    holderName,
    ifsc,
    type,
    isDefault: count === 0, // only first one is default
    isActive: true,
  });

  return successResponse(res, 201, "Payment method added", {
    id: method._id,
    holderName: method.holderName,
    accountNumber: `****${accountNumber.slice(-4)}`,
    ifsc: method.ifsc,
    isDefault: method.isDefault,
  });
});
export const updatePaymentMethod = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id;
  const { methodId } = req.params;
  let { accountNumber, holderName, ifsc, setDefault } = req.body;

  const method = await PaymentMethod.findOne({
    _id: methodId,
    organizer: organizerId,
    isActive: true,
  });

  if (!method) {
    return errorResponse(res, 404, "Payment method not found");
  }

  const updateData = {};

  // ── Account Number ──
  if (accountNumber !== undefined) {
    accountNumber = accountNumber.replace(/\s/g, "");

    if (!/^\d{9,18}$/.test(accountNumber)) {
      return errorResponse(res, 400, "Invalid account number");
    }

    updateData.accountNumber = accountNumber;
  }

  // ── Holder Name ──
  if (holderName !== undefined) {
    if (!holderName.trim()) {
      return errorResponse(res, 400, "Holder name cannot be empty");
    }

    updateData.holderName = holderName.trim();
  }

  // ── IFSC ──
  if (ifsc !== undefined) {
    ifsc = ifsc.toUpperCase().trim();

    if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifsc)) {
      return errorResponse(res, 400, "Invalid IFSC code");
    }

    updateData.ifsc = ifsc;
  }

  // ── Default logic ──
  if (setDefault === true) {
    await PaymentMethod.updateMany(
      { organizer: organizerId, isActive: true },
      { $set: { isDefault: false } }
    );

    updateData.isDefault = true;
  }

  const updated = await PaymentMethod.findByIdAndUpdate(
    methodId,
    { $set: updateData },
    { new: true }
  );

  return successResponse(res, 200, "Payment method updated", {
    id: updated._id,
    holderName: updated.holderName,
    accountNumber: `****${updated.accountNumber.slice(-4)}`,
    ifsc: updated.ifsc,
    isDefault: updated.isDefault,
  });
});


export const deletePaymentMethod = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id;
  const { methodId } = req.params;

  const method = await PaymentMethod.findOne({
    _id: methodId,
    organizer: organizerId,
    isActive: true,
  });

  if (!method) {
    return errorResponse(res, 404, "Payment method not found");
  }

  // soft delete
  await PaymentMethod.findByIdAndUpdate(methodId, {
    $set: { isActive: false },
  });

  return successResponse(res, 200, "Payment method removed");
});