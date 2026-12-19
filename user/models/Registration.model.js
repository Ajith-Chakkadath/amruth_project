import mongoose from 'mongoose';

const registrationSchema = new mongoose.Schema(
  {
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Registration form fields (Meet Registration Form screen)
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, trim: true, default: null },
    place: { type: String, trim: true, default: null },
    rememberMe: { type: Boolean, default: false },

    // Ticket
    ticketTier: { type: String, default: "free" },
    ticketPrice: { type: Number, default: 0 },

    couponCode: {
      type: String,
      default: null,
    },
    couponDiscount: {
      type: Number,
      default: 0,
    },

    // Payment
    paymentStatus: {
      type: String,
      enum: ["not_required", "pending", "completed", "failed", "refunded"],
      default: "not_required",
    },
    paymentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Payment",
      default: null,
    },

    // Registration status
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled"],
      default: "pending",
    },

    // ✅ Attendance (NEW)
    checkIn: {
      type: Boolean,
      default: false,
    },
    checkInTime: {
      type: Date,
      default: null,
    },

    // ✅ For online events (optional but recommended)
    attendanceStatus: {
      type: String,
      enum: ["not_attended", "attended"],
      default: "not_attended",
    },

    // Unique ticket code shown after successful registration/payment
    ticketCode: {
      type: String,
      unique: true,
      sparse: true,
    },
  },
  { timestamps: true },
);

// One registration per user per event
registrationSchema.index({ eventId: 1, userId: 1 }, { unique: true });
registrationSchema.index({ eventId: 1, paymentStatus: 1 });

const Registration = mongoose.model("Registration", registrationSchema);
export default Registration;
