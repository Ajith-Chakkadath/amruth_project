import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [8, "Password must be at least 8 characters"],
      select: false,
    },

    name: {
      type: String,
      default: null,
      trim: true,
    },

    // 🔹 PROFILE SETUP
    designation: {
      type: String,
      trim: true,
    },

    bio: {
      type: String,
      maxlength: 300,
    },

    profileImage: {
      type: String,
      default: null,
    },

    // 🔹 INTERESTS
    interests: {
      type: [String],
      default: [],
    },

    // 🔹 PROFILE STATUS
    profileCompleted: {
      type: Boolean,
      default: false,
    },

    // 🔹 ACCOUNT STATUS (IMPORTANT ✅)
    isActive: {
      type: Boolean,
      default: true,
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },
    isBlocked: {
      type: Boolean,
      default: false,
    },
    deletedAt: {
      type: Date,
      default: null,
    },

    // 🔹 AUTH / OTP
    emailVerificationOtp: String,
    emailVerificationOtpExpiry: Date,

    resetPasswordOtp: String,
    resetPasswordOtpExpiry: Date,

    otp: String,
    otpExpiry: Date,
    otpAttempts: {
      type: Number,
      default: 0,
    },

    // 🔹 CONNECTIONS
    connections: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    followers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    following: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    // 🔹 SAVED EVENTS
    savedEvents: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Event",
      },
    ],

    // 🔹 ROLE
    role: {
      type: String,
      default: "user",
      immutable: true,
    },

    isEmailVerified: {
      type: Boolean,
      default: false,
    },

    emailVerificationToken: {
      type: String,
      default: null,
      select: false,
    },

    emailVerificationExpiry: {
      type: Date,
      default: null,
    },

    refreshToken: {
      type: String,
      default: null,
      select: false,
    },

    // 🔹 DEVICE TOKEN (used in logout)
    deviceToken: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

// ✅ PASSWORD HASH FIX (IMPORTANT)
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  this.password = await bcrypt.hash(this.password, 12);
});

// ✅ COMPARE PASSWORD
userSchema.methods.comparePassword = async function (password) {
  return bcrypt.compare(password, this.password);
};

// ✅ SAFE RESPONSE OBJECT
userSchema.methods.toSafeObject = function () {
  return {
    id: this._id,
    email: this.email,
    name: this.name,
    role: this.role,
    isActive: this.isActive,
    isDeleted: this.isDeleted,
    isEmailVerified: this.isEmailVerified,
    createdAt: this.createdAt,
  };
};

const User = mongoose.model("User", userSchema);
export default User;
