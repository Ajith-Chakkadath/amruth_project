import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    registrationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Registration",
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    organizerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organizer",
    },

    sessionId: { type: String, default: null },
    paymentIntentId: { type: String, default: null },
    razorpaySignature: { type: String, default: null },

    currency: { type: String, default: "INR" },
    subTotal: { type: Number, required: true },
    platformFee: { type: Number, default: 4 },
    discount: { type: Number, default: 0 },
    couponCode: { type: String, default: null },
    total: { type: Number, required: true },

    paymentMethod: {
      type: String,
      enum: ["upi", "card", "wallet", "netbanking", "emi"],
    },

    upiId: { type: String, default: null },
    cardLast4: { type: String, default: null },
    cardHolder: { type: String, default: null },

    paymentStatus: {
      type: String,
      enum: ["pending", "completed", "failed", "refunded"],
      default: "pending",
    },

    refundId: { type: String, default: null },
  },
  { timestamps: true }
);

paymentSchema.index({ sessionId: 1 });
paymentSchema.index({ paymentStatus: 1, createdAt: -1 });
paymentSchema.index({ userId: 1, registrationId: 1 });
paymentSchema.index({ registrationId: 1 });
paymentSchema.index({ eventId: 1, paymentStatus: 1, createdAt: -1 });

const Payment = mongoose.model("Payment", paymentSchema);

export default Payment;
