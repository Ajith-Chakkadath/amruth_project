import mongoose from "mongoose";

const couponSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
    },

    // null = applies to all events (global coupon)
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      default: null,
    },

    discountType: {
      type: String,
      enum: ["fixed", "percentage"],
      default: "fixed",
    },

    // fixed = amount | percentage = 0–100
    discountValue: {
      type: Number,
      required: true,
      min: 0,
    },

    maxUses: {
      type: Number,
      default: null, // null = unlimited
    },

    usageCount: {
      type: Number,
      default: 0,
    },

    validFrom: {
      type: Date,
      default: Date.now,
    },

    validUntil: {
      type: Date,
      default: null, // null = no expiry
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);


// ✅ Compound unique index (IMPORTANT)
couponSchema.index(
  { code: 1, eventId: 1 },
  { unique: true }
);


// ✅ Optional: Normalize code before saving (extra safety)
couponSchema.pre("save", function (next) {
  if (this.code) {
    this.code = this.code.toUpperCase().trim();
  }
  next();
});


const Coupon = mongoose.model("Coupon", couponSchema);
export default Coupon;