import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const organizerSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    name: {
      type: String,
      trim: true,
      default: null,
    },
    designation: {
      type: String,
      trim: true,
      default: null,
    },
    company: {
      type: String,
      trim: true,
      default: null,
    },
    profileImage: {
      type: String,
      default: null,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [8, "Password must be at least 8 characters"],
      select: false,
    },

    // ORGANIZATION INFO (from profile setup screen)
    organizationName: {
      type: String,
      trim: true,
      default: null,
    },
    organizationLogo: {
      type: String, // URL from S3
      default: null,
    },
    industry: {
      type: String,
      trim: true,
      default: null,
    },
    sector: {
      type: String,
      trim: true,
      default: null,
    },
    bio: {
      type: String,
      maxlength: 500,
      default: null,
    },
    location: {
      type: String,
      trim: true,
      default: null,
    },

    // PROFILE STATUS
    profileCompleted: {
      type: Boolean,
      default: false,
    },

    // EVENTS CREATED
    events: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Event",
      },
    ],

    // AUTH FIELDS
    emailVerificationOtp: {
      type: String,
      select: false,
      default: null,
    },
    emailVerificationOtpExpiry: {
      type: Date,
      default: null,
    },
    resetPasswordOtp: {
      type: String,
      select: false,
      default: null,
    },
    resetPasswordOtpExpiry: {
      type: Date,
      default: null,
    },
    refreshToken: {
      type: String,
      select: false,
      default: null,
    },

    role: {
      type: String,
      default: "organizer",
      immutable: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    deletedAt: {
      type: Date,
      default: null,
    },
    isBlocked: {
      type: Boolean,
      default: false,
    },
    isEmailVerified: {
      type: Boolean,
      default: false,
    },
    notificationsEnabled: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

// Hash password before save
organizerSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  this.password = await bcrypt.hash(this.password, 12);
});

// Compare password
organizerSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

// Safe object (no sensitive fields)
organizerSchema.methods.toSafeObject = function () {
  return {
    id: this._id,
    email: this.email,
    organizationName: this.organizationName,
    organizationLogo: this.organizationLogo,
    industry: this.industry,
    sector: this.sector,
    bio: this.bio,
    location: this.location,
    profileCompleted: this.profileCompleted,
    role: this.role,
    isActive: this.isActive,
    isEmailVerified: this.isEmailVerified,
    createdAt: this.createdAt,
  };
};

const Organizer = mongoose.model("Organizer", organizerSchema);
export default Organizer;
