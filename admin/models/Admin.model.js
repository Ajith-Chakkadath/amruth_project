import mongoose from 'mongoose'
import bcrypt   from 'bcryptjs'

// ─────────────────────────────────────────────────────────────
// Admin Model
// Screen: Admin Sign In
// ─────────────────────────────────────────────────────────────
const adminSchema = new mongoose.Schema(
  {
    name    : { type: String, required: true, trim: true },
    email   : { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },

    role    : { type: String, enum: ['admin'], default: 'admin' },
    isActive: { type: Boolean, default: true },

    // Forgot password OTP
    resetOtp       : { type: String, default: null },
    resetOtpExpires: { type: Date,   default: null },

    profileImage: { type: String, default: null },
    lastLogin   : { type: Date,   default: null },
    refreshToken: { type: String, default: null },
  },
  { timestamps: true }
)

// Hash password before save
adminSchema.pre('save', async function () {
  if (!this.isModified('password')) return
  this.password = await bcrypt.hash(this.password, 12)
})
adminSchema.methods.comparePassword = async function (plain) {
  return bcrypt.compare(plain, this.password)
}

adminSchema.methods.toSafeObject = function () {
  return {
    id          : this._id,
    name        : this.name,
    email       : this.email,
    role        : this.role,
    isActive    : this.isActive,
    profileImage: this.profileImage || null,
    lastLogin   : this.lastLogin    || null,
  }
}

const Admin = mongoose.model('Admin', adminSchema)
export default Admin
